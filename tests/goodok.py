"""Browser regression: pip install playwright && playwright install chromium && python tests/goodok.py"""
import base64
import os
import re
import socket
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from urllib.request import urlopen

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
EMAIL = "dasha@example.test"
PASSWORD = "one-demo-pass"
NAME = "Дарья"


def start(command, env):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    process = subprocess.Popen([sys.executable,*command,str(port)], cwd=ROOT, env=env,
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    url = f"http://127.0.0.1:{port}/"
    try:
        for _ in range(75):
            try:
                with urlopen(url, timeout=.5):
                    return process, url
            except OSError:
                time.sleep(.08)
        raise RuntimeError("Server startup timed out")
    except BaseException:
        process.terminate()
        raise


def ready(page):
    page.wait_for_function("typeof accountLoading !== 'undefined' && !accountLoading")


def confirm_booking(page):
    expect(page.locator('#booking-dialog')).to_be_visible()
    page.locator('#booking-name').fill('Демо участник')
    page.locator('#booking-email').fill('booking@example.test')
    page.locator('#booking-phone').fill('+7 999 123-45-67')
    page.locator('#booking-pay').click()
    expect(page.locator('#payment-preview')).to_be_visible()
    page.locator('#close-booking').click()


def enter(page, url, email, password, name=None):
    page.goto(url + "#account")
    ready(page)
    page.locator('[data-auth="' + ("register" if name else "login") + '"]').click()
    if name:
        page.locator("#account-name").fill(name)
    page.locator("#account-email").fill(email)
    page.locator("#account-password").fill(password)
    page.locator("#auth-submit").click()
    ready(page)


def logout(page, url):
    page.goto(url + "#account")
    ready(page)
    page.locator("#logout").click()
    expect(page.locator("#auth-form")).to_be_visible()


def run(browser, url, server):
    ctx = browser.new_context(locale="ru-RU", viewport={"width":1280,"height":900})
    page = ctx.new_page()
    page.clock.set_fixed_time("2026-12-06T09:00:00Z")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(url)
    ready(page)
    expect(page.locator("#home-title")).to_be_visible()
    assert page.locator(".hero-image img").evaluate("img => img.complete && img.naturalWidth > 0")
    for route, ids in [("workshops",[1,8,9,19]),("trials",[1,2,4,7,8,10,11,12,15,17,19]),("hot",[3,4,5,6,7,8,1,9,2])]:
        page.locator('.ticket[href="#' + route + '"]').click()
        cards = page.locator("#collection-grid .card")
        expect(cards).to_have_count(len(ids))
        assert [int(v) for v in cards.evaluate_all("cs => cs.map(c=>c.dataset.id)")] == ids
        for c in cards.all():
            for field in ("h3",".venue","time","p"):
                assert c.locator(field).inner_text().strip()
        page.locator("#collection-filters button").nth(1).click()
        assert len(set(cards.locator(".card-tag").all_text_contents())) == 1
        page.reload()
        expect(cards).to_have_count(len(ids))
        page.go_back()
        expect(page.locator("#home")).to_be_visible()

    # Preexisting guest storage and guest actions must stay separate from accounts.
    page.evaluate("localStorage.setItem('savedActivities','[8]')")
    page.goto(url + "#saved")
    page.reload()
    expect(page.locator("#saved-grid .card")).to_have_attribute("data-id","8")
    page.goto(url + "#account")
    ready(page)
    page.locator("#auth-submit").click()
    assert page.locator("#account-name").evaluate("el => !el.validity.valid")
    page.locator("#account-email").fill("bad")
    assert page.locator("#account-email").evaluate("el => !el.validity.valid")
    enter(page,url,EMAIL,PASSWORD,NAME)
    expect(page.locator("#profile-name")).to_have_text(NAME)
    expect(page.locator("#account-mode")).to_contain_text("другого устройства" if server else "в этом браузере")

    page.locator("#avatar-file").set_input_files({"name":"bad.txt","mimeType":"text/plain","buffer":b"bad"})
    expect(page.locator("#account-message")).to_contain_text("Выберите изображение")
    page.locator("#avatar-file").set_input_files({"name":"broken.png","mimeType":"image/png","buffer":b"not an image"})
    expect(page.locator("#account-message")).to_contain_text("Не удалось прочитать")
    page.locator("#avatar-file").set_input_files({"name":"big.jpg","mimeType":"image/jpeg","buffer":b"x"*(5*1024*1024+1)})
    expect(page.locator("#account-message")).to_contain_text("до 5 МБ")
    page.locator("#avatar-file").set_input_files(ROOT / "assets/pottery.webp")
    expect(page.locator(".profile-avatar img")).to_be_visible()
    avatar = page.locator(".profile-avatar img")
    first_url = avatar.get_attribute("src")
    # Use a distinct PNG to check replacement and cross-format conversion.
    png = page.evaluate("""() => {
      const canvas = document.createElement('canvas');
      canvas.getContext('2d').fillRect(0,0,canvas.width,canvas.height);
      return canvas.toDataURL('image/png').split(',')[1];
    }""")
    page.locator("#avatar-file").set_input_files({"name":"replacement.png","mimeType":"image/png","buffer":base64.b64decode(png)})
    expect(avatar).not_to_have_attribute("src",first_url)
    page.reload()
    expect(page.locator(".mini-avatar img")).to_be_visible()
    expect(page.locator("#profile-email")).to_have_text(EMAIL)
    page.goto(url+"#trials")
    first = page.locator("#collection-grid .card").first
    first.locator(".booking-button").click()
    confirm_booking(page)
    expect(first.locator(".cancel-booking-button")).to_be_visible()
    first.locator(".save-button").click()
    expect(first.locator(".remove-saved-button")).to_be_visible()
    page.goto(url+"#bookings")
    expect(page.locator("#bookings-grid .card")).to_have_count(1)
    page.goto(url+"#saved")
    expect(page.locator("#saved-grid .card")).to_have_count(1)
    expect(page.locator("#saved-grid .card")).to_have_attribute("data-id","1")
    if server:
        second = browser.new_context()
        other = second.new_page()
        enter(other,url,EMAIL.upper(),PASSWORD)
        expect(other.locator(".profile-avatar img")).to_be_visible()
        other.goto(url+"#bookings")
        expect(other.locator("#bookings-grid .card")).to_have_count(1)
        second.close()
    logout(page,url)
    page.goto(url+"#saved")
    expect(page.locator("#saved-grid .card")).to_have_attribute("data-id","8")
    enter(page,url,EMAIL.upper(),PASSWORD,NAME)
    expect(page.locator("#account-message")).to_contain_text("уже зарегистрирована")
    enter(page,url,EMAIL,"incorrectpass")
    expect(page.locator("#account-message")).to_contain_text("Проверьте почту и пароль")
    enter(page,url,"second@example.test",PASSWORD,"Саша")
    page.goto(url+"#bookings")
    expect(page.locator("#bookings-grid .card")).to_have_count(0)
    logout(page,url)
    enter(page,url,EMAIL,PASSWORD)
    expect(page.locator(".profile-avatar img")).to_be_visible()
    page.locator("#remove-avatar").click()
    expect(page.locator(".mini-avatar img")).to_have_count(0)
    page.goto(url+"#bookings")
    page.locator("#bookings-grid .cancel-booking-button").click()
    expect(page.locator("#bookings-grid .card")).to_have_count(0)
    for width in (320,375,720,1280):
        page.set_viewport_size({"width":width,"height":900})
        for route in ("top","workshops","trials","hot","account","search","saved","bookings","metrics"):
            page.goto(url+"#"+route)
            ready(page)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width,route)
    assert not errors, errors
    ctx.close()


