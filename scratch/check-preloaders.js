const fs = require('fs');
const path = require('path');

const dir = 'D:/websites/gjswebsite';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(f => {
  const p = path.join(dir, f);
  const content = fs.readFileSync(p, 'utf8');
  const count = (content.match(/id=["']preloader["']/g) || []).length;
  const hasEmblem = content.includes('preloader-emblem-wrap');
  const hasLogoImg = content.includes('hospital-logo-emblem.png');
  console.log(`${f.padEnd(30)} preloader count: ${count} | hasEmblem: ${hasEmblem} | hasLogoImg: ${hasLogoImg}`);
});
