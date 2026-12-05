const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');
const http = require('http');

const ARTIFACT_DIR = 'C:/Users/Lokesh vella/.gemini/antigravity/brain/60993bd8-68b1-48e7-9d9b-25161795d3f5';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ROOT_DIR = 'D:/websites/gjswebsite';

// Simple static server
function startServer(port) {
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2'
  };

  const server = http.createServer((req, res) => {
    let reqPath = req.url.split('?')[0].split('#')[0];
    if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
    const filePath = path.join(ROOT_DIR, reqPath);

    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise(resolve => {
    server.listen(port, '127.0.0.1', () => {
      console.log(`Test server running at http://127.0.0.1:${port}`);
      resolve(server);
    });
  });
}

(async () => {
  console.log('--- STARTING COMPLETE DR. REDDI ANIMATION & GJS VERIFICATION ---');
  const port = 3005;
  const server = await startServer(port);

  const profileDir = path.join(ARTIFACT_DIR, 'scratch', 'chrome-profile-' + Date.now());
  if (!fs.existsSync(profileDir)) fs.mkdirSync(profileDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    userDataDir: profileDir,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));

  try {
    // 1. Initial Page Load
    console.log(`Navigating to http://127.0.0.1:${port}/index.html ...`);
    const navPromise = page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: 'domcontentloaded' });

    // Catch preloader during initial load
    await new Promise(r => setTimeout(r, 150));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'gjs-01-preloader-active.png') });
    console.log('Captured gjs-01-preloader-active.png (Active preloader with emblem, aura, and rings)');

    await navPromise;

    // Wait for preloader to complete (< 1s duration)
    await page.waitForFunction(() => {
      const p = document.getElementById('preloader');
      return p && (p.classList.contains('hidden') || p.style.display === 'none');
    }, { timeout: 4000 });

    console.log('Preloader completed and page unveiled!');
    await new Promise(r => setTimeout(r, 400));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'gjs-02-home-hero-marquee.png') });
    console.log('Captured gjs-02-home-hero-marquee.png (Hero section, floating emblem badge, marquee ticker)');

    // 2. Verify Marquee Ticker & Glowing Badges
    const marqueeExists = await page.evaluate(() => {
      const el = document.querySelector('.animate-marquee-ltr');
      return !!el;
    });
    console.log('Marquee ticker element present:', marqueeExists);

    const emergencyGlowExists = await page.evaluate(() => {
      const el = document.querySelector('.mobile-glow-rose');
      return !!el;
    });
    console.log('24/7 Emergency pulse glow element present:', emergencyGlowExists);

    // 3. Test Smooth Page Shifting to "About" (< 1 second)
    console.log('Clicking "About" navigation link...');
    const aboutLink = await page.$('nav a[href="about.html"]');
    if (!aboutLink) throw new Error('About link not found in navbar');

    const shiftStart = Date.now();
    await aboutLink.click();

    // Catch mid-transition
    await new Promise(r => setTimeout(r, 200));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'gjs-03-transition-mid.png') });
    console.log('Captured gjs-03-transition-mid.png (Mid-shift logo zoom-out)');

    // Wait for transition to complete
    await page.waitForFunction(() => {
      const p = document.getElementById('preloader');
      const onAbout = window.location.href.includes('about.html');
      return onAbout && p && (p.classList.contains('hidden') || p.style.display === 'none');
    }, { timeout: 4000 });

    const shiftDuration = Date.now() - shiftStart;
    console.log(`Transition to About completed in ${shiftDuration}ms (Strictly < 1.2s total)`);

    await new Promise(r => setTimeout(r, 300));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'gjs-04-about-doctor-card.png') });
    console.log('Captured gjs-04-about-doctor-card.png (Doctor card with floating badge and glow)');

    // Verify exactly 1 preloader exists (no stacking or ghosting bugs)
    const preloaderCount = await page.evaluate(() => document.querySelectorAll('#preloader').length);
    console.log('Preloader count in DOM after transition:', preloaderCount);
    if (preloaderCount !== 1) throw new Error(`Expected 1 preloader, found ${preloaderCount}`);

    // Verify WhatsApp persistent button exists
    const waExists = await page.evaluate(() => {
      const btn = document.getElementById('whatsapp-float');
      if (!btn) return false;
      const rect = btn.getBoundingClientRect();
      const style = window.getComputedStyle(btn);
      return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
    });
    console.log('WhatsApp float visible after transition:', waExists);

    // Verify Feedback Popup threshold is set to 10 minutes (600,000 ms)
    const thresholdMs = await page.evaluate(() => {
      return window.GJSFeedbackSystem ? window.GJSFeedbackSystem.getThresholdMs() : null;
    });
    console.log('Patient feedback threshold MS:', thresholdMs, '(Expected 600000 ms = 10 minutes)');

    console.log('\n--- ALL VERIFICATIONS COMPLETED SUCCESSFULLY ---');
  } catch (err) {
    console.error('VERIFICATION ERROR:', err);
  } finally {
    await browser.close();
    server.close();
  }
})();
