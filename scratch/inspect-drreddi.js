const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:/Users/Lokesh vella/.gemini/antigravity/brain/60993bd8-68b1-48e7-9d9b-25161795d3f5';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  console.log('--- INSPECTING DR REDDI SANKARA RAO WEBSITE ---');
  const profileDir = path.join(ARTIFACT_DIR, 'scratch', 'chrome-drreddi');
  if (!fs.existsSync(profileDir)) fs.mkdirSync(profileDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    userDataDir: profileDir,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // Capture requests to see assets and fonts
  const assets = [];
  page.on('response', resp => {
    assets.push({ url: resp.url(), status: resp.status() });
  });

  console.log('Navigating to https://www.drreddisankararao.com/ ...');
  try {
    await page.goto('https://www.drreddisankararao.com/', { waitUntil: 'networkidle2', timeout: 30000 });
  } catch (e) {
    console.log('Navigation timeout or error, continuing:', e.message);
  }

  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'drreddi-home-desktop.png') });
  console.log('Saved drreddi-home-desktop.png');

  // Check animations, CSS styles, keyframes, libraries
  const pageDetails = await page.evaluate(() => {
    // Collect all stylesheets and rules
    const keyframes = [];
    const transitionClasses = [];
    const animationClasses = [];

    for (let sheet of document.styleSheets) {
      try {
        for (let rule of sheet.cssRules) {
          if (rule.type === CSSRule.KEYFRAMES_RULE) {
            keyframes.push(rule.cssText);
          } else if (rule.cssText && (rule.cssText.includes('animation') || rule.cssText.includes('transition'))) {
            if (rule.selectorText) {
              if (rule.cssText.includes('animation')) animationClasses.push(rule.cssText);
              if (rule.cssText.includes('transition')) transitionClasses.push(rule.cssText);
            }
          }
        }
      } catch (e) {}
    }

    // Check window libraries (Framer Motion, GSAP, AOS, Lucide, Tailwind, Lenis, etc.)
    const libs = {
      hasGSAP: typeof window.gsap !== 'undefined',
      hasAOS: typeof window.AOS !== 'undefined',
      hasLenis: typeof window.Lenis !== 'undefined',
      hasFramerMotion: !!document.querySelector('[style*="transform"]'),
      bodyClass: document.body.className,
      rootHTML: document.getElementById('root') ? document.getElementById('root').innerHTML.slice(0, 2000) : ''
    };

    // Check navigation links
    const navLinks = Array.from(document.querySelectorAll('a, button')).map(el => ({
      tag: el.tagName,
      text: el.innerText.trim(),
      href: el.getAttribute('href'),
      class: el.className
    })).filter(x => x.text.length > 0 && x.text.length < 50);

    return {
      title: document.title,
      libs,
      keyframesCount: keyframes.length,
      keyframes: keyframes.slice(0, 30),
      animationClassesCount: animationClasses.length,
      animationClasses: animationClasses.slice(0, 30),
      navLinks: navLinks.slice(0, 25)
    };
  });

  fs.writeFileSync('D:/websites/gjswebsite/scratch/drreddi-analysis.json', JSON.stringify(pageDetails, null, 2));
  console.log('Saved drreddi-analysis.json');

  // Test clicking a nav link to see page transition animation!
  console.log('Checking page navigation / transitions...');
  const links = await page.$$('a[href]');
  for (let l of links) {
    const href = await page.evaluate(el => el.getAttribute('href'), l);
    const text = await page.evaluate(el => el.innerText, l);
    if (href && (href.startsWith('/') || !href.includes('://')) && href !== '/' && href !== '#') {
      console.log(`Found internal link: "${text}" -> ${href}. Clicking to observe page transition...`);
      await l.click();
      await new Promise(r => setTimeout(r, 400));
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'drreddi-transition-mid.png') });
      await new Promise(r => setTimeout(r, 1500));
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'drreddi-transition-landed.png') });
      console.log('Screenshots taken during and after transition!');
      break;
    }
  }

  await browser.close();
  console.log('--- INSPECTION COMPLETE ---');
})();
