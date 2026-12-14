"""Run Goodok with shared accounts: python server.py (no external packages)."""
import argparse
import base64
import hashlib
import hmac
import json
import mimetypes
import os
import re
import secrets
import sqlite3
import time
from datetime import date
from contextlib import closing
from http import HTTPStatus
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
DATABASE = Path(os.environ.get("GOODOK_DB", Path.home() / ".goodok" / "goodok.sqlite3"))
SECURE_COOKIE = os.environ.get("GOODOK_HTTPS") == "1"
COOKIE = "goodok_session"
LIFETIME = 30 * 24 * 3600
STATIC = {"goodok-product.js", "goodok-product.css", "assets/goodok-creative.svg", "assets/goodok-sport.svg", "assets/goodok-dance.svg", "assets/goodok-music.svg", "assets/goodok-cooking.svg", "assets/goodok-language.svg", "index.html", "styles.css", "app.js", "profile.js", "accounts.js", "assets/pottery.webp",
          "assets/hobby-map.webp", "assets/goodok-type.woff", "assets/Roboto-OFL.txt"}
STATIC.update({f"assets/goodok-{name}.svg" for name in ("photo", "chess", "theatre", "craft", "flowers", "drawing")})
ACTIVITY_IDS = set(range(1, 21))


class Problem(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


def connect():
    db = sqlite3.connect(DATABASE, timeout=10)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys=ON")
    return db


def initialize():
    DATABASE.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with closing(connect()) as db, db:
        db.executescript("""
          CREATE TABLE IF NOT EXISTS profiles (
            email TEXT PRIMARY KEY, name TEXT NOT NULL, salt BLOB NOT NULL, verifier BLOB NOT NULL,
            avatar TEXT NOT NULL DEFAULT '', searches INTEGER NOT NULL DEFAULT 0
          );
          CREATE TABLE IF NOT EXISTS sessions (
            token TEXT PRIMARY KEY, email TEXT NOT NULL REFERENCES profiles(email), expires INTEGER NOT NULL
          );
          CREATE TABLE IF NOT EXISTS activity (
            email TEXT NOT NULL REFERENCES profiles(email), kind TEXT NOT NULL, id INTEGER NOT NULL,
            PRIMARY KEY(email, kind, id)
          );
          CREATE TABLE IF NOT EXISTS attempts (
            ip TEXT PRIMARY KEY, started INTEGER NOT NULL, count INTEGER NOT NULL
          );
        """)

        columns = {row[1] for row in db.execute("PRAGMA table_info(activity)")}
        for column in ("date", "time"):
            if column not in columns:
                db.execute(f"ALTER TABLE activity ADD COLUMN {column} TEXT")


def valid_schedule(value):
    if not isinstance(value, dict):
        return False
    try:
        day = value.get("date", "")
        return (isinstance(day, str) and len(day) == 10 and date.fromisoformat(day).isoformat() == day
                and isinstance(value.get("time"), str) and re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", value["time"]) is not None)
    except (ValueError, TypeError):
        return False


def verifier(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=32768, r=8, p=1, maxmem=64*1024*1024)


def token_digest(token):
    return hashlib.sha256(token.encode()).hexdigest()


def profile(db, email):
    result = dict(db.execute("SELECT email,name,avatar,searches FROM profiles WHERE email=?", (email,)).fetchone())
    result.update(saved=[], bookings=[], bookingDates={})
    for row in db.execute("SELECT kind,id,date,time FROM activity WHERE email=? ORDER BY id", (email,)):
        result[row["kind"]].append(row["id"])
        if row["kind"] == "bookings" and row["date"] and row["time"]:
            result["bookingDates"][str(row["id"])] = {"date":row["date"], "time":row["time"]}
    return result


def throttle(db, ip):
    now = int(time.time())
    with db:
        db.execute("DELETE FROM attempts WHERE started < ?", (now - 600,))
        db.execute("""INSERT INTO attempts(ip,started,count) VALUES (?,?,1)
                      ON CONFLICT(ip) DO UPDATE SET count=count+1""", (ip, now))
        count = db.execute("SELECT count FROM attempts WHERE ip=?", (ip,)).fetchone()[0]
    if count > 40:
        raise Problem(429, "Слишком много попыток. Попробуйте через 10 минут.")


def valid_avatar(value):
    if value == "":
        return True
    prefix = "data:image/jpeg;base64,"
    if not isinstance(value, str) or not value.startswith(prefix) or len(value) > 160000:
        return False
    try:
        raw = base64.b64decode(value[len(prefix):], validate=True)
    except ValueError:
        return False
    return raw.startswith(b"\xff\xd8\xff") and raw.endswith(b"\xff\xd9")


class Site(BaseHTTPRequestHandler):
    def reply(self, status, body, mime, cookie=None):
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "same-origin")
        if cookie is not None:
            value, age = cookie
            attrs = "; Secure" if SECURE_COOKIE else ""
            self.send_header("Set-Cookie", f"{COOKIE}={value}; Path=/; HttpOnly; SameSite=Lax; Max-Age={age}{attrs}")
        self.end_headers()
        self.wfile.write(body)

    def json(self, status, data, cookie=None):
        self.reply(status, json.dumps(data, ensure_ascii=False).encode(), "application/json; charset=utf-8", cookie)

    def session(self, db):
        jar = SimpleCookie()
        jar.load(self.headers.get("Cookie", ""))
        raw = jar[COOKIE].value if COOKIE in jar else ""
        digest = token_digest(raw)
        row = db.execute("SELECT email FROM sessions WHERE token=? AND expires>?", (digest,int(time.time()))).fetchone()
        return digest, row["email"] if row else None

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/session":
            with closing(connect()) as db:
                _, email = self.session(db)
                self.json(200, {"profile": profile(db,email) if email else None})
            return
        if path == "/mode.js":
            self.reply(200,b"window.GOODOK_SERVER = true;","text/javascript")
            return
        name = "index.html" if path == "/" else path.removeprefix("/")
        if name not in STATIC:
            self.send_error(404)
            return
        self.reply(200, (ROOT/name).read_bytes(), mimetypes.guess_type(name)[0] or "application/octet-stream")

    def read_json(self):
        origin = self.headers.get("Origin")
        if origin and urlsplit(origin).netloc != self.headers.get("Host"):
            raise Problem(403, "Источник запроса не разрешён.")
        if self.headers.get("Sec-Fetch-Site") == "cross-site":
            raise Problem(403, "Источник запроса не разрешён.")
        if self.headers.get_content_type() != "application/json":
            raise Problem(415, "Ожидается JSON.")
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 175000:
                raise Problem(413, "Некорректный размер запроса.")
            data = json.loads(self.rfile.read(length))
        except (ValueError, UnicodeError):
            raise Problem(400, "Не удалось прочитать данные.") from None
        if not isinstance(data, dict):
            raise Problem(400, "Не удалось прочитать данные.")
        return data

    def authenticate(self, db, action, data):
        email, name, password = (data.get(key, "") for key in ("email","name","password"))
        if not all(isinstance(v,str) for v in (email,name,password)):
            raise Problem(400, "Проверьте данные формы.")
        email, name = email.strip().lower(), name.strip()
        if len(email) > 254 or not re.fullmatch(r"[^@\s]+@[^@\s]+", email) or not 8 <= len(password) <= 128:
            raise Problem(400, "Проверьте почту и пароль (от 8 до 128 символов).")
        throttle(db, self.client_address[0])
        if action == "/api/register":
            if not 1 <= len(name) <= 60:
                raise Problem(400, "Введите имя длиной до 60 символов.")
            salt = secrets.token_bytes(16)
            try:
                db.execute("INSERT INTO profiles(email,name,salt,verifier) VALUES (?,?,?,?)",
                           (email,name,salt,verifier(password,salt)))
            except sqlite3.IntegrityError:
                raise Problem(409, "Эта почта уже зарегистрирована. Откройте вкладку «Вход».") from None
        else:
            row = db.execute("SELECT salt,verifier FROM profiles WHERE email=?", (email,)).fetchone()
            observed = verifier(password, row["salt"] if row else bytes(16))
            if not row or not hmac.compare_digest(observed, row["verifier"]):
                raise Problem(401, "Проверьте почту и пароль.")
        now = int(time.time())
        previous, _ = self.session(db)
        db.execute("DELETE FROM sessions WHERE expires<=? OR token=?", (now,previous))
        token = secrets.token_urlsafe(32)
        db.execute("INSERT INTO sessions VALUES (?,?,?)", (token_digest(token),email,now+LIFETIME))
        return profile(db,email), (token,LIFETIME)

    def change(self, db, path, data):
        if path in {"/api/register","/api/login"}:
            return self.authenticate(db,path,data)
        db.execute("BEGIN IMMEDIATE")
        digest, email = self.session(db)
        if email is None or data.get("owner") != email:
            raise Problem(401, "Сессия изменилась. Обновите страницу и войдите в аккаунт.")
        if path == "/api/logout":
            db.execute("DELETE FROM sessions WHERE token=?", (digest,))
            return None, ("",0)
        if path == "/api/avatar":
            avatar = data.get("avatar")
            if not valid_avatar(avatar):
                raise Problem(400, "Выберите корректное изображение.")
            db.execute("UPDATE profiles SET avatar=? WHERE email=?", (avatar,email))
        else:
            kind = data.get("kind")
            if kind == "search":
                db.execute("UPDATE profiles SET searches=searches+1 WHERE email=?", (email,))
            elif kind == "reset":
                db.execute("DELETE FROM activity WHERE email=?", (email,))
                db.execute("UPDATE profiles SET searches=0 WHERE email=?", (email,))
            elif kind == "migrateBookings":
                schedules = data.get("schedules")
                if not isinstance(schedules, dict) or len(schedules) > len(ACTIVITY_IDS):
                    raise Problem(400, "Некорректные даты планов.")
                for activity_id, schedule in schedules.items():
                    if not activity_id.isdigit() or int(activity_id) not in ACTIVITY_IDS or not valid_schedule(schedule):
                        raise Problem(400, "Некорректные даты планов.")
                    db.execute("UPDATE activity SET date=?,time=? WHERE email=? AND kind='bookings' AND id=? AND date IS NULL",
                               (schedule["date"], schedule["time"], email, int(activity_id)))
            elif kind in ("saved","bookings") and type(data.get("id")) is int and data["id"] in ACTIVITY_IDS and type(data.get("add")) is bool:
                if data["add"]:
                    schedule = data.get("schedule") if kind == "bookings" else None
                    if kind == "bookings" and not valid_schedule(schedule):
                        raise Problem(400, "Некорректная дата занятия.")
                    db.execute("INSERT OR IGNORE INTO activity(email,kind,id,date,time) VALUES (?,?,?,?,?)",
                               (email,kind,data["id"],schedule["date"] if schedule else None,schedule["time"] if schedule else None))
                else:
                    db.execute("DELETE FROM activity WHERE email=? AND kind=? AND id=?", (email,kind,data["id"]))
            else:
                raise Problem(400, "Неизвестное действие с занятием.")
        return profile(db,email), None

    def do_POST(self):
        path = urlsplit(self.path).path
        if path not in {"/api/register","/api/login","/api/logout","/api/avatar","/api/activity"}:
            self.send_error(404)
            return
        try:
            data = self.read_json()
            with closing(connect()) as db, db:
                result, cookie = self.change(db,path,data)
            self.json(200, {"profile":result}, cookie)
        except Problem as error:
            self.json(error.status, {"error":str(error)})
        except sqlite3.Error:
            self.json(HTTPStatus.SERVICE_UNAVAILABLE, {"error":"Хранилище временно недоступно. Повторите попытку."})


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    initialize()
    print(f"Goodok: http://{args.host}:{args.port}", flush=True)
    ThreadingHTTPServer((args.host,args.port), Site).serve_forever()
