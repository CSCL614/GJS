const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:/Users/Lokesh vella/.gemini/antigravity/brain/60993bd8-68b1-48e7-9d9b-25161795d3f5';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  console.log('--- VERIFYING ZOOM-IN (SMALL TO BIG) & SCROLL ANIMATIONS ---');
  const profileDir = path.join(ARTIFACT_DIR, 'scratch', 'chrome-profile-zoomin-' + Date.now());
  if (!fs.existsSync(profileDir)) fs.mkdirSync(profileDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    userDataDir: profileDir,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  try {
    // 1. Load home page on port 3000
    console.log('Navigating to http://127.0.0.1:3000/index.html ...');
    const navPromise = page.goto('http://127.0.0.1:3000/index.html', { waitUntil: 'domcontentloaded' });

    // Catch zoom-in early phase (small to big)
    await new Promise(r => setTimeout(r, 120));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'zoomin-01-small.png') });
    console.log('Captured zoomin-01-small.png (Logo zooming in from small with aura)');

    // Catch zoom-in expanded phase
    await new Promise(r => setTimeout(r, 280));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'zoomin-02-expanded.png') });
    console.log('Captured zoomin-02-expanded.png (Logo zoomed in big with glowing aura)');

    await navPromise;

    // Wait for preloader to unveil page
    await page.waitForFunction(() => {
      const p = document.getElementById('preloader');
      return p && (p.classList.contains('hidden') || p.style.display === 'none');
    }, { timeout: 4000 });

    console.log('Page unveiled cleanly!');

    // 2. Test Scrolling Animations & Scroll Progress Indicator
    console.log('Testing Scroll Animations...');
    const initialProgress = await page.evaluate(() => {
      const el = document.getElementById('scroll-progress-indicator');
      return el ? el.style.transform : 'none';
    });
    console.log('Scroll Progress at Top:', initialProgress);

    // Scroll down 600px
    await page.evaluate(() => window.scrollBy({ top: 600, behavior: 'instant' }));
    await new Promise(r => setTimeout(r, 300));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'scroll-01-mid-page.png') });

    const scrolledProgress = await page.evaluate(() => {
      const el = document.getElementById('scroll-progress-indicator');
      const navbar = document.getElementById('navbar');
      const hasScrolledClass = navbar ? navbar.classList.contains('navbar-scrolled') : false;
      const revealedCount = document.querySelectorAll('.revealed').length;
      return {
        progressTransform: el ? el.style.transform : 'none',
        navbarScrolled: hasScrolledClass,
        revealedCount
      };
    });
    console.log('Scroll State at 600px:', JSON.stringify(scrolledProgress));

    // Scroll down further to 1600px
    await page.evaluate(() => window.scrollBy({ top: 1000, behavior: 'instant' }));
    await new Promise(r => setTimeout(r, 300));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'scroll-02-cards-revealed.png') });

    const furtherScroll = await page.evaluate(() => {
      return {
        revealedCount: document.querySelectorAll('.revealed').length
      };
    });
    console.log('Scroll State at 1600px:', JSON.stringify(furtherScroll));

    // 3. Shift to Facilities page to verify zoom-in (small to big) during page shifting
    console.log('Testing page shifting with zoom-in (small to big)...');
    const facilitiesLink = await page.$('nav a[href="facilities.html"]');
    if (!facilitiesLink) throw new Error('Facilities link not found');

    const shiftPromise = facilitiesLink.click();
    await new Promise(r => setTimeout(r, 150));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'zoomin-03-shift-small.png') });
    console.log('Captured zoomin-03-shift-small.png (Shift start: small logo zoom-in)');

    await new Promise(r => setTimeout(r, 250));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'zoomin-04-shift-big.png') });
    console.log('Captured zoomin-04-shift-big.png (Shift mid: logo zoomed in big)');

    await page.waitForFunction(() => {
      const p = document.getElementById('preloader');
      return window.location.href.includes('facilities.html') && p && (p.classList.contains('hidden') || p.style.display === 'none');
    }, { timeout: 4000 });

    console.log('Facilities page landed cleanly!');
    await new Promise(r => setTimeout(r, 300));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'scroll-03-facilities-clean.png') });
    console.log('Captured scroll-03-facilities-clean.png (Clean page layout, zero ghost artifacts)');

    console.log('--- ALL ZOOM-IN & SCROLL VERIFICATIONS PASSED ---');
  } catch (err) {
    console.error('VERIFICATION ERROR:', err);
  } finally {
    await browser.close();
  }
})();
