const fs = require('fs');
const path = require('path');

const ROOT = __dirname;

const pages = [
  { file: 'index.html', key: 'home' },
  { file: 'about.html', key: 'about' },
  { file: 'facilities.html', key: 'facilities' },
  { file: 'specialities.html', key: 'specialities' },
  { file: 'gallery.html', key: 'gallery' },
  { file: 'help.html', key: 'help' },
  { file: 'contact.html', key: 'contact' },
  { file: 'privacy.html', key: 'privacy' },
  { file: 'terms.html', key: 'terms' },
  { file: '404.html', key: '404' }
];

function getTopBarHtml() {
  return `  <!-- ===================== TOPBAR ===================== -->
  <div class="topbar py-1.5 text-white text-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="topbar-inner flex items-center justify-between gap-2">
        <div class="topbar-contact flex items-center gap-3 sm:gap-6">
          <span class="inline-flex items-center gap-1.5 sm:gap-2">
            <span class="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-red-500 rounded-full animate-ping"></span>
            <strong class="text-red-400 font-semibold text-[11px] sm:text-xs">24/7 Emergency:</strong>
            <a href="tel:7981225781" class="font-bold hover:text-red-300 transition-colors text-[11px] sm:text-sm">7981225781</a>
          </span>
          <span class="topbar-email hidden sm:inline-flex items-center gap-2 text-slate-300">
            <i data-lucide="mail" class="w-3.5 h-3.5 text-blue-400"></i>
            <a href="mailto:gjshospitalvizag@gmail.com" class="hover:text-white transition-colors">gjshospitalvizag@gmail.com</a>
          </span>
        </div>
        <div class="topbar-address hidden lg:flex items-center gap-4 text-slate-300 text-xs">
          <span class="inline-flex items-center gap-1.5">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-blue-400"></i>
            MIG-223, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam - 530041
          </span>
        </div>
      </div>
    </div>
  </div>`;
}

function getNavBarHtml(activeKey) {
  const isActive = (k) => k === activeKey ? 'active font-semibold text-blue-700' : 'font-medium text-slate-700';
  const isMobileActive = (k) => k === activeKey ? 'font-semibold text-blue-700 bg-blue-50' : 'font-medium text-slate-700 hover:bg-slate-50';

  return `  <!-- ===================== NAVBAR ===================== -->
  <nav id="navbar" class="sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-20">
        <!-- Brand Logo -->
        <a href="index.html" class="navbar-brand flex items-center gap-2.5 sm:gap-3 group text-decoration-none min-w-0 flex-1 sm:flex-initial pr-2" aria-label="GJS Multi Specialty Hospital Home">
          <div class="w-9 h-9 sm:w-11 sm:h-11 bg-blue-700 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-700/20 group-hover:bg-blue-800 transition-colors flex-shrink-0">
            <i data-lucide="activity" class="w-5 h-5 sm:w-6 sm:h-6"></i>
          </div>
          <div class="navbar-brand-text min-w-0">
            <div class="navbar-brand-title font-heading font-extrabold text-slate-900 text-sm sm:text-lg lg:text-xl leading-tight truncate">GJS Multi Specialty Hospital</div>
            <div class="navbar-brand-subtitle text-[10px] sm:text-xs text-blue-700 font-medium tracking-wide truncate">Madhurawada, Visakhapatnam</div>
          </div>
        </a>

        <!-- Desktop Navigation -->
        <div class="desktop-nav hidden lg:flex items-center gap-7">
          <a href="index.html" class="nav-link text-sm ${isActive('home')}">Home</a>
          <a href="about.html" class="nav-link text-sm ${isActive('about')}">About</a>
          <a href="facilities.html" class="nav-link text-sm ${isActive('facilities')}">Facilities</a>
          <a href="specialities.html" class="nav-link text-sm ${isActive('specialities')}">Specialities</a>
          <a href="gallery.html" class="nav-link text-sm ${isActive('gallery')}">Gallery</a>
          <a href="help.html" class="nav-link text-sm ${isActive('help')}">Help</a>
          <a href="contact.html" class="nav-link text-sm ${isActive('contact')}">Contact Us</a>
        </div>

        <!-- Right Header Action -->
        <div class="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <a href="tel:7981225781" class="nav-cta-desktop hidden lg:inline-flex btn-primary text-sm py-2 px-4 sm:py-2.5 sm:px-5">
            <i data-lucide="phone-call" class="w-4 h-4"></i>
            <span>Call Hospital</span>
          </a>

          <!-- Mobile Hamburger Toggle -->
          <button id="mobile-menu-btn" class="mobile-menu-toggle lg:hidden" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-menu">
            <span id="menu-open-icon" class="inline-flex items-center justify-center">
              <i data-lucide="menu" class="w-6 h-6"></i>
            </span>
            <span id="menu-close-icon" class="hidden inline-flex items-center justify-center">
              <i data-lucide="x" class="w-6 h-6"></i>
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Dropdown Menu -->
    <div id="mobile-menu" class="hidden lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-1.5 shadow-2xl transition-all" role="dialog" aria-modal="true" aria-label="Mobile Navigation Menu">
      <a href="index.html" class="block px-3.5 py-2.5 rounded-lg text-sm ${isMobileActive('home')}">Home</a>
      <a href="about.html" class="block px-3.5 py-2.5 rounded-lg text-sm ${isMobileActive('about')}">About Hospital</a>
      <a href="facilities.html" class="block px-3.5 py-2.5 rounded-lg text-sm ${isMobileActive('facilities')}">15 Facilities</a>
      <a href="specialities.html" class="block px-3.5 py-2.5 rounded-lg text-sm ${isMobileActive('specialities')}">15 Specialities</a>
      <a href="gallery.html" class="block px-3.5 py-2.5 rounded-lg text-sm ${isMobileActive('gallery')}">Photo Gallery</a>
      <a href="help.html" class="block px-3.5 py-2.5 rounded-lg text-sm ${isMobileActive('help')}">Patient Help & FAQs</a>
      <a href="contact.html" class="block px-3.5 py-2.5 rounded-lg text-sm ${isMobileActive('contact')}">Contact & Directions</a>

      <!-- Prominent Call Now & Book Appointment Actions -->
      <div class="pt-3 border-t border-slate-100 flex flex-col gap-2">
        <a href="tel:7981225781" class="flex items-center justify-center gap-2 w-full btn-emergency py-3 text-sm font-semibold rounded-lg shadow-sm" aria-label="Call 24/7 Emergency 7981225781">
          <i data-lucide="phone-call" class="w-4 h-4"></i>
          <span>24/7 Emergency: 7981225781</span>
        </a>
        <a href="contact.html#enquiry" class="flex items-center justify-center gap-2 w-full btn-primary py-3 text-sm font-semibold rounded-lg shadow-sm" aria-label="Book Appointment or Consultation Enquiry">
          <i data-lucide="calendar" class="w-4 h-4"></i>
          <span>Book Appointment / Enquiry</span>
        </a>
      </div>
    </div>
  </nav>`;
}

