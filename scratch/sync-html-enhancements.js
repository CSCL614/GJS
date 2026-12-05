const fs = require('fs');
const path = require('path');

const dir = 'D:/websites/gjswebsite';
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const standardPreloader = `  <!-- ===================== PRELOADER ===================== -->
  <div id="preloader" aria-label="Loading GJS Multi Specialty Hospital">
    <div class="preloader-card flex flex-col items-center gap-4 text-center px-6">
      <div class="preloader-emblem-wrap">
        <div class="preloader-aura" aria-hidden="true"></div>
        <div class="preloader-ring preloader-ring-1" aria-hidden="true"></div>
        <div class="preloader-ring preloader-ring-2" aria-hidden="true"></div>
        <span class="preloader-orbit-outer animate-emblem-rotate-cw" aria-hidden="true"></span>
        <span class="preloader-orbit-inner animate-emblem-rotate-ccw" aria-hidden="true"></span>
        <div class="preloader-emblem-core">
          <img src="assets/images/hospital-logo-emblem.png" alt="GJS Hospital Logo" class="preloader-logo-img" width="38" height="38" />
        </div>
      </div>

      <svg class="ecg-line" viewBox="0 0 260 60" aria-hidden="true">
        <path class="ecg-glow-path"
          d="M0,30 L40,30 L50,30 L55,10 L60,50 L65,5 L72,55 L78,30 L120,30 L130,30 L135,10 L140,50 L145,5 L152,55 L158,30 L200,30 L210,30 L215,10 L220,50 L225,5 L232,55 L238,30 L260,30" />
        <path class="ecg-path"
          d="M0,30 L40,30 L50,30 L55,10 L60,50 L65,5 L72,55 L78,30 L120,30 L130,30 L135,10 L140,50 L145,5 L152,55 L158,30 L200,30 L210,30 L215,10 L220,50 L225,5 L232,55 L238,30 L260,30" />
      </svg>

      <div class="text-white font-heading text-xl sm:text-2xl font-extrabold tracking-wide">GJS Multi Specialty Hospital</div>
      <div class="text-sky-300 text-xs font-semibold tracking-widest uppercase">Madhurawada, Visakhapatnam</div>

      <div class="preloader-progress-track" aria-hidden="true">
        <div class="preloader-progress-bar"></div>
      </div>
      <div class="preloader-status-text">Initializing Clinical Portal&hellip;</div>
    </div>
  </div>`;

let updatedCount = 0;

htmlFiles.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Replace preloader block
  const preloaderRegex = /<!--\s*={5,}\s*PRELOADER\s*={5,}\s*-->[\s\S]*?<div id=["']preloader["'][\s\S]*?<\/div>\s*<\/div>/i;
  if (preloaderRegex.test(content)) {
    content = content.replace(preloaderRegex, standardPreloader);
  } else {
    const rawPreloaderRegex = /<div id=["']preloader["'][\s\S]*?<\/div>\s*<\/div>/i;
    if (rawPreloaderRegex.test(content)) {
      content = content.replace(rawPreloaderRegex, standardPreloader);
    }
  }

  // Ensure navbar Call Hospital button has shimmer
  content = content.replace(
    /(<a[^>]*href=["'](?:tel:7981225781|contact\.html)["'][^>]*class=["'][^"']*btn-primary)([^"']*)(["'])/g,
    (match, p1, p2, p3) => {
      if (!p2.includes('animate-emblem-shimmer')) {
        return `${p1} animate-emblem-shimmer${p2}${p3}`;
      }
      return match;
    }
  );

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    updatedCount++;
    console.log(`Updated ${file}`);
  }
});

console.log(`Finished updating ${updatedCount} HTML files.`);
