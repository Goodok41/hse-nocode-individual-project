from goodok import confirm_booking
"""Calendar/discovery regression in static and SQLite modes; uses temporary data only."""
import os
import tempfile
import sqlite3
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from goodok import start, ready, enter, logout

ROOT = Path(__file__).resolve().parents[1]
CHROME = os.environ.get('CHROMIUM')


def run(browser, url, server, database):
    context = browser.new_context(viewport={'width':1200,'height':900})
    page = context.new_page()
    page.clock.set_fixed_time('2026-12-06T09:00:00Z')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))

    def go(route):
        page.goto(url + '#' + route)
        ready(page)
        page.evaluate('accountWrites')

    def detail_card():
        return page.locator('#detail-body > .product-detail > .card')

    go('search')
    expect(page.locator('#advanced-filters')).not_to_have_attribute('open','')
    expect(page.locator('#query')).to_be_hidden()
    page.locator('#advanced-filters summary').click()
    expect(page.get_by_text('Время дня',exact=False).first).to_be_visible()
    # Exercise the shared Node harness in an actual JS engine if Node is unavailable locally.
    source = (ROOT / 'tests/search.js').read_text()
    harness = source[source.index('function harnessTests'):source.index('\nconst result=')]
    result = page.evaluate('([fn,files]) => new Function(fn+";return harnessTests;")()(...files)',
                           [harness,[(ROOT / name).read_text() for name in ['app.js','goodok-product.js','profile.js','accounts.js']]])
    assert result['status'] == 'PASS', result
    print('Integration harness:', result['count'], 'assertions', flush=True)

    # Booking requires explicit contact-form submission; opening or cancelling changes no plans.
    card19=page.locator('#results-grid .card[data-id="19"]')
    expect(card19.locator('.booking-button')).to_have_text('Записаться')
    expect(card19.locator('.share-button')).to_have_text('⋯')
    expect(card19.locator('.card-actions .share-button')).to_have_count(0)
    card19.locator('.share-button').click()
    expect(page.locator('.reveal-share-button')).to_have_text('Поделиться')
    expect(page.locator('#share-options a')).to_have_count(0)
    page.locator('#close-share-menu').click()
    card19.locator('.booking-button').click()
    expect(page.locator('#booking-availability')).to_contain_text('демо')
    assert page.evaluate('state.bookings.length')==0
    page.locator('#booking-pay').click()
    expect(page.locator('#payment-preview')).to_be_hidden()
    page.locator('#booking-name').fill('   ')
    page.locator('#booking-email').fill('bad-email')
    page.locator('#booking-phone').fill('123')
    page.locator('#booking-pay').click()
    assert page.evaluate('state.bookings.length')==0
    page.locator('#booking-name').fill('Демо')
    page.locator('#booking-email').fill('demo@example.test')
    page.locator('#booking-pay').click()
    assert not page.locator('#booking-phone').evaluate('(el)=>el.checkValidity()')
    page.keyboard.press('Escape')
    expect(page.locator('#booking-dialog')).not_to_be_visible()
    expect(page.locator('#booking-email')).to_have_value('')
    page.locator('#results-grid .card[data-id="20"] .booking-button').click()
    expect(page.locator('#booking-availability')).to_contain_text('мест нет')
    expect(page.locator('#booking-pay')).to_be_disabled()
    page.locator('#close-booking').click()
    page.locator('#advanced-filters').evaluate("el=>el.open=true")
    page.locator('#query').fill('  РИСОВАНИЕ  ')
    page.locator('#search-form button[type=submit]').click()
    assert page.locator('#results-grid .card').evaluate_all('(cs)=>cs.map(c=>Number(c.dataset.id))') == [8,19]
    page.locator('#advanced-filters').evaluate("el=>el.open=true")
    page.locator('#time-period').select_option('morning')
    page.locator('#weekends-only').check()
    page.locator('#advanced-filters').evaluate("el=>el.open=true")
    page.locator('#trial-only').check()
    page.locator('#advanced-filters').evaluate("el=>el.open=true")
    page.locator('#friend-only').check()
    page.locator('#format').select_option('Онлайн')
    page.locator('#max-price').fill('600')
    page.locator('#date').fill('2026-12-20')
    page.locator('#search-form button[type=submit]').click()
    expect(page.locator('#results-grid .card')).to_have_count(1)
    expect(page.locator('#results-grid .card')).to_have_attribute('data-id','19')
    page.locator('#results-grid .detail-link').click()
    expect(page.locator('#detail-title')).to_have_text('Рисование карандашом с нуля')
    assert page.evaluate('GoodokProduct.history(ownerKey())')[0] == 19
    related = page.locator('.related-section .card')
    expect(related).to_have_count(3)
    assert 19 not in related.evaluate_all('(cs)=>cs.map(c=>Number(c.dataset.id))')
    # Simulate both Clipboard API responses; manual fallback must also work in catalog.
    page.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copied=text}}})")
    detail_card().locator('.share-button').click()
    expect(page.locator('#share-menu')).to_be_visible()
    links=page.locator('#share-options a').evaluate_all('(links)=>links.map(a=>a.href)')
    assert len(links)==4 and all('activity-19' in link for link in links),links
    assert any(link.startswith('https://max.ru/:share?text=') for link in links)
    page.locator('.copy-link-button').click()
    page.wait_for_function("window.copied && window.copied.endsWith('#activity-19')")
    copied = page.evaluate('window.copied')
    page.reload()
    ready(page)
    expect(page.locator('#detail-title')).to_have_text('Рисование карандашом с нуля')
    page.locator('#detail-back').click()
    page.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('denied')}}})")
    page.locator('#results-grid .card[data-id="19"] .share-button').click()
    page.locator('.reveal-share-button').click()
    page.locator('.copy-link-button').click()
    expect(page.locator('#share-fallback')).to_be_visible()
    expect(page.locator('#share-url')).to_have_value(copied)
    page.keyboard.press('Escape')
    expect(page.locator('#share-fallback')).to_be_hidden()
    # Fixed schedule in the guest state, including after a later clock and reload.
    go('activity-19')
    chosen = detail_card().locator('time').get_attribute('datetime')
    detail_card().locator('.booking-button').click()
    confirm_booking(page)
    page.clock.set_fixed_time('2027-01-15T12:00:00Z')
    go('bookings')
    page.reload()
    ready(page)
    expect(page.locator('#bookings-grid time')).to_have_attribute('datetime',chosen)
    expect(page.locator('#calendar-month')).to_contain_text('декабрь 2026')
    entry=page.locator('.calendar-event[data-id="19"]')
    expect(entry).to_contain_text('Рисование')
    entry.hover()
    expect(page.locator('#calendar-preview')).to_be_visible()
    expect(page.locator('#calendar-preview time')).to_have_attribute('datetime',chosen)
    page.locator('#calendar-preview').hover()
    expect(page.locator('#calendar-preview')).to_be_visible()
    page.keyboard.press('Escape')
    expect(page.locator('#calendar-preview')).to_be_hidden()
    entry.click()
    expect(page.locator('#calendar-preview')).to_be_visible()
    page.locator('#close-preview').click()
    expect(page.locator('#calendar-preview')).to_be_hidden()
    page.locator('.calendar-day[data-date="2026-12-26"]').click()
    expect(page.locator('#bookings-grid .card')).to_have_count(1)
    page.locator('.calendar-day[data-date="2026-12-25"]').click()
    expect(page.locator('#bookings-grid')).to_contain_text('На этот день занятий нет')
    page.locator('#all-plans').click()
    expect(page.locator('#bookings-grid .card')).to_have_count(1)
    for id in [1,2,3,4,5,6,7,1]:
        go('activity-' + str(id))
    assert page.evaluate('GoodokProduct.history(ownerKey())') == [1,7,6,5,4,3]
    go('top')
    page.reload()
    ready(page)
    expect(page.locator('#recent')).to_be_visible()
    assert page.evaluate("[...document.querySelectorAll('main > section')].filter(s=>!s.hidden).at(-1).id")=='recent'
    expect(page.locator('#recent-grid .card')).to_have_count(6)
    page.locator('#clear-history').click()
    page.reload()
    ready(page)
    expect(page.locator('#recent-grid .card')).to_have_count(0)
    assert page.evaluate('state.bookings') == [19]
    # Accounts preserve dates across login, clock changes and (on server) devices.
    enter(page,url,'calendar@example.test','calendar-pass','Календарь')
    expect(page.locator('#profile-name')).to_have_text('Календарь')
    go('activity-12')
    expect(detail_card().locator('.booking-button')).to_be_visible()
    detail_card().locator('.booking-button').click()
    confirm_booking(page)
    expect(detail_card().locator('.cancel-booking-button')).to_be_visible()
    account_date = detail_card().locator('time').get_attribute('datetime')
    assert page.evaluate("!JSON.stringify(state).includes('booking@example.test') && !JSON.stringify(localStorage).includes('booking@example.test')")
    page.clock.set_fixed_time('2027-03-01T12:00:00Z')
    go('bookings')
    page.reload()
    ready(page)
    expect(page.locator('#bookings-grid time')).to_have_attribute('datetime',account_date)
    logout(page,url)
    go('bookings')
    expect(page.locator('#bookings-grid .card')).to_have_attribute('data-id','19')
    expect(page.locator('#bookings-grid time')).to_have_attribute('datetime',chosen)
    enter(page,url,'calendar@example.test','calendar-pass')
    ready(page)
    go('bookings')
    expect(page.locator('#bookings-grid time')).to_have_attribute('datetime',account_date)
    assert page.evaluate('GoodokProduct.history(ownerKey())') == [12]
    if server:
        second = browser.new_context()
        other = second.new_page()
        other.clock.set_fixed_time('2027-04-01T12:00:00Z')
        enter(other,url,'calendar@example.test','calendar-pass')
        other.goto(url+'#bookings')
        ready(other)
        expect(other.locator('#bookings-grid time')).to_have_attribute('datetime',account_date)
        assert other.evaluate('GoodokProduct.history(ownerKey())') == []
        second.close()
    # Simulate a pre-update account row without a chosen date, then verify one-time migration.
    if server:
        with sqlite3.connect(database) as db:
            db.execute("UPDATE activity SET date=NULL,time=NULL WHERE kind='bookings'")
    else:
        page.evaluate("""async()=>new Promise((resolve,reject)=>{
          const request=indexedDB.open('goodok-profiles',1);
          request.onsuccess=()=>{
            const db=request.result, tx=db.transaction('profiles','readwrite'), store=tx.objectStore('profiles');
            store.get('calendar@example.test').onsuccess=event=>{const row=event.target.result;delete row.bookingDates;store.put(row)};
            tx.oncomplete=()=>{db.close();resolve()};tx.onerror=reject;
          };
        })""")
    go('bookings')
    page.reload()
    ready(page)
    page.evaluate('accountWrites')
    migrated = page.locator('#bookings-grid time').get_attribute('datetime')
    assert migrated != account_date
    page.clock.set_fixed_time('2027-05-01T12:00:00Z')
    page.reload()
    ready(page)
    page.evaluate('accountWrites')
    expect(page.locator('#bookings-grid time')).to_have_attribute('datetime',migrated)
    go('activity-9999')
    expect(page.locator('#detail-title')).to_have_text('Занятие не найдено')
    # Load every illustration, including those outside the viewport.
    assert page.evaluate('''async()=>{
      return (await Promise.all(activities.map(a=>new Promise(resolve=>{
        const image=new Image();image.onload=()=>resolve(true);image.onerror=()=>resolve(false);image.src=GoodokProduct.image(a);
      })))).every(Boolean);
    }''')
    for width in [320,375,600,850,1200]:
        page.set_viewport_size({'width':width,'height':900})
        for route in ['search','bookings','activity-19','activity-7']:
            go(route)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), (width,route)
            if route=='activity-7':
                detail_card().locator('.booking-button').click()
                expect(page.locator('#booking-dialog')).to_be_visible()
                assert page.locator('#booking-dialog').evaluate('(el)=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight+1}')
                page.locator('#close-booking').click()
            if route=='bookings':
                page.locator('.calendar-event').first.click()
                expect(page.locator('#calendar-preview')).to_be_visible()
                assert page.locator('#calendar-preview').evaluate('(el)=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight+1}')
                page.locator('#close-preview').click()
    if os.environ.get('GOODOK_SCREENSHOTS'):
        page.set_viewport_size({'width':1200,'height':900})
        go('search')
        page.screenshot(path='/tmp/goodok-catalog.png')
        page.set_viewport_size({'width':375,'height':900})
        go('bookings')
        page.screenshot(path='/tmp/goodok-calendar-mobile.png')
    assert not errors, errors
    context.close()


with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    browser = pw.chromium.launch(proxy={"server":"http://127.0.0.1:1","bypass":"127.0.0.1,localhost"}, **({'executable_path':CHROME} if CHROME else {}))
    for server, command in [(False,['-m','http.server','--bind','127.0.0.1']),(True,['server.py','--port'])]:
        proc,url = start(command,dict(os.environ,GOODOK_DB=str(Path(tmp)/'test.db')))
        try:
            run(browser,url,server,Path(tmp)/'test.db')
            print(('SQLite' if server else 'Static')+': calendar, fixed dates, history, sharing, related, filters, profiles, images and mobile — PASS',flush=True)
        finally:
            proc.terminate()
            proc.wait(timeout=4)
    browser.close()
