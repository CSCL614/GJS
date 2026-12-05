const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:/Users/Lokesh vella/.gemini/antigravity/brain/60993bd8-68b1-48e7-9d9b-25161795d3f5';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  console.log('--- STARTING RECURRING 10-MINUTE FEEDBACK POPUP VERIFICATION ---');
  const profileDir = path.join(ARTIFACT_DIR, 'scratch', 'chrome-profile-feedback-10min');
  if (!fs.existsSync(profileDir)) fs.mkdirSync(profileDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    userDataDir: profileDir,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));

  // 1. Load website
  console.log('Loading http://localhost:3000/index.html...');
  await page.goto('http://localhost:3000/index.html', { waitUntil: 'domcontentloaded' });

  // Wait for initial preloader to unveil
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return p && (p.classList.contains('hidden') || p.style.display === 'none');
  }, { timeout: 6000 });

  console.log('Site loaded and preloader unveiled.');

  // 2. Check initial timer state
  const initialActive = await page.evaluate(() => window.GJSFeedbackSystem.getActiveTimeMs());
  const threshold = await page.evaluate(() => window.GJSFeedbackSystem.getThresholdMs());
  console.log(`Initial active time: ${initialActive}ms, Threshold: ${threshold}ms (600,000ms = 10 mins)`);
  if (threshold !== 600000) throw new Error(`Threshold is ${threshold}ms, expected 600,000ms (10 minutes)!`);

  // 3. Fast-forward timer by 5 minutes (300,000ms) - should NOT open yet
  console.log('Advancing timer by 5 minutes (300,000ms)...');
  await page.evaluate(() => {
    window.GJSFeedbackSystem.advanceActiveTimeMs(300000);
  });
  let isModalOpen5Min = await page.evaluate(() => window.GJSFeedbackSystem.isModalOpen());
  console.log('Is modal open at 5 minutes? (Should be false):', isModalOpen5Min);
  if (isModalOpen5Min) throw new Error('Modal opened prematurely at 5 minutes!');

  // 4. Advance timer by another 5 minutes (total 10 minutes = 600,000ms) - should open!
  console.log('Advancing timer by another 5 minutes (total 10 minutes = 600,000ms)...');
  await page.evaluate(() => {
    window.GJSFeedbackSystem.advanceActiveTimeMs(300000);
  });

  // Verify modal is open
  await page.waitForFunction(() => {
    const b = document.getElementById('patient-feedback-backdrop');
    return b && b.classList.contains('open');
  }, { timeout: 2000 });

  console.log('[SUCCESS] Feedback popup opened after exactly 10 minutes!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'feedback-popup-10min-01-opened.png') });

  // 5. Test Closing the Popup
  console.log('Closing the feedback popup via close button...');
  const closeBtn = await page.$('#pf-modal-close');
  if (!closeBtn) throw new Error('Close button not found');
  await closeBtn.click();

  await page.waitForFunction(() => {
    const b = document.getElementById('patient-feedback-backdrop');
    return b && !b.classList.contains('open');
  }, { timeout: 2000 });

  console.log('[SUCCESS] Feedback popup closed cleanly!');

  // Verify timer was reset to 0
  const resetTime = await page.evaluate(() => window.GJSFeedbackSystem.getActiveTimeMs());
  console.log(`Active time after closing: ${resetTime}ms (should be 0)`);
  if (resetTime > 3000) throw new Error(`Timer did not reset to 0 upon closing: ${resetTime}ms`);

  // 6. Verify Recurring Behavior: Simulate another 10 minutes (600,000ms)
  console.log('Simulating another 10 minutes of browsing for recurring popup...');
  await page.evaluate(() => {
    window.GJSFeedbackSystem.advanceActiveTimeMs(600000);
  });

  // Verify modal opens AGAIN
  await page.waitForFunction(() => {
    const b = document.getElementById('patient-feedback-backdrop');
    return b && b.classList.contains('open');
  }, { timeout: 2000 });

  console.log('[SUCCESS] Feedback popup opened AGAIN after the second 10-minute cycle!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'feedback-popup-10min-02-opened.png') });

  await browser.close();
  console.log('--- ALL RECURRING 10-MINUTE POPUP TESTS PASSED SUCCESSFULLY! ---');
})();
