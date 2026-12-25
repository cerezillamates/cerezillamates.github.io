import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":1366,"height":768},device_scale_factor=2)
    pg.goto(f"http://localhost:8812/{sys.argv[1]}"); pg.wait_for_timeout(600)
    if pg.query_selector('[data-h="todas"]'): pg.click('[data-h="todas"]'); pg.wait_for_timeout(100)
    pg.screenshot(path=sys.argv[2])
