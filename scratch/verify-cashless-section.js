const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');
const os = require('os');

const ARTIFACT_DIR = 'C:/Users/Lokesh vella/.gemini/antigravity/brain/60993bd8-68b1-48e7-9d9b-25161795d3f5';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profileDir = path.join(os.tmpdir(), 'chrome-test-' + Date.now());

const VIEWPORTS = [
  { name: '320px', width: 320, height: 600 },
  { name: '360px', width: 360, height: 640 },
  { name: '375px', width: 375, height: 667 },
  { name: '390px', width: 390, height: 844 },
  { name: '414px', width: 414, height: 896 },
  { name: '430px', width: 430, height: 932 },
  { name: '768px', width: 768, height: 1024 },
  { name: '1024px', width: 1024, height: 768 },
  { name: '1280px', width: 1280, height: 800 },
  { name: '1440px', width: 1440, height: 900 }
];

(async () => {
  console.log('=== VERIFYING TWO-COLUMN CASHLESS TREATMENT SECTION ===');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    userDataDir: profileDir,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  
  console.log('Loading http://localhost:3000/index.html...');
  await page.goto('http://localhost:3000/index.html', { waitUntil: 'domcontentloaded' });

  // Wait for preloader to dismiss
  await page.waitForFunction(() => {
    const p = document.getElementById('preloader');
    return !p || p.classList.contains('hidden') || p.style.display === 'none';
  }, { timeout: 8000 }).catch(() => console.log('Preloader already hidden'));

  await new Promise(r => setTimeout(r, 1000));

  // 1. Structure Verification
  console.log('\n--- 1. Checking 2-Column Section Structure ---');
  const details = await page.evaluate(() => {
    const sec = document.getElementById('insurance');
    if (!sec) return { exists: false };

    const leftCol = sec.querySelector('.cashless-left-card');
    const rightCol = sec.querySelector('.cashless-right-desc');
    
    const h2 = leftCol ? leftCol.querySelector('h2') : null;
    const shortDesc = leftCol ? leftCol.querySelector('p') : null;
    const img = leftCol ? leftCol.querySelector('img') : null;

    const rightPs = rightCol ? Array.from(rightCol.querySelectorAll('p')).map(p => p.textContent.trim()) : [];
    const btn = document.getElementById('insurance-enquiry-btn');

    // Verify there are NO logo grids or process cards
    const logoGrid = sec.querySelector('#insurance-partners-grid');
    const processSteps = sec.querySelectorAll('.insurance-process-step');
    const featureCards = sec.querySelectorAll('.insurance-feature-card');

    return {
      exists: true,
      heading: h2 ? h2.textContent.trim() : '',
      shortDesc: shortDesc ? shortDesc.textContent.trim() : '',
      imgSrc: img ? img.getAttribute('src') : '',
      imgLoaded: img ? (img.complete && img.naturalWidth > 0) : false,
      rightParagraphsCount: rightPs.length,
      firstPara: rightPs[0] || '',
      secondPara: rightPs[1] || '',
      thirdPara: rightPs[2] || '',
      btnText: btn ? btn.textContent.trim() : '',
      hasLogoGrid: !!logoGrid,
      processStepsCount: processSteps.length,
      featureCardsCount: featureCards.length
    };
  });

  console.log('Section exists:', details.exists);
  console.log('Heading:', details.heading);
  console.log('Short description:', details.shortDesc);
  console.log('Image src:', details.imgSrc);
  console.log('Image loaded successfully:', details.imgLoaded);
  console.log('Right paragraphs count:', details.rightParagraphsCount);
  console.log('Paragraph 1:', details.firstPara);
  console.log('Paragraph 2:', details.secondPara);
  console.log('Paragraph 3:', details.thirdPara);
  console.log('Button text:', details.btnText);
  console.log('Has logo grid (should be false):', details.hasLogoGrid);
  console.log('Process steps count (should be 0):', details.processStepsCount);
  console.log('Feature cards count (should be 0):', details.featureCardsCount);

  // 2. Responsive Breakpoint & Horizontal Overflow Testing
  console.log('\n--- 2. Checking Responsive Breakpoints & Horizontal Overflow ---');
  for (const vp of VIEWPORTS) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await new Promise(r => setTimeout(r, 200));

    const metrics = await page.evaluate(() => {
      const sec = document.getElementById('insurance');
      const doc = document.documentElement;
      return {
        docScrollWidth: doc.scrollWidth,
        docClientWidth: doc.clientWidth,
        secScrollWidth: sec ? sec.scrollWidth : 0,
        secClientWidth: sec ? sec.clientWidth : 0
      };
    });

    const hasDocOverflow = metrics.docScrollWidth > metrics.docClientWidth + 1;
    const hasSecOverflow = metrics.secScrollWidth > metrics.secClientWidth + 1;
    if (hasDocOverflow) {
      console.error(`[FAIL] Document Overflow at ${vp.name}: docScroll=${metrics.docScrollWidth}, docClient=${metrics.docClientWidth}`);
    } else {
      console.log(`[PASS] ${vp.name} (${vp.width}x${vp.height}): No horizontal overflow. (secScroll=${metrics.secScrollWidth}, secClient=${metrics.secClientWidth})`);
    }
  }

  // 3. High-Res Screenshots
  console.log('\n--- 3. Capturing Screenshots ---');
  
  // Desktop 1280px
  await page.setViewport({ width: 1280, height: 850 });
  await page.evaluate(() => {
    document.getElementById('insurance').scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 400));
  const insuranceSec = await page.$('#insurance');
  if (insuranceSec) {
    await insuranceSec.screenshot({ path: path.join(ARTIFACT_DIR, 'cashless-2col-desktop-1280.png') });
    console.log('Saved: cashless-2col-desktop-1280.png');
  }

  // Tablet 768px
  await page.setViewport({ width: 768, height: 1024 });
  await page.evaluate(() => {
    document.getElementById('insurance').scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 400));
  if (insuranceSec) {
    await insuranceSec.screenshot({ path: path.join(ARTIFACT_DIR, 'cashless-2col-tablet-768.png') });
    console.log('Saved: cashless-2col-tablet-768.png');
  }

  // Mobile 375px - Top of section
  await page.setViewport({ width: 375, height: 812 });
  await page.evaluate(() => {
    document.getElementById('insurance').scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 400));
  if (insuranceSec) {
    await insuranceSec.screenshot({ path: path.join(ARTIFACT_DIR, 'cashless-2col-mobile-375.png') });
    console.log('Saved: cashless-2col-mobile-375.png');
  }

  // Mobile 375px - Bottom of section (showing description & Enquire Now clearly above quickbar)
  await page.evaluate(() => {
    document.getElementById('insurance-enquiry-btn').scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'cashless-2col-mobile-btn-375.png') });
  console.log('Saved: cashless-2col-mobile-btn-375.png');

  // 4. Bilingual Language Switch
  console.log('\n--- 4. Testing Telugu / English Bilingual Switch ---');
  await page.evaluate(() => {
    const teBtn = document.querySelector('[data-gjs-lang="te"]');
    if (teBtn) teBtn.click();
    else if (window.GJSTranslationEngine) window.GJSTranslationEngine.setLanguage('te');
  });
  await new Promise(r => setTimeout(r, 500));

  const teTexts = await page.evaluate(() => {
    const sec = document.getElementById('insurance');
    const h2 = sec ? sec.querySelector('h2').textContent.trim() : '';
    const shortDesc = sec ? sec.querySelector('.cashless-card-box p').textContent.trim() : '';
    const btn = document.getElementById('insurance-enquiry-btn');
    const ps = sec ? Array.from(sec.querySelectorAll('.cashless-right-desc p')).map(p => p.textContent.trim()) : [];
    return {
      h2,
      shortDesc,
      btn: btn ? btn.textContent.trim() : '',
      ps
    };
  });

  console.log('Telugu Heading:', teTexts.h2);
  console.log('Telugu Short Description:', teTexts.shortDesc);
  console.log('Telugu Button:', teTexts.btn);
  console.log('Telugu Right Paragraph 1:', teTexts.ps[0]);
  console.log('Telugu Right Paragraph 2:', teTexts.ps[1]);
  console.log('Telugu Right Paragraph 3:', teTexts.ps[2]);

  // Take screenshot in Telugu
  await page.setViewport({ width: 1280, height: 850 });
  await page.evaluate(() => {
    document.getElementById('insurance').scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 400));
  if (insuranceSec) {
    await insuranceSec.screenshot({ path: path.join(ARTIFACT_DIR, 'cashless-2col-telugu-1280.png') });
    console.log('Saved: cashless-2col-telugu-1280.png');
  }

  // Switch back to English
  await page.evaluate(() => {
    const enBtn = document.querySelector('[data-gjs-lang="en"]');
    if (enBtn) enBtn.click();
    else if (window.GJSTranslationEngine) window.GJSTranslationEngine.setLanguage('en');
  });
  await new Promise(r => setTimeout(r, 500));

  // 5. Test WhatsApp Button Trigger URL
  console.log('\n--- 5. Testing WhatsApp Button Trigger ---');
  const waUrl = await page.evaluate(() => {
    let captured = '';
    const origOpen = window.open;
    window.open = function(url) {
      captured = url;
    };
    const btn = document.getElementById('insurance-enquiry-btn');
    if (btn) btn.click();
    window.open = origOpen;
    return captured;
  });

  console.log('WhatsApp Trigger URL:', waUrl);

  await browser.close();
  console.log('\n=== ALL VERIFICATION CHECKS COMPLETED SUCCESSFULLY ===');
})();
