"""Run with browser-harness < scripts/browser-qa.py after npm run build and npm start."""
import json
import os

origin = os.environ.get("BANK_QA_URL", "http://127.0.0.1:4173/").rstrip("/") + "/"

def visit(route=""):
    goto_url(origin + route)
    wait_for_load()
    js("document.fonts.ready.then(() => true)")

def viewport(width, height):
    cdp("Emulation.setDeviceMetricsOverride", width=width, height=height, deviceScaleFactor=1, mobile=False)

def position(selector):
    selector = json.dumps(selector)
    return js(f"""(() => {{
      const target = document.querySelector({selector});
      target.scrollIntoView({{block:"center"}});
      const box = target.getBoundingClientRect();
      return [box.x + box.width / 2, box.y + box.height / 2];
    }})()""")

def tap(selector):
    click_at_xy(*position(selector))

def read(selector):
    return js(f"document.querySelector({json.dumps(selector)}).innerText")

def check_images():
    failures = js("""Promise.all([...document.querySelectorAll('main img')].map(img => {
      img.loading = 'eager';
      return img.decode().then(() => null, () => img.src);
    })).then(results => results.filter(Boolean))""")
    assert not failures, failures

def console_errors():
    found = []
    for event in drain_events():
        method = event.get("method")
        params = event.get("params", {})
        if method == "Runtime.exceptionThrown":
            found.append(params.get("exceptionDetails", {}).get("text"))
        if method == "Runtime.consoleAPICalled" and params.get("type") == "error":
            found.append([arg.get("value", arg.get("description")) for arg in params.get("args", [])])
        if method == "Log.entryAdded" and params.get("entry", {}).get("level") == "error":
            found.append(params["entry"].get("text"))
    return found

tab = new_tab("about:blank")
try:
    cdp("Runtime.enable")
    cdp("Log.enable")
    drain_events()
    for width, height, label in [(1440, 900, "desktop"), (768, 1024, "tablet"), (390, 844, "mobil")]:
        viewport(width, height)
        visit()
        check_images()
        assert js("document.documentElement.scrollWidth") == width
        assert js("document.querySelector('h1').getBoundingClientRect().height / parseFloat(getComputedStyle(document.querySelector('h1')).lineHeight)") < 3.15
        capture_screenshot(f"docs/screenshots/startseite-{label}.png")
    tap(".mobile-nav summary")
    assert js("document.querySelector('.mobile-nav').open")
    tap(".mobile-nav nav > a:nth-child(5)")
    wait_for_load()
    assert "Teilhaber" in read("h1")
    assert js("document.documentElement.scrollWidth") == 390
    tap(".detail-hero .button")
    assert js("location.hash") == "#beteiligung"
    assert "12 Monaten" in read("#membership-builder .tool-result")
    select_option("#membership-builder select", "50")
    assert "66 Monaten" in read("#membership-builder .tool-result")
    tap("#vorteilsbudget .benefit-choices label:last-child input")
    assert "über deinem Jahresbudget" in read("#vorteilsbudget .tool-result")
    tap("#vorteilsbudget .tool-fields input")
    assert "noch verfügbar" in read("#vorteilsbudget .tool-result")
    select_option("#vorteilsbudget select", "2")
    budget = read("#vorteilsbudget .tool-result").replace("\u00a0", " ")
    assert "380 €" in budget, budget

    visit("konto-eroeffnen/")
    select_option(".demo-card select", "Invest Direct als Depot")
    tap(".demo-card .button--primary")
    assert "Invest Direct als Depot" in read(".demo-choice")
    tap(".demo-card .button--primary")
    assert "Beispiel ist eingerichtet" in read("#demo-heading")
    tap(".demo-card .button--primary")
    assert "Beispielprofil" in read("#demo-heading")

    visit("login/")
    tap(".demo-card button")
    assert "2.480,00 €" in read("#login-preview")
    tap(".demo-card button")
    assert js("document.querySelector('#login-preview').hidden")

    visit("hilfe/")
    tap(".faq summary")
    assert "keine Konten" in read(".faq details[open] p")

    viewport(1440, 900)
    for route, filename in [
        ("banking/peoples-everyday/", "gehaltskonto"), ("invest-save/", "invest-save"),
        ("home/", "wohnen"), ("life/", "lebenswelten"), ("membership/", "membership"),
    ]:
        visit(route)
        check_images()
        capture_screenshot(f"docs/screenshots/{filename}.png")

    js("document.querySelector('.tools-wrap').scrollIntoView()")
    capture_screenshot("docs/screenshots/membership-rechner.png")
    visit()
    check_images()
    js("document.querySelector('.editorial .campaign-band').scrollIntoView()")
    capture_screenshot("docs/screenshots/startseite-produkte.png")
    js("document.querySelector('.life-feature .tiles').scrollIntoView()")
    capture_screenshot("docs/screenshots/lebenswelten-auswahl.png")
    js("document.querySelector('.home-membership .campaign-band').scrollIntoView()")
    capture_screenshot("docs/screenshots/teilhabe-kampagne.png")
    errors = console_errors()
    assert not errors, errors
    print("Responsive Layouts, Bilder, Navigation, Rechner, Konto-, Login- und Hilfe-Demos geprüft. Keine Browser-Konsolenfehler.")
finally:
    close_tab()
