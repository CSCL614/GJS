const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:/Users/Lokesh vella/.gemini/antigravity/brain/60993bd8-68b1-48e7-9d9b-25161795d3f5';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  console.log('--- TESTING ACCUMULATED TIMER ACROSS MULTI-PAGE TRANSITIONS ---');
  const profileDir = path.join(ARTIFACT_DIR, 'scratch', 'chrome-profile-multipage');
  if (!fs.existsSync(profileDir)) fs.mkdirSync(profileDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    userDataDir: profileDir,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://localhost:3000/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return p && (p.classList.contains('hidden') || p.style.display === 'none');
  });

  // Spend 1 minute on Home (advance 60,000ms)
  console.log('Browsing Home page for 1 minute (60,000ms)...');
  await page.evaluate(() => {
    window.GJSFeedbackSystem.advanceActiveTimeMs(60000);
  });

  let t1 = await page.evaluate(() => window.GJSFeedbackSystem.getActiveTimeMs());
  console.log(`Active time on Home: ${t1}ms`);

  // Navigate to About page
  console.log('Transitioning to About page...');
  const aboutLink = await page.$('nav#navbar a[href="about.html"]');
  await aboutLink.click();

  // Wait for transition to complete
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return window.location.href.includes('about.html') && p && (p.classList.contains('hidden') || p.style.display === 'none');
  }, { timeout: 6000 });

  let t2 = await page.evaluate(() => window.GJSFeedbackSystem.getActiveTimeMs());
  console.log(`Active time preserved on About page: ${t2}ms`);
  if (t2 < 60000) throw new Error(`Timer did not persist across navigation: ${t2}ms`);

  // Browse for another 1 minute on About page (advance 60,000ms)
  console.log('Browsing About page for another 1 minute (60,000ms)...');
  await page.evaluate(() => {
    window.GJSFeedbackSystem.advanceActiveTimeMs(60000);
  });

  // Check that popup opens on About page!
  await page.waitForFunction(() => {
    const b = document.getElementById('patient-feedback-backdrop');
    return b && b.classList.contains('open');
  }, { timeout: 2000 });

  console.log('[SUCCESS] Feedback popup opened on About page after 1 min on Home + 1 min on About (total 2 mins)!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'feedback-popup-05-multipage-about.png') });

  await browser.close();
  console.log('--- MULTI-PAGE TIMER PERSISTENCE TEST PASSED! ---');
})();
