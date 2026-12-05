const fs = require('fs');
const path = require('path');
const dir = 'D:/websites/gjswebsite';

const targetPages = ['index.html', 'about.html', 'facilities.html', 'specialities.html', 'gallery.html', 'blog.html', 'blog-detail.html', 'contact.html', 'help.html'];

targetPages.forEach(p => {
  const content = fs.readFileSync(path.join(dir, p), 'utf8');
  const idx = content.indexOf('Dr. Abhilash Jain Bhansali');
  if (idx !== -1) {
    const start = content.lastIndexOf('<div class="pt-2">', idx);
    const end = content.indexOf('</div>', idx);
    console.log(`=== ${p} ===`);
    console.log(content.substring(start, end + 6));
  } else {
    console.log(`=== ${p}: NOT FOUND ===`);
  }
});
