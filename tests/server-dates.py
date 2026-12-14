"""Standard-library checks for SQLite migration, immutable schedules and account isolation."""
import importlib.util
import sqlite3
import tempfile
import unittest
from pathlib import Path
spec = importlib.util.spec_from_file_location('goodok_server', Path(__file__).resolve().parents[1] / 'server.py')
server = importlib.util.module_from_spec(spec)
spec.loader.exec_module(server)


class PlanDates(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        server.DATABASE = Path(self.tmp.name) / 'legacy.db'
        with sqlite3.connect(server.DATABASE) as db:
            db.execute('CREATE TABLE activity(email TEXT,kind TEXT,id INTEGER,PRIMARY KEY(email,kind,id))')
        server.initialize()
        server.initialize()  # Migration can run more than once.
        self.db = server.connect()
        for email in ('one@test','two@test'):
            self.db.execute('INSERT INTO profiles(email,name,salt,verifier) VALUES (?,?,?,?)',(email,email,b'x',b'x'))
        self.db.commit()
        self.site = server.Site.__new__(server.Site)
        self.site.session = lambda db: ('token','one@test')
        self.schedule = {'date':'2026-12-26','time':'09:00'}

    def tearDown(self):
        self.db.close()
        self.tmp.cleanup()

    def change(self,**values):
        with self.db:
            return self.site.change(self.db,'/api/activity',{'owner':'one@test',**values})[0]

    def test_new_ids_and_immutable_dates(self):
        first = self.change(kind='bookings',id=19,add=True,schedule=self.schedule)
        self.assertEqual(first['bookingDates']['19'],self.schedule)
        second = self.change(kind='bookings',id=19,add=True,schedule={'date':'2027-01-02','time':'10:00'})
        self.assertEqual(second['bookingDates']['19'],self.schedule)
        self.assertEqual(server.profile(self.db,'two@test')['bookings'],[])
        self.change(kind='saved',id=20,add=True)
        removed = self.change(kind='bookings',id=19,add=False)
        self.assertEqual(removed['bookingDates'],{})
        self.assertEqual(removed['saved'],[20])

    def test_legacy_migration_fills_only_missing_dates(self):
        with self.db:
            self.db.execute("INSERT INTO activity(email,kind,id) VALUES ('one@test','bookings',19)")
        migrated = self.change(kind='migrateBookings',schedules={'19':self.schedule})
        self.assertEqual(migrated['bookingDates']['19'],self.schedule)
        repeated = self.change(kind='migrateBookings',schedules={'19':{'date':'2027-01-02','time':'10:00'}})
        self.assertEqual(repeated['bookingDates']['19'],self.schedule)

    def test_reject_invalid_schedule_and_owner(self):
        for schedule in ({'date':'2026-02-30','time':'09:00'},{'date':'2026-12-26','time':'25:00'},None):
            with self.assertRaises(server.Problem):
                self.change(kind='bookings',id=19,add=True,schedule=schedule)
        with self.assertRaises(server.Problem):
            self.change(owner='two@test',kind='bookings',id=19,add=True,schedule=self.schedule)
        self.assertEqual(server.profile(self.db,'one@test')['bookings'],[])

    def test_reset_removes_schedule(self):
        self.change(kind='bookings',id=19,add=True,schedule=self.schedule)
        self.assertEqual(self.change(kind='reset')['bookingDates'],{})


if __name__ == '__main__':
    unittest.main()
