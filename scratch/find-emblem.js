const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  try {
    const browser = await puppeteer.launch({
      executablePath: CHROME_PATH,
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--disable-session-crashed-bubble']
    });
    const page = await browser.newPage();
    await page.goto('https://www.drreddisankararao.com/', { waitUntil: 'networkidle2', timeout: 30000 });
    const elements = await page.evaluate(() => {
      const els = Array.from(document.querySelectorAll('[class*="emblem"], [class*="mobile-glow"], [class*="marquee"]'));
      return els.map(e => ({
        tag: e.tagName,
        className: e.className,
        outerHTML: e.outerHTML.substring(0, 300)
      }));
    });
    console.log('Found ' + elements.length + ' elements');
    console.log(JSON.stringify(elements, null, 2));
    await browser.close();
  } catch (err) {
    console.error(err);
  }
})();
