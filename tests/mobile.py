from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
def serve(route):
 u=urlparse(route.request.url)
 if u.hostname!='local.test':return route.abort()
 f=Path(u.path.lstrip('/') or 'index.html')
 if not f.suffix:f=f.with_suffix('.html')
 if f.is_file():return route.fulfill(path=str(f))
 route.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page()
 p.route('**/*',serve)
 errors=[]
 p.on('pageerror',lambda err:errors.append((p.url,str(err))))
 for w in [320,390]:
  p.set_viewport_size(dict(width=w,height=800))
  count=0
  for f in [*Path('.').glob('*.html'),*Path('guides').glob('*.html')]:
   if f.name=='404.html':continue
   p.goto('http://local.test/'+str(f))
   count+=1
   if p.evaluate('document.documentElement.scrollWidth>innerWidth'):errors.append((str(f),w))
   if f.name.endswith('-calculator.html'):
    assert p.evaluate("!!window.USFC && Object.keys(window).some(k => k.startsWith('USFC_') && typeof window[k]?.compute === 'function')"), f
   if w==320 and f.stem.split('-calculator')[0] in ['solar','home-battery','heat-pump','ev-vs-gas']:
    assert p.locator("[id^=out]").first.inner_text() not in ["—", "$0", ""]
    print(f,p.locator('[id^=out]').all_text_contents()[:9],flush=True)
  print(w,count,errors,flush=True)
 p.goto('http://local.test/heat-pump-calculator.html')
 from playwright.sync_api import expect
 expect(p.locator('#outAnnualSavings')).to_have_text('$90')
 p.locator('#electricRate').fill('0.20')
 expect(p.locator('#outPayback')).to_have_text('No payback')
 expect(p.locator('#outAnnualSavings')).to_have_text('-$390')
 p.locator('#fuelPrice').fill('0')
 expect(p.locator('#outAnnualSavings')).to_have_text('Check inputs')
 p.locator('#fuelType').select_option('electric')
 expect(p.locator('#fuelPrice')).to_be_hidden()
 expect(p.locator('#outAnnualSavings')).not_to_have_text('Check inputs')
 p.locator('#fuelType').select_option('oil')
 expect(p.locator('#fuelUnit')).to_have_text('$/gal')
 for slug,field in [('paycheck','state'),('rsu-tax','rsuState')]:
  p.goto('http://local.test/'+slug+'-calculator.html')
  for code,warning in [('ID','Idaho'),('VT','Vermont'),('TX','')]:
   p.select_option('#'+field,code)
   if warning: expect(p.locator('#stateLimit')).to_contain_text(warning)
   else: expect(p.locator('#stateLimit')).to_be_empty()
 b.close()
 assert not errors, errors
