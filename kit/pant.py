import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":1366,"height":768})
    for i,h in enumerate(sys.argv[2:]):
        pg.goto(f"http://localhost:8812/{sys.argv[1]}/index.html#{h}"); pg.wait_for_timeout(1500); 
        pg.evaluate("document.querySelectorAll('.pzc-pasos .paso').forEach(x=>x.classList.remove('oculto'))"); pg.wait_for_timeout(100); pg.screenshot(path=f"/tmp/p{i}.png")
