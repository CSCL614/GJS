const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const htmlFiles = [
  'index.html',
  'about.html',
  'facilities.html',
  'specialities.html',
  'gallery.html',
  'help.html',
  'contact.html',
  'privacy.html',
  'terms.html',
  '404.html'
];

console.log('=== GJS MULTI SPECIALTY HOSPITAL MOBILE AUDIT ===\n');

htmlFiles.forEach(file => {
  const filePath = path.join(ROOT, file);
  if (!fs.existsSync(filePath)) {
    console.log(`[MISSING] ${file}`);
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');

  // Check viewport meta
  const hasViewport = content.includes('name="viewport"');
  // Check title
  const titleMatch = content.match(/<title>([^<]*)<\/title>/);
  // Check stylesheets
  const hasOutputCss = content.includes('assets/output.css');
  const hasStyleCss = content.includes('assets/style.css');
  // Check mobile quickbar
  const hasQuickbar = content.includes('mobile-quickbar');
  // Check mobile menu
  const hasMobileMenu = content.includes('id="mobile-menu"');
  const hasMobileMenuBtn = content.includes('id="mobile-menu-btn"');
  // Check lazy loading on images
  const totalImgs = (content.match(/<img\s/g) || []).length;
  const lazyImgs = (content.match(/loading=["']lazy["']/g) || []).length;
  // Check fixed widths that could overflow on mobile
  const fixedWidthMatches = content.match(/w-\[\d+px\]/g) || [];
  // Check tables
  const hasTables = content.includes('<table');

  console.log(`File: ${file}`);
  console.log(`  - Title: ${titleMatch ? titleMatch[1].trim() : 'NONE'}`);
  console.log(`  - Viewport Meta: ${hasViewport}`);
  console.log(`  - Stylesheets: output.css: ${hasOutputCss}, style.css: ${hasStyleCss}`);
  console.log(`  - Mobile Menu Button: ${hasMobileMenuBtn}, Mobile Menu: ${hasMobileMenu}`);
  console.log(`  - Mobile Quickbar: ${hasQuickbar}`);
  console.log(`  - Images: Total=${totalImgs}, Lazy=${lazyImgs}`);
  console.log(`  - Tables: ${hasTables}`);
  if (fixedWidthMatches.length > 0) {
    console.log(`  - Fixed Width Classes: ${fixedWidthMatches.join(', ')}`);
  }
  console.log('');
});