const mobileQuickBarHtml = `  <!-- ===================== MOBILE FLOATING QUICK BAR ===================== -->
  <div class="mobile-quickbar" role="toolbar" aria-label="Quick Actions">
    <a href="tel:7981225781" class="mobile-quickbar-btn call-emergency" aria-label="Call Emergency 24/7">
      <i data-lucide="phone-call" class="w-4 h-4"></i>
      <span>24/7 Emergency: 7981225781</span>
    </a>
    <a href="contact.html#enquiry" class="mobile-quickbar-btn book-appointment" aria-label="Book Appointment">
      <i data-lucide="calendar" class="w-4 h-4"></i>
      <span class="text-xs">Book</span>
    </a>
    <a href="https://www.google.com/maps/search/?api=1&query=GJS+Multi+Specialty+Hospital+MIG-223+Mithilapuri+VUDA+Colony+Madhurawada+Visakhapatnam+530041" target="_blank" rel="noopener noreferrer" class="mobile-quickbar-btn directions" aria-label="Directions on Map">
      <i data-lucide="map-pin" class="w-4 h-4 text-blue-700"></i>
      <span class="text-xs">Map</span>
    </a>
  </div>`;

// Update each page
pages.forEach(p => {
  const filePath = path.join(ROOT, p.file);
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Replace or Insert Topbar
  const topbarRegex = /<!-- ===================== TOPBAR ===================== -->[\s\S]*?<!-- ===================== NAVBAR ===================== -->/;
  if (topbarRegex.test(content)) {
    content = content.replace(topbarRegex, `${getTopBarHtml()}\n\n  <!-- ===================== NAVBAR ===================== -->`);
  } else if (!content.includes('class="topbar')) {
    // If no topbar exists (like in privacy, terms, 404), insert before navbar
    content = content.replace(
      /<!-- ===================== NAVBAR ===================== -->|<nav id="navbar"[\s\S]*?<\/nav>/,
      `${getTopBarHtml()}\n\n  ${getNavBarHtml(p.key)}`
    );
  }

  // 2. Replace Navbar if already has topbar
  const navbarRegex = /<!-- ===================== NAVBAR ===================== -->[\s\S]*?<\/nav>/;
  if (navbarRegex.test(content)) {
    content = content.replace(navbarRegex, getNavBarHtml(p.key));
  }

  // 3. Compact Inner Page Header
  content = content.replace(
    /class="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-\d+ sm:py-\d+"/g,
    'class="inner-hero bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-8 sm:py-16"'
  );
  content = content.replace(
    /class="inner-hero bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-\d+ sm:py-\d+"/g,
    'class="inner-hero bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-8 sm:py-16"'
  );

  // 4. Ensure script.js is included before </body>
  if (!content.includes('src="assets/script.js"')) {
    content = content.replace('</body>', '  <script src="assets/script.js"></script>\n</body>');
  }

  // 5. Ensure mobile quickbar is present before </body>
  if (!content.includes('class="mobile-quickbar"')) {
    content = content.replace('</body>', `${mobileQuickBarHtml}\n\n</body>`);
  } else {
    // Replace old quickbar with updated 3-button quickbar
    content = content.replace(
      /<!-- ===================== MOBILE FLOATING QUICK BAR ===================== -->[\s\S]*?<\/div>\s*<\/div>/,
      mobileQuickBarHtml
    );
    content = content.replace(
      /<!-- ===================== MOBILE FLOATING QUICK BAR ===================== -->[\s\S]*?<\/div>/,
      mobileQuickBarHtml
    );
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`[OK] Updated header/navbar/quickbar for ${p.file}`);
});

console.log('\nAll 10 pages successfully updated with complete mobile responsiveness architecture!');
