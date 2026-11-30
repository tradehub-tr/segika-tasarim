const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.SEGIKA_PLAYWRIGHT || 'playwright');

const source = path.resolve(__dirname, '..', '..');
const url = process.env.SEGIKA_PREVIEW_URL || 'http://127.0.0.1:8765/';
const main = ['index.html', '404.html', 'hizmetler.html', 'hakkimizda.html', 'landing.html', 'tesvik.html', 'ucretsiz-deneme.html', 'duyuru.html', 'tesekkurler.html'];
const directories = fs.readdirSync(source).filter(name => name.startsWith('renk-') || name === 'v2').sort();
const pages = [...main, ...directories.flatMap(dir => fs.readdirSync(path.join(source,dir)).filter(name=>name.endsWith('.html')).sort().map(name=>dir+'/'+name))].filter(name => !process.env.SEGIKA_AUDIT_FILTER || new RegExp(process.env.SEGIKA_AUDIT_FILTER).test(name));
const sizes = [[320, 680], [1440, 950]];

async function inspect(browser, route, size) {
  const [width,height] = size;
  const page = await browser.newPage({ viewport: {width,height}, reducedMotion: 'reduce' });
  const unexpected = [];
  const external = new URL(url).origin;
  await page.route('**/*', req => new URL(req.request().url()).origin === external ? req.continue() : req.abort());
  page.on('pageerror', error => unexpected.push({ script: error.message }));
  page.on('response', response => {
    if (new URL(response.url()).origin === external && response.status() >= 400)
      unexpected.push({ status: response.status(), url: response.url() });
  });
  try {
    await page.goto(new URL(route,url).href, {waitUntil:'load'});
    await page.waitForFunction(() => getComputedStyle(document.documentElement).getPropertyValue('--sg-action').trim() !== '', undefined, {timeout:15000});
    const result = await page.evaluate(() => {
      const root = document.documentElement;
      const token = getComputedStyle(root).getPropertyValue('--sg-action').trim().toLowerCase();
      const targets = '.btn-o, .ib-btn .ib-label, .btn-p, .logo i, .wordmark i';
      const painted = [...document.querySelectorAll(targets)].filter(el => el.getClientRects().length > 0);
      const greenUI = painted.some(el => {
        const style = getComputedStyle(el);
        return style.backgroundColor === 'rgb(30, 215, 96)' || style.backgroundImage.includes('rgb(30, 215, 96)');
      });
      return { brand: root.dataset.brand, token, greenUI, checkedPaints: painted.length, scrollWidth: root.scrollWidth,
        h1: document.querySelector('h1')?.textContent.trim(), mode: getComputedStyle(root).colorScheme };
    });
    return { route, width, height, ...result, unexpected };
  } catch(error) {
    return {route,width,height,error:error.message,unexpected};
  } finally {
    await page.close();
  }
}

(async()=>{
  const browser = await chromium.launch({executablePath:process.env.SEGIKA_CHROME || undefined,headless:true});
  const jobs=pages.flatMap(route=>sizes.map(size=>[route,size]));
  const results=[];
  let cursor=0;
  try {
    await Promise.all(Array.from({length:4},async()=>{
      while(cursor<jobs.length){
        const [route,size]=jobs[cursor++];
        results.push(await inspect(browser,route,size));
      }
    }));
    results.sort((a,b)=>a.route.localeCompare(b.route) || a.width-b.width);
    const failures=results.filter(x=>x.error || x.unexpected.length || x.brand!=='segika-green' || x.token!=='#1ed760' || !x.greenUI || !x.h1 || x.scrollWidth>x.width);
    console.log(JSON.stringify({browser:browser.version(), routes:pages.length, passed:results.length-failures.length, failures, results},null,2));
    if(failures.length)process.exitCode=1;
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1});