def check_contrast(browser, url):
    page = browser.new_page(reduced_motion="reduce")
    try:
        page.goto(url)
        ready(page)
        # Reproduce an embedded viewer supplying a text fill of its own.
        page.add_style_tag(content="body { -webkit-text-fill-color: #171815 } h3 { color: #171815 }")
        for selector in (".hot-ticket h3", ".hot-ticket > span", ".hero-actions .primary"):
            element = page.locator(selector)
            element.hover()
            expect(element).to_have_css("-webkit-text-fill-color", "rgb(255, 255, 255)")
        for scheme in ("dark", "light"):
            page.emulate_media(forced_colors="active", color_scheme=scheme)
            for selector in ("#home-title", ".hot-ticket h3", ".hero-actions .primary"):
                element = page.locator(selector)
                expected = element.evaluate("el => getComputedStyle(el).color")
                expect(element).to_have_css("-webkit-text-fill-color", expected)
    finally:
        page.close()


def check_embedded_catalog(browser, url):
    page = browser.new_page(locale="ru-RU", reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    try:
        page.clock.set_fixed_time("2026-12-06T09:00:00Z")
        page.goto(url)
        page.set_content('<iframe title="Goodok" sandbox="allow-scripts" width="950" height="720"></iframe>')
        page.locator("iframe").evaluate("(el, html) => { el.srcdoc = html; }", (ROOT / "index.html").read_text())
        preview = page.frame_locator("iframe")
        preview.locator('header a[href="#search"]').click()
        cards = preview.locator("#results-grid .card")
        count = preview.locator("#result-count")
        find = preview.get_by_role("button", name="Найти занятия", exact=True)
        expect(cards).to_have_count(20)
        preview.locator('#category input[value="Спорт"]').check()
        preview.locator("#location").select_option("Западный")
        expect(cards).to_have_count(20)
        find.click()
        expect(count).to_have_text("2 варианта")
        assert cards.evaluate_all("cs => cs.map(c => c.dataset.id)") == ["2", "7"]
        preview.locator("#date").fill("2026-12-10")
        preview.locator('#advanced-filters').evaluate("el=>el.open=true")
        preview.locator("#trial-only").check()
        budget = preview.locator("#max-price")
        budget.fill("1200")
        expect(cards).to_have_count(2)
        budget.press("Enter")
        expect(budget).to_be_focused()
        expect(cards).to_have_count(1)
        expect(cards.locator("h3")).to_have_text("Йога для начинающих")
        budget.fill("-1")
        find.click()
        expect(preview.locator("#form-message")).to_be_visible()
        expect(cards).to_have_count(1)
        budget.fill("1199")
        find.click()
        expect(cards).to_have_count(0)
        expect(count).to_have_text("0 вариантов")
        expect(preview.locator("#results-grid")).to_contain_text("Подходящих занятий нет")
        # Every successful activation counts once, including Enter.
        preview.locator('footer a[href="#metrics"]').click()
        search_metric = preview.locator(".metric").filter(has_text="Поисковых действий")
        expect(search_metric.locator(".metric-value")).to_have_text("3")
        assert not errors, errors
    finally:
        page.close()


def check_recovery(browser, url):
    page = browser.new_page(reduced_motion="reduce")
    page.clock.set_fixed_time("2026-12-06T09:00:00Z")
    page.goto(url + "#search")
    cards = page.locator("#results-grid .card")
    price = page.locator("#max-price")
    sport = page.locator('#category input[value="Спорт"]')
    reset = page.locator("#reset-filters")
    find = page.locator("#search-form button[type=submit]")
    for width in (320, 375, 1280):
        page.set_viewport_size({"width":width, "height":900})
        sport.focus()
        page.keyboard.press("Space")
        price.fill("0")
        expect(cards).to_have_count(20)
        expect(page.locator("#forecast")).to_contain_text("0 занятий")
        before = page.evaluate("[scrollY,state.searches]")
        price.press("Enter")
        expect(price).to_be_focused()
        assert page.evaluate("[scrollY,state.searches]") == [before[0], before[1]+1]
        expect(cards).to_have_count(0)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.get_by_role("button", name="Убрать ограничение по цене · 2 занятия").press("Enter")
        expect(find).to_be_focused()
        expect(sport).to_be_checked()
        assert cards.evaluate_all("cs => cs.map(c => c.dataset.id)") == ["2","7"]
        page.locator('#category input[value="Шахматы"]').check()
        page.locator("#format").select_option("Очно")
        find.click()
        expect(page.locator("#results-title")).to_be_focused()
        expect(cards).to_have_count(3)
        page.get_by_role("button", name="Убрать Спорт").click()
        expect(cards).to_have_attribute("data-id", "20")
        page.get_by_role("button", name="Убрать Шахматы").click()
        expect(cards).to_have_count(15)
        page.locator("#advanced-filters summary").click()
        page.locator("#query").fill("неттакогослова")
        page.locator("#advanced-filters summary").click()
        page.locator("#date").fill("2099-12-01")
        find.click()
        expect(page.locator("#recovery")).to_contain_text("несколько")
        expect(page.locator("#recovery button")).to_have_count(0)
        reset.click()
        reset.click()
        expect(page.locator("#query")).to_have_value("")
        expect(cards).to_have_count(20)
    page.close()


def main():
    with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
        browser = pw.chromium.launch(proxy={"server":"http://127.0.0.1:1","bypass":"127.0.0.1,localhost"}, executable_path=os.environ.get("CHROMIUM"), args=["--no-sandbox"])
        env = dict(os.environ, GOODOK_DB=str(Path(tmp)/"test.db"))
        for server, command in [(False,["-m","http.server","--bind","127.0.0.1"]),(True,["server.py","--port"])]:
            proc, url = start(command,env)
            try:
                run(browser,url,server)
                print(("SQLite" if server else "Static") + " profile and collections: PASS",flush=True)
                if not server:
                    check_recovery(browser, url)
                    print("Recovery: PASS",flush=True)
                    check_embedded_catalog(browser, url)
                    print("Embedded catalog search, keyboard and validation: PASS", flush=True)
                    check_contrast(browser, url)
                    print("Dark surfaces and system contrast palettes: PASS", flush=True)
                    page = browser.new_page()
                    page.clock.set_fixed_time("2026-12-06T09:00:00Z")
                    page.goto(url+"tests/browser.html")
                    expect(page.locator("#report")).to_have_text(re.compile("^PASS"),timeout=12000)
                    print(page.locator("#report").inner_text(),flush=True)
                    page.close()
            finally:
                proc.terminate()
                proc.wait(timeout=4)
        browser.close()


if __name__ == "__main__":
    main()
