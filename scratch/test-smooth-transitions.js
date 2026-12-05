const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:/Users/Lokesh vella/.gemini/antigravity/brain/60993bd8-68b1-48e7-9d9b-25161795d3f5';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  console.log('--- STARTING SMOOTH TRANSITIONS & HOVER VERIFICATION ---');
  const profileDir = path.join(ARTIFACT_DIR, 'scratch', 'chrome-profile');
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
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));

  // 1. Load Home Page
  console.log('Navigating to http://localhost:3000/index.html...');
  await page.goto('http://localhost:3000/index.html', { waitUntil: 'domcontentloaded' });

  // Wait for initial preloader to finish (1.65s + 450ms fade out)
  console.log('Waiting for initial preloader to unveil...');
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return p && (p.classList.contains('hidden') || p.style.display === 'none');
  }, { timeout: 6000 });

  console.log('Initial page ready!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'transition-01-home-ready.png') });

  // 2. Click "About" link and monitor transition
  console.log('Clicking "About" nav link...');
  const aboutLink = await page.$('nav#navbar a[href="about.html"]');
  if (!aboutLink) throw new Error('About link not found in navbar');

  const shiftStart = Date.now();
  await aboutLink.click();

  // Check preloader becomes visible
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return p && p.style.display === 'flex' && !p.classList.contains('loaded');
  }, { timeout: 1000 });

  console.log('Preloader smoothly activated on click!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'transition-02-about-animating.png') });

  // Wait for transition to complete and new page to unveil
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    const onAbout = window.location.href.includes('about.html');
    return onAbout && p && (p.classList.contains('hidden') || p.style.display === 'none');
  }, { timeout: 6000 });

  const shiftDuration = Date.now() - shiftStart;
  console.log(`About page transition completed in ${shiftDuration}ms (expected ~1.6s-2.0s)`);

  const aboutUrl = page.url();
  const aboutTitle = await page.title();
  const preloaderCount = await page.evaluate(() => document.querySelectorAll('#preloader').length);
  const activeNavText = await page.evaluate(() => {
    const active = document.querySelector('nav#navbar .nav-link.active');
    return active ? active.textContent.trim() : 'NONE';
  });

  console.log('URL:', aboutUrl);
  console.log('Title:', aboutTitle);
  console.log('Active Nav Link:', activeNavText);
  console.log('Preloader Count in DOM:', preloaderCount);

  if (preloaderCount !== 1) throw new Error(`Expected exactly 1 preloader, found ${preloaderCount}`);
  if (activeNavText !== 'About') throw new Error(`Expected active nav link 'About', found '${activeNavText}'`);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'transition-03-about-landed.png') });
  await new Promise(r => setTimeout(r, 600));

  // 3. Click "Contact Us" link
  console.log('Clicking "Contact Us" nav link...');
  const contactLink = await page.$('nav#navbar a[href="contact.html"]');
  if (!contactLink) throw new Error('Contact link not found in navbar');

  const contactShiftStart = Date.now();
  await contactLink.click();

  // Check preloader becomes visible
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return p && p.style.display === 'flex' && !p.classList.contains('loaded');
  }, { timeout: 1000 });

  console.log('Preloader smoothly activated for Contact transition!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'transition-04-contact-animating.png') });

  // Wait for Contact page to unveil
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    const onContact = window.location.href.includes('contact.html');
    return onContact && p && (p.classList.contains('hidden') || p.style.display === 'none');
  }, { timeout: 6000 });

  const contactShiftDuration = Date.now() - contactShiftStart;
  console.log(`Contact page transition completed in ${contactShiftDuration}ms`);

  const contactFeedbackMounted = await page.evaluate(() => {
    const mount = document.getElementById('contact-feedback-mount');
    return mount && mount.querySelector('#pf-form-contact') !== null;
  });

  console.log('Contact Feedback Form Mounted:', contactFeedbackMounted);
  if (!contactFeedbackMounted) throw new Error('Expected feedback form mounted in contact-feedback-mount');

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'transition-05-contact-landed.png') });

  // 4. Test Browser Back Button
  console.log('Testing Browser Back Button (popstate)...');
  await page.goBack();

  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    const onAbout = window.location.href.includes('about.html');
    return onAbout && p && (p.classList.contains('hidden') || p.style.display === 'none');
  }, { timeout: 6000 });

  console.log('Popstate navigation back to About page succeeded!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'transition-06-back-to-about.png') });

  // 5. Test Hover State on Buttons and Cards
  console.log('Testing button hover state...');
  const callBtn = await page.$('nav#navbar a[href="tel:7981225781"]');
  if (callBtn) {
    await callBtn.hover();
    await new Promise(r => setTimeout(r, 300));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'hover-01-call-button.png') });
  }

  await browser.close();
  console.log('--- ALL TESTS PASSED SUCCESSFULLY! ---');
})();
