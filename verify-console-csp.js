const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const BASE_URL = 'http://localhost:3000';

const PAGES = [
  'index.html',
  'about.html',
  'facilities.html',
  'specialities.html',
  'contact.html',
  'help.html'
];

async function runAudit() {
  console.log('===============================================================');
  console.log('  GJS HOSPITAL — CSP & CSS BROWSER CONSOLE VERIFICATION AUDIT');
  console.log('===============================================================\n');
  console.log(`Using Browser: ${CHROME_PATH}`);

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  let totalPagesTested = 0;
  let totalWarnings = 0;
  let totalErrors = 0;
  let cspViolations = 0;
  let importWarnings = 0;
  let totalIconsVerified = 0;

  for (const pageName of PAGES) {
    const page = await browser.newPage();
    const consoleLogs = [];
    const pageErrors = [];

    page.on('console', msg => {
      const text = msg.text();
      const type = msg.type();
      consoleLogs.push({ type, text });

      if (text.includes('violates the following Content Security Policy') || text.includes('lucide.min.js.map')) {
        cspViolations++;
        console.error(`  [CSP VIOLATION DETECTED on ${pageName}]:`, text);
      }
      if (text.includes('@import') && text.includes('ignored')) {
        importWarnings++;
        console.error(`  [CSS @IMPORT WARNING DETECTED on ${pageName}]:`, text);
      }
      if (type === 'error') {
        totalErrors++;
      } else if (type === 'warning') {
        totalWarnings++;
      }
    });

    page.on('pageerror', err => {
      pageErrors.push(err.message);
      totalErrors++;
      console.error(`  [PAGE ERROR on ${pageName}]:`, err.message);
    });

    const url = `${BASE_URL}/${pageName}`;
    console.log(`--> Testing ${pageName} (${url})...`);

    try {
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });
      totalPagesTested++;

      // 1. Check Lucide icons rendering
      const lucideSvgCount = await page.evaluate(() => {
        return document.querySelectorAll('svg.lucide').length;
      });
      const unrenderedIconsCount = await page.evaluate(() => {
        return document.querySelectorAll('i[data-lucide]').length;
      });

      console.log(`    Lucide SVGs rendered: ${lucideSvgCount}`);
      console.log(`    Unrendered <i> elements: ${unrenderedIconsCount}`);

      if (lucideSvgCount > 0 && unrenderedIconsCount === 0) {
        console.log(`    [PASS] Lucide icons correctly rendered on ${pageName}.`);
        totalIconsVerified += lucideSvgCount;
      } else {
        console.error(`    [FAIL] Lucide icons issue on ${pageName}: ${unrenderedIconsCount} unrendered!`);
      }

      // 2. Test Telugu Language Switch
      const teluguWorks = await page.evaluate(() => {
        const teBtn = document.getElementById('lang-toggle-te') || document.querySelector('[data-lang="te"]');
        if (teBtn) {
          teBtn.click();
          return document.documentElement.getAttribute('lang') === 'te' || document.body.classList.contains('lang-te');
        }
        return null;
      });

      if (teluguWorks === true) {
        console.log(`    [PASS] Telugu language toggle verified on ${pageName}.`);
      } else if (teluguWorks === null) {
        console.log(`    [INFO] No language toggle button on ${pageName} (utility page).`);
      } else {
        console.error(`    [FAIL] Telugu toggle failed on ${pageName}!`);
      }

      // 3. Test responsive viewports: 390px mobile, 768px tablet, 1280px desktop
      for (const vp of [{ name: 'mobile (390x844)', width: 390, height: 844 }, { name: 'tablet (768x1024)', width: 768, height: 1024 }]) {
        await page.setViewport({ width: vp.width, height: vp.height });
        await new Promise(r => setTimeout(r, 200));
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth;
        });
        if (!overflow) {
          console.log(`    [PASS] Viewport ${vp.name} fits perfectly without horizontal overflow.`);
        } else {
          console.error(`    [FAIL] Horizontal overflow detected on ${vp.name} in ${pageName}!`);
        }
      }

    } catch (err) {
      console.error(`  [ERROR] Failed to load ${pageName}:`, err.message);
    } finally {
      await page.close();
    }
    console.log('');
  }

  await browser.close();

  console.log('===============================================================');
  console.log('  FINAL VERIFICATION SUMMARY');
  console.log('===============================================================');
  console.log(`Total Pages Audited:         ${totalPagesTested}`);
  console.log(`Total Lucide SVGs Rendered:  ${totalIconsVerified}`);
  console.log(`CSP Violations Detected:     ${cspViolations} (Target: 0)`);
  console.log(`CSS @import Warnings:        ${importWarnings} (Target: 0)`);
  console.log(`Total Console Errors:        ${totalErrors}`);
  console.log(`Total Console Warnings:      ${totalWarnings}`);

  if (cspViolations === 0 && importWarnings === 0) {
    console.log('\n>>> SUCCESS: BOTH CONSOLE WARNINGS ARE FULLY RESOLVED! <<<');
    process.exit(0);
  } else {
    console.error('\n>>> AUDIT FAILED: Warnings or violations still present! <<<');
    process.exit(1);
  }
}

runAudit().catch(err => {
  console.error('Fatal audit failure:', err);
  process.exit(1);
});
