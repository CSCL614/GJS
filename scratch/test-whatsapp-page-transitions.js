const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:/Users/Lokesh vella/.gemini/antigravity/brain/60993bd8-68b1-48e7-9d9b-25161795d3f5';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  console.log('--- TESTING WHATSAPP FLOATING BUTTON ACROSS PAGE TRANSITIONS ---');
  const profileDir = path.join(ARTIFACT_DIR, 'scratch', 'chrome-profile-wa-shift');
  if (!fs.existsSync(profileDir)) fs.mkdirSync(profileDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    userDataDir: profileDir,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // 1. Home Page
  console.log('Loading Home page...');
  await page.goto('http://localhost:3000/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return p && (p.classList.contains('hidden') || p.style.display === 'none');
  });

  let waVisibleHome = await page.evaluate(() => {
    const btn = document.getElementById('whatsapp-float');
    if (!btn) return false;
    const rect = btn.getBoundingClientRect();
    const style = window.getComputedStyle(btn);
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  });
  console.log('WhatsApp Button visible on Home:', waVisibleHome);
  if (!waVisibleHome) throw new Error('WhatsApp button not visible on Home page!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'wa-shift-01-home.png') });

  // 2. Shift to About Page
  console.log('Shifting to About page...');
  const aboutLink = await page.$('nav#navbar a[href="about.html"]');
  await aboutLink.click();

  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return window.location.href.includes('about.html') && p && (p.classList.contains('hidden') || p.style.display === 'none');
  }, { timeout: 6000 });

  let waVisibleAbout = await page.evaluate(() => {
    const btn = document.getElementById('whatsapp-float');
    if (!btn) return false;
    const rect = btn.getBoundingClientRect();
    const style = window.getComputedStyle(btn);
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  });
  console.log('WhatsApp Button visible on About page:', waVisibleAbout);
  if (!waVisibleAbout) throw new Error('WhatsApp button disappeared after shifting to About page!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'wa-shift-02-about.png') });

  // 3. Shift to Facilities Page
  console.log('Shifting to Facilities page...');
  const facilitiesLink = await page.$('nav#navbar a[href="facilities.html"]');
  await facilitiesLink.click();

  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return window.location.href.includes('facilities.html') && p && (p.classList.contains('hidden') || p.style.display === 'none');
  }, { timeout: 6000 });

  let waVisibleFacilities = await page.evaluate(() => {
    const btn = document.getElementById('whatsapp-float');
    if (!btn) return false;
    const rect = btn.getBoundingClientRect();
    const style = window.getComputedStyle(btn);
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  });
  console.log('WhatsApp Button visible on Facilities page:', waVisibleFacilities);
  if (!waVisibleFacilities) throw new Error('WhatsApp button disappeared after shifting to Facilities page!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'wa-shift-03-facilities.png') });

  // 4. Shift to Contact Page
  console.log('Shifting to Contact Us page...');
  const contactLink = await page.$('nav#navbar a[href="contact.html"]');
  await contactLink.click();

  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return window.location.href.includes('contact.html') && p && (p.classList.contains('hidden') || p.style.display === 'none');
  }, { timeout: 6000 });

  let waVisibleContact = await page.evaluate(() => {
    const btn = document.getElementById('whatsapp-float');
    if (!btn) return false;
    const rect = btn.getBoundingClientRect();
    const style = window.getComputedStyle(btn);
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  });
  console.log('WhatsApp Button visible on Contact Us page:', waVisibleContact);
  if (!waVisibleContact) throw new Error('WhatsApp button disappeared after shifting to Contact Us page!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'wa-shift-04-contact.png') });

  // 5. Click WhatsApp Button to open Popup on Contact page
  console.log('Clicking WhatsApp button on Contact page...');
  const waBtn = await page.$('#whatsapp-float');
  await waBtn.click();

  await page.waitForFunction(() => {
    const popup = document.getElementById('wa-enquiry-popup');
    return popup && popup.classList.contains('open');
  }, { timeout: 2000 });

  console.log('[SUCCESS] WhatsApp Enquiry Popup opened successfully after shifting pages!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'wa-shift-05-popup-opened.png') });

  // Close WhatsApp popup
  const closeBtn = await page.$('#wa-popup-close');
  if (closeBtn) await closeBtn.click();

  // 6. Test on Mobile Viewport
  console.log('Testing mobile viewport (375x812)...');
  await page.setViewport({ width: 375, height: 812 });
  await page.goto('http://localhost:3000/specialities.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return p && (p.classList.contains('hidden') || p.style.display === 'none');
  });

  let waVisibleMobile = await page.evaluate(() => {
    const btn = document.getElementById('whatsapp-float');
    if (!btn) return false;
    const rect = btn.getBoundingClientRect();
    const style = window.getComputedStyle(btn);
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  });
  console.log('WhatsApp Button visible on Mobile Specialities:', waVisibleMobile);
  if (!waVisibleMobile) throw new Error('WhatsApp button not visible on Mobile view!');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'wa-shift-06-mobile.png') });

  await browser.close();
  console.log('--- ALL WHATSAPP SHIFTING TESTS PASSED SUCCESSFULLY! ---');
})();
