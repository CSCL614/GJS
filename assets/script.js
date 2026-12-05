/* ==========================================================================
   GJS MULTI SPECIALTY HOSPITAL - JAVASCRIPT
   Responsive interactions, gallery lightbox, FAQ accordions & enquiry handling
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ---- 1. PREMIUM LOADING STAGE & PAGE TRANSITIONS ----
  initLoadingAndPageTransitions();

  // ---- 2. FLOATING WHATSAPP BUTTON ----
  initFloatingWhatsApp();

  // ---- 3. SMART PATIENT FEEDBACK SYSTEM ----
  initPatientFeedbackSystem();

  // ---- 4. PAGE INTERACTIVE COMPONENTS (NAVBAR, ICONS, CAROUSELS, FORMS, ETC.) ----
  initPageInteractiveComponents();
});

// ---- STICKY NAVBAR SCROLL & MOBILE 5-SECOND IDLE AUTO-HIDE ----
function initNavbarControls() {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOpen = document.getElementById('menu-open') || document.getElementById('menu-open-icon');
  const menuClose = document.getElementById('menu-close') || document.getElementById('menu-close-icon');

  if (!navbar) return;

  const isMobileMenuOpen = () => {
    return (
      (mobileMenuBtn && mobileMenuBtn.getAttribute('aria-expanded') === 'true') ||
      (mobileMenu && !mobileMenu.classList.contains('hidden'))
    );
  };

  const scheduleNavbarAutoHide = () => {
    if (!navbar) return;
    if (window.__navbarIdleTimer) {
      clearTimeout(window.__navbarIdleTimer);
      window.__navbarIdleTimer = null;
    }

    if (window.innerWidth < 1024 && window.scrollY > 40 && !isMobileMenuOpen() && !document.querySelector('.doc-filter-bar-wrap')) {
      window.__navbarIdleTimer = setTimeout(() => {
        if (window.innerWidth < 1024 && window.scrollY > 40 && !isMobileMenuOpen() && !document.querySelector('.doc-filter-bar-wrap')) {
          navbar.classList.add('navbar-idle-hidden');
        }
      }, 5000);
    }
  };

  const showNavbarOnActivity = () => {
    const curNavbar = document.getElementById('navbar');
    if (!curNavbar) return;
    curNavbar.classList.remove('navbar-idle-hidden');
    if (window.scrollY > 40) {
      curNavbar.classList.add('scrolled');
    } else {
      curNavbar.classList.remove('scrolled');
    }
    scheduleNavbarAutoHide();
  };

  if (!window.__navbarGlobalEventsBound) {
    window.__navbarGlobalEventsBound = true;
    window.addEventListener('scroll', showNavbarOnActivity, { passive: true });
    window.addEventListener('touchmove', showNavbarOnActivity, { passive: true });
    window.addEventListener('resize', () => {
      const curNavbar = document.getElementById('navbar');
      if (window.innerWidth >= 1024) {
        if (curNavbar) curNavbar.classList.remove('navbar-idle-hidden');
        if (window.__navbarIdleTimer) clearTimeout(window.__navbarIdleTimer);
      } else {
        scheduleNavbarAutoHide();
      }
    }, { passive: true });
  }

  navbar.addEventListener('touchstart', () => {
    navbar.classList.remove('navbar-idle-hidden');
    if (window.__navbarIdleTimer) clearTimeout(window.__navbarIdleTimer);
  }, { passive: true });

  navbar.addEventListener('touchend', () => {
    scheduleNavbarAutoHide();
  }, { passive: true });

  showNavbarOnActivity();

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.onclick = (e) => {
      e.stopPropagation();
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      const nextExpanded = !isExpanded;
      mobileMenu.classList.toggle('hidden', !nextExpanded);
      mobileMenuBtn.setAttribute('aria-expanded', String(nextExpanded));
      if (menuOpen && menuClose) {
        menuOpen.classList.toggle('hidden', nextExpanded);
        menuClose.classList.toggle('hidden', !nextExpanded);
      }
      if (nextExpanded) {
        navbar.classList.remove('navbar-idle-hidden');
        if (window.__navbarIdleTimer) clearTimeout(window.__navbarIdleTimer);
      } else {
        scheduleNavbarAutoHide();
      }
    };

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.onclick = () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        if (menuOpen && menuClose) {
          menuOpen.classList.remove('hidden');
          menuClose.classList.add('hidden');
        }
        scheduleNavbarAutoHide();
      };
    });

    if (!window.__mobileMenuDocEventsBound) {
      window.__mobileMenuDocEventsBound = true;
      document.addEventListener('click', (e) => {
        const curMenu = document.getElementById('mobile-menu');
        const curBtn = document.getElementById('mobile-menu-btn');
        if (curMenu && curBtn && !curMenu.contains(e.target) && !curBtn.contains(e.target)) {
          if (curBtn.getAttribute('aria-expanded') === 'true') {
            curMenu.classList.add('hidden');
            curBtn.setAttribute('aria-expanded', 'false');
            const mo = document.getElementById('menu-open') || document.getElementById('menu-open-icon');
            const mc = document.getElementById('menu-close') || document.getElementById('menu-close-icon');
            if (mo && mc) {
              mo.classList.remove('hidden');
              mc.classList.add('hidden');
            }
          }
        }
      });

      document.addEventListener('keydown', (e) => {
        const curMenu = document.getElementById('mobile-menu');
        const curBtn = document.getElementById('mobile-menu-btn');
        if (e.key === 'Escape' && curBtn && curBtn.getAttribute('aria-expanded') === 'true') {
          if (curMenu) curMenu.classList.add('hidden');
          curBtn.setAttribute('aria-expanded', 'false');
          curBtn.focus();
          const mo = document.getElementById('menu-open') || document.getElementById('menu-open-icon');
          const mc = document.getElementById('menu-close') || document.getElementById('menu-close-icon');
          if (mo && mc) {
            mo.classList.remove('hidden');
            mc.classList.add('hidden');
          }
        }
      });
    }
  }
}

// ---- FAQ ACCORDION ----
function initFaqAccordions() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(btn => {
    btn.onclick = () => {
      const answer = btn.nextElementSibling;
      const isOpen = answer && answer.classList.contains('open');

      document.querySelectorAll('.faq-answer.open').forEach(a => a.classList.remove('open'));
      document.querySelectorAll('.faq-question.active').forEach(q => {
        q.classList.remove('active');
        q.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen && answer) {
        answer.classList.add('open');
        btn.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    };
  });
}

// ---- COUNTER DISPLAY WITH SMOOTH SUMMING UP ANIMATION ON SCROLL (BIDIRECTIONAL) ----
function initCounters() {
  const counterElements = document.querySelectorAll('[data-count]');
  if (!counterElements.length) return;

  if (window.__gjsCounterObserver) {
    window.__gjsCounterObserver.disconnect();
  }

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    counterElements.forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      if (!isNaN(target)) el.textContent = `${prefix}${target}${suffix}`;
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    entries.forEach(entry => {
      const el = entry.target;
      if (entry.isIntersecting) {
        if (!el._counterActive) {
          el._counterActive = true;
          animateCounter(el);
        }
      } else {
        const rect = entry.boundingClientRect;
        if (rect.bottom <= 16 || rect.top >= vh - 16) {
          el._counterActive = false;
        }
      }
    });
  }, { threshold: [0, 0.12] });

  window.__gjsCounterObserver = observer;
  counterElements.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  if (isNaN(target)) return;

  if (el._counterRafId) {
    cancelAnimationFrame(el._counterRafId);
  }

  const duration = 1250; // Smooth deceleration curve
  const startTime = performance.now();

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.max(1, Math.floor(ease * target));
    el.textContent = `${prefix}${current}${suffix}`;

    if (progress < 1) {
      el._counterRafId = requestAnimationFrame(step);
    } else {
      el.textContent = `${prefix}${target}${suffix}`;
      el._counterRafId = null;
    }
  }

  el._counterRafId = requestAnimationFrame(step);
}

// ---- ALL CAROUSELS ----
window.__activeCarousels = window.__activeCarousels || [];
function clearActiveCarousels() {
  if (window.__activeCarousels && window.__activeCarousels.length) {
    window.__activeCarousels.forEach(c => {
      if (c && typeof c.destroy === 'function') c.destroy();
      else if (c && typeof c.stopAutoShift === 'function') c.stopAutoShift();
    });
  }
  window.__activeCarousels = [];
}

function initAllCarousels() {
  clearActiveCarousels();

  initCircularCarousel({
    wrapperId: 'facilities-carousel-wrapper',
    trackId: 'facilities-track',
    prevBtnId: 'facilities-prev',
    nextBtnId: 'facilities-next',
    interval: 3000
  });

  initCircularCarousel({
    wrapperId: 'specialities-carousel-wrapper',
    trackId: 'specialities-track',
    prevBtnId: 'specialities-prev',
    nextBtnId: 'specialities-next',
    interval: 3000
  });
}

// ---- PAGE INTERACTIVE COMPONENTS ----
function initPageInteractiveComponents() {
  // 1. Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Unified Bidirectional Scroll Animation Compatibility Hook
  if (document.body) {
    document.body.setAttribute('data-aos-easing', 'ease-out-cubic');
    document.body.setAttribute('data-aos-duration', '700');
    document.body.setAttribute('data-aos-delay', '0');
  }
  window.AOS = {
    init: () => initScrollAnimations(),
    refresh: () => initScrollAnimations(),
    refreshHard: () => initScrollAnimations()
  };
  if (!window.__gjsLangRevealBound) {
    window.__gjsLangRevealBound = true;
    window.addEventListener('gjs:languageChange', () => {
      setTimeout(() => initScrollAnimations(), 60);
    });
  }

  // 3. Navbar
  initNavbarControls();

  // 4. Scroll to top button (hidden per request)
  const scrollBtn = document.getElementById('scroll-top');
  if (scrollBtn) scrollBtn.style.display = 'none';

  // 5. FAQ Accordions
  initFaqAccordions();

  // 6. Data counters
  initCounters();

  // 7. Circular carousels
  initAllCarousels();

  // 8. Gallery and lightbox
  initGalleryAndLightbox();

  // 9. Specialities filter & Doctors directory filter
  initSpecialityFilter();
  initDoctorsCardsPage();

  // 10. Forms
  initEnquiryForms();

  // 11. Connect feedback form if on contact page
  if (typeof initPatientFeedbackSystem === 'function') {
    initPatientFeedbackSystem();
  }

  // 12. Floating WhatsApp widget
  if (typeof initFloatingWhatsApp === 'function') {
    initFloatingWhatsApp();
  }

  // 13. Cash Free Treatment & Insurance Desk
  initInsuranceSection();

  // 14. Micro-interactions and ripple
  initActionAnimations();

  // 14. Bind internal link handlers for seamless transitions
  attachInternalLinkHandlers();

  // 15. Premium lag-free scroll animations and progress indicator
  initScrollAnimations();

  // 16. Bilingual Translation Engine Mount & Sync
  if (window.GJSTranslationEngine) {
    window.GJSTranslationEngine.mountLanguageSwitchers();
    window.GJSTranslationEngine.applyCurrentLanguage();
  }
}

// ---- DEDICATED DOCTORS PAGE (ONE-BY-ONE EXECUTIVE CARDS FILTER & SEARCH) ----
function initDoctorsCardsPage() {
  const searchInput = document.getElementById('doctor-directory-search');
  const clearBtn = document.getElementById('doctor-search-clear');
  const filterBar = document.querySelector('.doc-filter-bar-wrap');
  const filterPills = document.querySelectorAll('#division-filter-pills .doc-filter-pill');
  const doctorCards = document.querySelectorAll('.doctor-single-row-card');
  const noResultsBox = document.getElementById('doctors-no-results');
  const resetBtn = document.getElementById('reset-doctor-filters-btn');

  if (!searchInput || !doctorCards.length) return;

  // Keep sticky category bar 100% flush under #navbar (0px gap across mobile, tablet, and desktop)
  const syncFilterBarOffset = () => {
    const navbar = document.getElementById('navbar');
    if (navbar && filterBar) {
      navbar.classList.remove('navbar-idle-hidden');
      filterBar.style.top = Math.max(0, navbar.offsetHeight - 1) + 'px';
    }
  };
  syncFilterBarOffset();
  if (!window.__gjsFilterBarResizeBound) {
    window.__gjsFilterBarResizeBound = true;
    window.addEventListener('resize', syncFilterBarOffset, { passive: true });
    window.addEventListener('load', syncFilterBarOffset);
  }

  let activeSpec = 'all';
  try {
    const urlSpec = new URLSearchParams(window.location.search).get('spec');
    if (urlSpec) {
      const matchingPill = document.querySelector(`#division-filter-pills .doc-filter-pill[data-spec-filter="${urlSpec}"]`);
      if (matchingPill) {
        activeSpec = urlSpec;
        filterPills.forEach((p) => p.classList.remove('active'));
        matchingPill.classList.add('active');
        setTimeout(() => {
          matchingPill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }, 120);
      }
    }
  } catch (e) {}

  function revealCardImmediately(card) {
    card.classList.add('revealed', 'aos-animate');
    card.querySelectorAll('[data-aos]').forEach((child) => {
      child.classList.add('revealed', 'aos-animate');
    });
  }

  function applyFilters() {
    const query = (searchInput.value || '').trim().toLowerCase();
    if (clearBtn) {
      clearBtn.classList.toggle('hidden', query.length === 0);
    }

    let visibleCount = 0;

    doctorCards.forEach((card) => {
      const specKey = card.getAttribute('data-filter-spec');
      const matchesSpec = (activeSpec === 'all' || activeSpec === specKey);
      const cardText = ((card.getAttribute('data-search-text') || '') + ' ' + (card.textContent || '')).toLowerCase();
      const matchesQuery = !query || cardText.includes(query);

      if (matchesSpec && matchesQuery) {
        card.style.display = '';
        revealCardImmediately(card);
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (noResultsBox) {
      noResultsBox.classList.toggle('hidden', visibleCount > 0);
    }
  }

  applyFilters();

  if (activeSpec !== 'all') {
    const cardsList = document.getElementById('doctors-cards-list');
    if (cardsList) {
      setTimeout(() => {
        const yOffset = window.innerWidth >= 1024 ? -155 : -75;
        const y = cardsList.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }, 220);
    }
  }

  searchInput.oninput = applyFilters;

  if (clearBtn) {
    clearBtn.onclick = () => {
      searchInput.value = '';
      applyFilters();
      searchInput.focus();
    };
  }

  filterPills.forEach((pill) => {
    pill.onclick = () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeSpec = pill.getAttribute('data-spec-filter') || 'all';
      applyFilters();
      // If user clicked a category while scrolled down, bring the filtered doctors into view right below sticky bar
      const mainSection = document.getElementById('doctors-cards-list');
      if (mainSection && filterBar) {
        const navBottom = (document.getElementById('navbar')?.offsetHeight || 55) + filterBar.offsetHeight;
        const mainTop = mainSection.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY > mainTop - navBottom) {
          window.scrollTo({ top: Math.max(0, mainTop - navBottom - 16), behavior: 'smooth' });
        }
      }
    };
  });

  if (resetBtn) {
    resetBtn.onclick = () => {
      searchInput.value = '';
      activeSpec = 'all';
      filterPills.forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-spec-filter') === 'all');
      });
      applyFilters();
    };
  }

  document.querySelectorAll('.book-doc-btn').forEach((btn) => {
    btn.onclick = () => {
      const docName = btn.getAttribute('data-select-doctor');
      const deptName = btn.getAttribute('data-select-dept');
      const deptSelect = document.getElementById('doc-dept');
      const msgBox = document.getElementById('doc-message');

      if (deptSelect && deptName) {
        for (let i = 0; i < deptSelect.options.length; i++) {
          if (deptSelect.options[i].value.toLowerCase().includes(deptName.toLowerCase())) {
            deptSelect.selectedIndex = i;
            break;
          }
        }
      }
      if (msgBox && docName) {
        msgBox.value = 'Requesting consultation appointment with ' + docName + '.';
      }
    };
  });
}

// ---- PREMIUM SCROLL ANIMATION & INTERACTION ENGINE ----
function initScrollAnimations() {
  document.documentElement.classList.add('js-motion-ready');

  // 1. Interactive Top Laser Scroll Progress Indicator
  let scrollIndicator = document.getElementById('scroll-progress-indicator');
  if (!scrollIndicator) {
    scrollIndicator = document.createElement('div');
    scrollIndicator.id = 'scroll-progress-indicator';
    scrollIndicator.setAttribute('aria-hidden', 'true');
    document.body.prepend(scrollIndicator);
  }

  let ticking = false;
  const updateScrollProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    scrollIndicator.style.transform = `scaleX(${progress})`;

    // Navbar glassmorphic backdrop on scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
      if (window.scrollY > 30) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }
    }
    ticking = false;
  };

  if (!window.__scrollProgressBound) {
    window.__scrollProgressBound = true;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    }, { passive: true });
  }
  updateScrollProgress();

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktopPointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 2. Decorate Section Headings with Coordinated Accent Bar Reveal
  document.querySelectorAll('section h2:not(.cashless-card-title):not(#pf-modal-heading)').forEach(heading => {
    heading.classList.add('gjs-heading-accent');
  });

  // 3. Apply Smooth Mask/Clip-Path Reveal to Featured Image Frames
  document.querySelectorAll('.hero-glass-card, .cashless-img-frame, .doctor-portrait-frame').forEach(imgWrap => {
    imgWrap.classList.add('gjs-image-reveal');
  });

  // 4. Row-Aware Stagger Choreography for Card Grids
  document.querySelectorAll('.grid, .circular-carousel-track, .cashless-container, .space-y-4').forEach(container => {
    const cards = container.querySelectorAll('.circular-card, .mission-vision-card, .gallery-item, .facility-card, .dept-card, .speciality-card, .doctor-detail-card, .blog-card, .card-medical, .stat-glass-tile, .contact-coord-card, .contact-detail-card');
    cards.forEach((card, idx) => {
      const colModulo = idx % 4;
      const delayMs = colModulo * 85;
      card.style.setProperty('--stagger-delay', `${delayMs}ms`);
    });
  });

  // 5. Bidirectional IntersectionObserver for All Reveal Types (Upward & Downward Scroll)
  if (window.__gjsRevealObserver) {
    window.__gjsRevealObserver.disconnect();
    window.__gjsRevealObserver = null;
  }

  const targetElements = document.querySelectorAll(
    '[data-aos], .circular-carousel-wrapper, .gjs-heading-accent, .gjs-image-reveal, .gjs-card-reveal, .card-medical, .facility-card, .dept-card, .speciality-card, .doctor-detail-card, .speciality-division-block, .blog-card, .doctor-card-executive, .gallery-item, .circular-card, .mission-vision-card, .stat-glass-tile, .contact-coord-card, .contact-detail-card, .faq-item, .scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale'
  );

  if ('IntersectionObserver' in window) {
    const revealElement = (el) => {
      if (el._resetTimer) {
        clearTimeout(el._resetTimer);
        el._resetTimer = null;
      }
      if (!el.classList.contains('revealed') || (el.hasAttribute('data-aos') && !el.classList.contains('aos-animate'))) {
        el._revealTimestamp = performance.now();
        el.classList.add('revealed');
        if (el.hasAttribute('data-aos')) {
          el.classList.add('aos-animate');
        }
      }
      if (el.classList.contains('circular-carousel-wrapper')) {
        el.querySelectorAll('.circular-card').forEach((card, idx) => {
          card.style.setProperty('--stagger-delay', `${(idx % 4) * 85}ms`);
          card.classList.add('revealed');
        });
      }
      if (el.classList.contains('speciality-division-block')) {
        el.querySelectorAll('.doctor-detail-card').forEach((card, idx) => {
          card.style.setProperty('--stagger-delay', `${(idx % 4) * 85}ms`);
          card.classList.add('revealed', 'aos-animate');
        });
      }
    };

    const scheduleResetElement = (el) => {
      if (el._resetTimer) {
        clearTimeout(el._resetTimer);
        el._resetTimer = null;
      }

      const performReset = () => {
        el._resetTimer = null;
        if (el.matches(':hover, :focus-within')) return;
        const curRect = el.getBoundingClientRect();
        const curVh = window.innerHeight || document.documentElement.clientHeight;
        // Only reset when the element is genuinely outside the viewport (above top or below bottom)
        if (curRect.bottom <= 20 || curRect.top >= curVh - 20) {
          el.classList.remove('revealed');
          if (el.hasAttribute('data-aos')) {
            el.classList.remove('aos-animate');
          }
          if (el.classList.contains('circular-carousel-wrapper')) {
            el.querySelectorAll('.circular-card').forEach(card => {
              card.classList.remove('revealed');
            });
          }
        }
      };

      const elapsed = performance.now() - (el._revealTimestamp || 0);
      if (elapsed < 400) {
        el._resetTimer = setTimeout(performReset, Math.max(60, 400 - elapsed));
      } else {
        performReset();
      }
    };

    const revealObserver = new IntersectionObserver((entries) => {
      const curVh = window.innerHeight || document.documentElement.clientHeight;
      entries.forEach(entry => {
        const el = entry.target;
        if (entry.isIntersecting) {
          revealElement(el);
        } else {
          const rect = entry.boundingClientRect;
          if (rect.bottom <= 20 || rect.top >= curVh - 20) {
            scheduleResetElement(el);
          }
        }
      });
    }, {
      rootMargin: '-14px 0px -14px 0px',
      threshold: [0, 0.06, 0.14]
    });

    window.__gjsRevealObserver = revealObserver;
    const vh = window.innerHeight || document.documentElement.clientHeight;

    targetElements.forEach(el => {
      if (el.hasAttribute('data-aos')) {
        el.classList.add('aos-init');
        const aosDelay = el.getAttribute('data-aos-delay');
        if (aosDelay && !el.style.getPropertyValue('--stagger-delay')) {
          el.style.setProperty('--stagger-delay', `${parseInt(aosDelay, 10) || 0}ms`);
        }
      }

      if (prefersReducedMotion) {
        el.classList.add('revealed');
        if (el.hasAttribute('data-aos')) el.classList.add('aos-animate');
        return;
      }

      if (
        !el.hasAttribute('data-aos') &&
        !el.classList.contains('circular-carousel-wrapper') &&
        !el.classList.contains('gjs-heading-accent') &&
        !el.classList.contains('gjs-image-reveal') &&
        !el.classList.contains('scroll-reveal') &&
        !el.classList.contains('scroll-reveal-left') &&
        !el.classList.contains('scroll-reveal-right') &&
        !el.classList.contains('scroll-reveal-scale')
      ) {
        el.classList.add('gjs-card-reveal');
      }

      if (el.classList.contains('circular-card') && el.closest('.circular-carousel-wrapper')) {
        return; // Controlled by parent .circular-carousel-wrapper for seamless horizontal sliding
      }

      // Reveal elements initially in the viewport AND observe ALL elements for upward/downward repeat
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94 && rect.bottom > 16) {
        revealElement(el);
      } else {
        el.classList.remove('revealed', 'aos-animate');
        if (el.classList.contains('circular-carousel-wrapper')) {
          el.querySelectorAll('.circular-card').forEach(card => card.classList.remove('revealed'));
        }
      }
      revealObserver.observe(el);
    });
  } else {
    targetElements.forEach(el => {
      el.classList.add('revealed');
      if (el.hasAttribute('data-aos')) el.classList.add('aos-animate');
    });
  }

  // 6. Subtle Desktop 3D Perspective Tilt on Featured Cards (Max 2deg, Zero Readability Impact)
  if (isDesktopPointer && !prefersReducedMotion) {
    const tiltCards = document.querySelectorAll('.facility-card, .dept-card, .speciality-card, .doctor-detail-card, .mission-vision-card, .cashless-card-box');
    tiltCards.forEach(card => {
      if (card.dataset.tiltBound === 'true') return;
      card.dataset.tiltBound = 'true';

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const xNorm = (e.clientX - rect.left) / rect.width - 0.5;
        const yNorm = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-yNorm * 2.2).toFixed(2);
        const rotateY = (xNorm * 2.2).toFixed(2);
        card.style.setProperty('--tilt-rx', `${rotateX}deg`);
        card.style.setProperty('--tilt-ry', `${rotateY}deg`);
      }, { passive: true });

      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--tilt-rx', '0deg');
        card.style.setProperty('--tilt-ry', '0deg');
      }, { passive: true });
    });
  }
}

// ---- GALLERY & LIGHTBOX IMPLEMENTATION ----
function initGalleryAndLightbox() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');

  if (!galleryItems.length) return;

  // Filter click handling
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach((item, idx) => {
        const category = item.dataset.category;
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          item.classList.remove('card-filter-enter');
          void item.offsetWidth;
          item.style.animationDelay = `${Math.min(idx * 25, 200)}ms`;
          item.classList.add('card-filter-enter');
        } else {
          item.style.display = 'none';
          item.classList.remove('card-filter-enter');
        }
      });
    });
  });

  // Lightbox functionality
  if (!lightboxModal) return;

  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let visibleItems = [];
  let currentIndex = -1;

  function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
  }

  function openLightbox(index) {
    updateVisibleItems();
    if (index < 0 || index >= visibleItems.length) return;
    currentIndex = index;

    const item = visibleItems[currentIndex];
    const img = item.querySelector('img');
    const title = item.dataset.title || (img ? img.alt : '');
    const category = item.dataset.categoryLabel || item.dataset.category || 'Hospital Facility';

    if (lightboxImg && img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = title;
    }
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxCategory) lightboxCategory.textContent = category;

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showNext() {
    updateVisibleItems();
    if (visibleItems.length === 0) return;
    currentIndex = (currentIndex + 1) % visibleItems.length;
    openLightbox(currentIndex);
  }

  function showPrev() {
    updateVisibleItems();
    if (visibleItems.length === 0) return;
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    openLightbox(currentIndex);
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      updateVisibleItems();
      const index = visibleItems.indexOf(item);
      if (index !== -1) openLightbox(index);
    });
    // Keyboard accessibility: Enter or Space opens lightbox
    item.setAttribute('tabindex', '0');
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        updateVisibleItems();
        const index = visibleItems.indexOf(item);
        if (index !== -1) openLightbox(index);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);
  if (lightboxNext) lightboxNext.addEventListener('click', showNext);

  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Global Keyboard Navigation for Lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
}

// ---- SPECIALITIES SEARCH / FILTER ----
function initSpecialityFilter() {
  const searchInput = document.getElementById('speciality-search');
  const specialityCards = document.querySelectorAll('.speciality-card');
  const noResultsMsg = document.getElementById('speciality-no-results');

  if (!searchInput || !specialityCards.length) return;

  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    let visibleCount = 0;

    specialityCards.forEach((card, idx) => {
      const name = card.dataset.name ? card.dataset.name.toLowerCase() : '';
      const desc = card.dataset.desc ? card.dataset.desc.toLowerCase() : '';
      const text = card.textContent ? card.textContent.toLowerCase() : '';
      if (name.includes(term) || desc.includes(term) || text.includes(term)) {
        card.style.display = '';
        card.classList.remove('card-filter-enter');
        void card.offsetWidth;
        card.style.animationDelay = `${Math.min(idx * 20, 160)}ms`;
        card.classList.add('card-filter-enter');
        visibleCount++;
      } else {
        card.style.display = 'none';
        card.classList.remove('card-filter-enter');
      }
    });

    if (noResultsMsg) {
      noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  });
}

function escapeHTML(str) {
  if (!str) return '';
  return String(str).replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}

// ---- WEB3FORMS & CONTACT ENDPOINTS ----
const HOSPITAL_CONTACT_EMAIL = 'gjshospitalvskp@gmail.com';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '70157a45-9806-4732-9a28-5309b85f6f0a';

// ---- ENQUIRY FORMS WITH CLIENT VALIDATION, LOADING STATE, THANK YOU POPUP & FORM REFRESH ----
function initEnquiryForms() {
  const forms = document.querySelectorAll('.hospital-enquiry-form');

  forms.forEach(form => {
    if (form.dataset.formBound === 'true') return;
    form.dataset.formBound = 'true';

    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent page reload or redirect
      let isValid = true;
      const nameInput = form.querySelector('[name="patient_name"]');
      const phoneInput = form.querySelector('[name="phone_number"]');
      const emailInput = form.querySelector('[name="email_address"]');

      // Clear previous error states
      form.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
      form.querySelectorAll('.error-message').forEach(el => el.classList.remove('visible'));

      const isTe = document.documentElement.lang === 'te' || (window.GJSTranslationEngine && window.GJSTranslationEngine.getCurrentLanguage() === 'te');

      // Validate Name
      if (nameInput && nameInput.value.trim().length < 2) {
        showFieldError(nameInput, isTe ? 'దయచేసి సరైన రోగి పేరును నమోదు చేయండి (కనీసం 2 అక్షరాలు).' : 'Please provide a valid patient name (at least 2 letters).');
        isValid = false;
      }

      // Validate Phone (10 digits)
      const phoneRegex = /^[6-9]\d{9}$/;
      const cleanedPhone = phoneInput ? phoneInput.value.replace(/[\s\-()]/g, '') : '';
      if (phoneInput && !phoneRegex.test(cleanedPhone)) {
        showFieldError(phoneInput, isTe ? 'దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి.' : 'Please enter a valid 10-digit Indian mobile number.');
        isValid = false;
      }

      // Validate Email (optional, but if filled must be valid)
      if (emailInput && emailInput.value.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
          showFieldError(emailInput, isTe ? 'దయచేసి సరైన ఈమెయిల్ చిరునామాను నమోదు చేయండి.' : 'Please provide a valid email address.');
          isValid = false;
        }
      }

      if (!isValid) {
        return;
      }

      // Form is valid! Set button into loading stage while submitting
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('is-loading');
        submitBtn.innerHTML = `
          <span class="btn-loading-spinner" aria-hidden="true"></span>
          <span>${isTe ? 'విచారణ సమర్పించబడుతోంది...' : 'Submitting Enquiry...'}</span>
        `;
      }

      // Hide any old status boxes
      const statusBoxes = form.querySelectorAll('.form-status-box');
      statusBoxes.forEach(sb => {
        sb.style.display = 'none';
        sb.innerHTML = '';
      });

      // Prepare data for Web3Forms background transmission
      const formData = new FormData(form);
      formData.delete('redirect'); // Never redirect

      const submitStartTime = Date.now();

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        console.log('Hospital enquiry dispatched:', data);
      })
      .catch(err => {
        console.warn('Submission network log:', err);
      })
      .finally(() => {
        // Natural smooth feeling: ensure loading state displays for at least 600ms
        const elapsed = Date.now() - submitStartTime;
        const remainingDelay = Math.max(0, 600 - elapsed);

        setTimeout(() => {
          // 1. Show the feel-good Thank You Popup!
          showEnquiryThankYouModal();

          // 2. Refresh the form (clear inputs)
          form.reset();
          form.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
          form.querySelectorAll('.error-message').forEach(el => el.classList.remove('visible'));

          // 3. Reset button state back to ready
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove('is-loading');
            submitBtn.innerHTML = originalBtnHTML;
            if (window.lucide && typeof window.lucide.createIcons === 'function') {
              window.lucide.createIcons();
            }
          }
        }, remainingDelay);
      });
    });
  });
}

// ---- THANK YOU POPUP MODAL ----
function showEnquiryThankYouModal() {
  let modal = document.getElementById('enquiry-thankyou-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'enquiry-thankyou-modal';
    modal.className = 'thankyou-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="thankyou-modal-card">
        <button type="button" class="thankyou-close-btn" aria-label="Close modal">&times;</button>
        <div class="thankyou-icon-wrap">
          <div class="thankyou-icon-pulse"></div>
          <svg class="thankyou-check-svg" viewBox="0 0 52 52">
            <circle class="thankyou-circle" cx="26" cy="26" r="25" fill="none"/>
            <path class="thankyou-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
          </svg>
        </div>
        <h3 class="thankyou-title">Thank You!</h3>
        <p class="thankyou-subtitle">Appointment Enquiry Received</p>
        <p class="thankyou-body">
          We have received your enquiry. Our reception desk at <strong>GJS Multi Speciality Hospital</strong> will review your details and call you shortly to assist with your appointment.
        </p>
        <div class="thankyou-desk-info">
          <div class="flex items-center justify-center gap-2 text-xs text-slate-700">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="font-medium">24/7 Hospital Desk:</span>
            <a href="tel:7981225781" class="font-bold text-blue-700 underline">7981225781</a>
          </div>
        </div>
        <button type="button" class="thankyou-confirm-btn">
          <span>Okay, Thank You</span>
        </button>
      </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => {
      modal.classList.remove('is-active');
      setTimeout(() => {
        modal.style.display = 'none';
      }, 300);
    };

    modal.querySelector('.thankyou-close-btn').addEventListener('click', closeModal);
    modal.querySelector('.thankyou-confirm-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-active')) closeModal();
    });
  }

  if (window.GJSTranslationEngine) {
    if (window.GJSTranslationEngine.getCurrentLanguage() === 'te') {
      window.GJSTranslationEngine.applyTelugu(modal);
    } else {
      window.GJSTranslationEngine.restoreEnglish(modal);
    }
  }

  modal.style.display = 'flex';
  void modal.offsetWidth; // Force reflow
  modal.classList.add('is-active');
}

function showFieldError(inputEl, message) {
  inputEl.classList.add('input-error');
  const errorEl = inputEl.parentElement.querySelector('.error-message');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
}

// ---- CASHLESS TREATMENT SECTION ----
function initInsuranceSection() {
  const insuranceBtn = document.getElementById('insurance-enquiry-btn');
  if (insuranceBtn && !insuranceBtn.dataset.bound) {
    insuranceBtn.dataset.bound = 'true';
    insuranceBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const isTe = document.documentElement.lang === 'te' || 
                   (window.GJSTranslationEngine && window.GJSTranslationEngine.currentLang === 'te') ||
                   (window.GJS_I18N && window.GJS_I18N.currentLang === 'te');
      const message = isTe
        ? 'నమస్కారం GJS హాస్పిటల్, మీ ఆసుపత్రిలో క్యాష్‌లెస్‌ చికిత్స సదుపాయాల గురించి తెలుసుకోవాలనుకుంటున్నాను. దయచేసి నాకు మార్గదర్శకత్వం చేయగలరు.'
        : 'Hello GJS Hospital, I would like to know about cashless treatment facilities at your hospital. Please guide me.';
      
      if (typeof openWhatsAppWithText === 'function') {
        openWhatsAppWithText(message);
      } else {
        const phone = typeof HOSPITAL_WHATSAPP_NUMBER !== 'undefined' ? HOSPITAL_WHATSAPP_NUMBER : '917981225781';
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      }
    });
  }
}

// ---- CIRCULAR CAROUSEL IMPLEMENTATION ----
function initCircularCarousel(config) {
  const wrapper = document.getElementById(config.wrapperId);
  const track = document.getElementById(config.trackId);
  const prevBtn = document.getElementById(config.prevBtnId);
  const nextBtn = document.getElementById(config.nextBtnId);
  const counter = config.counterId ? document.getElementById(config.counterId) : null;

  if (!wrapper || !track || !prevBtn || !nextBtn) return;

  // Clean up any previously cloned elements to avoid duplicate buffer accumulation
  track.querySelectorAll('.circular-carousel-slide[data-carousel-clone="true"]').forEach(el => el.remove());

  const originalSlides = Array.from(track.querySelectorAll('.circular-carousel-slide'));
  const totalSlides = originalSlides.length;
  if (totalSlides === 0) return;

  function getVisibleCount() {
    const width = window.innerWidth;
    if (width >= 1280) return 4;
    if (width >= 1024) return 3;
    if (width >= 640) return 2;
    return 1;
  }

  // Clone buffer at each end (at least max desktop visible slides = 4)
  const cloneCount = Math.min(totalSlides, 4);

  // Prepend clones of the last cloneCount slides
  for (let i = totalSlides - cloneCount; i < totalSlides; i++) {
    const clone = originalSlides[i].cloneNode(true);
    clone.setAttribute('data-carousel-clone', 'true');
    clone.setAttribute('aria-hidden', 'true');
    track.insertBefore(clone, originalSlides[0]);
  }

  // Append clones of the first cloneCount slides
  for (let i = 0; i < cloneCount; i++) {
    const clone = originalSlides[i].cloneNode(true);
    clone.setAttribute('data-carousel-clone', 'true');
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  }

  let physicalIndex = cloneCount; // Initial physical position pointing to original slide 0
  let isTransitioning = false;
  let autoShiftTimer = null;
  const intervalTime = config.interval || 3000;
  const transitionTiming = 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)';

  function getOffsetPercent(pIndex) {
    const visible = getVisibleCount();
    return -(pIndex * (100 / visible));
  }

  function updateCounter() {
    if (!counter) return;
    let logicalIndex = (physicalIndex - cloneCount) % totalSlides;
    if (logicalIndex < 0) logicalIndex += totalSlides;
    counter.textContent = `${logicalIndex + 1} / ${totalSlides}`;
  }

  function applyPosition(animate = true) {
    if (animate) {
      track.style.transition = transitionTiming;
    } else {
      track.style.transition = 'none';
    }
    const offset = getOffsetPercent(physicalIndex);
    track.style.transform = `translateX(${offset}%)`;
    updateCounter();
  }

  function handleTransitionEnd() {
    if (!isTransitioning) return;
    isTransitioning = false;

    // If drifted past the last original slide into the cloned tail buffer
    if (physicalIndex >= totalSlides + cloneCount) {
      track.style.transition = 'none';
      physicalIndex = physicalIndex - totalSlides;
      const offset = getOffsetPercent(physicalIndex);
      track.style.transform = `translateX(${offset}%)`;
      void track.offsetHeight; // force browser layout reflow
    } else if (physicalIndex < cloneCount) {
      // If drifted before the first original slide into prepended buffer
      track.style.transition = 'none';
      physicalIndex = physicalIndex + totalSlides;
      const offset = getOffsetPercent(physicalIndex);
      track.style.transform = `translateX(${offset}%)`;
      void track.offsetHeight; // force browser layout reflow
    }
    updateCounter();
  }

  track.addEventListener('transitionend', (e) => {
    if (e.target === track && e.propertyName === 'transform') {
      handleTransitionEnd();
    }
  });

  function nextSlide() {
    if (isTransitioning) return;
    isTransitioning = true;
    physicalIndex++;
    applyPosition(true);

    // Fallback timer if transitionend is cancelled by background throttling
    setTimeout(() => {
      if (isTransitioning) handleTransitionEnd();
    }, 950);
  }

  function prevSlide() {
    if (isTransitioning) return;
    isTransitioning = true;
    physicalIndex--;
    applyPosition(true);

    setTimeout(() => {
      if (isTransitioning) handleTransitionEnd();
    }, 950);
  }

  function startAutoShift() {
    stopAutoShift();
    autoShiftTimer = setInterval(nextSlide, intervalTime);
  }

  function stopAutoShift() {
    if (autoShiftTimer) {
      clearInterval(autoShiftTimer);
      autoShiftTimer = null;
    }
  }

  nextBtn.addEventListener('click', (e) => {
    e.preventDefault();
    nextSlide();
    startAutoShift();
  });

  prevBtn.addEventListener('click', (e) => {
    e.preventDefault();
    prevSlide();
    startAutoShift();
  });

  // Pause on user hover
  wrapper.addEventListener('mouseenter', stopAutoShift);
  wrapper.addEventListener('mouseleave', startAutoShift);

  // Tab visibility management (pauses auto-rotation while user is on other tabs)
  const onVisibilityChange = () => {
    if (document.hidden) {
      stopAutoShift();
    } else {
      startAutoShift();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  // Mobile Touch Gestures
  let touchStartX = 0;
  let touchStartY = 0;
  let isSwiping = false;

  wrapper.addEventListener('touchstart', (e) => {
    stopAutoShift();
    if (e.touches && e.touches.length > 0) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      isSwiping = true;
    }
  }, { passive: true });

  wrapper.addEventListener('touchmove', (e) => {
    if (!isSwiping || !e.touches || e.touches.length === 0) return;
    const diffX = Math.abs(e.touches[0].clientX - touchStartX);
    const diffY = Math.abs(e.touches[0].clientY - touchStartY);
    if (diffY > diffX && diffY > 12) {
      isSwiping = false; // user is scrolling down/up
    }
  }, { passive: true });

  wrapper.addEventListener('touchend', (e) => {
    if (!isSwiping || !e.changedTouches || e.changedTouches.length === 0) {
      startAutoShift();
      return;
    }
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;
    if (diffX > 40) {
      nextSlide();
    } else if (diffX < -40) {
      prevSlide();
    }
    isSwiping = false;
    startAutoShift();
  }, { passive: true });

  const onResize = () => {
    applyPosition(false);
  };
  window.addEventListener('resize', onResize);

  // Initial render at index 0 (physical position cloneCount)
  applyPosition(false);
  startAutoShift();

  const instance = {
    stopAutoShift,
    startAutoShift,
    updateCarousel: () => applyPosition(false),
    destroy: () => {
      stopAutoShift();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    }
  };
  window.__activeCarousels.push(instance);
  return instance;
}

// ---- SEAMLESS PAGE SHIFTING ENGINE (HOME-STYLE PRELOADER + ZERO FLASH DOM SWAP) ----
async function seamlessNavigate(href, updateHistory = true) {
  if (window.__isTransitioningPage) return;

  let targetUrl;
  try {
    targetUrl = new URL(href, window.location.href);
  } catch (e) {
    window.location.href = href;
    return;
  }

  // Cross-origin defense: never run seamless DOM swap or internal fetch against external origins
  if (targetUrl.origin !== window.location.origin) {
    window.location.href = href;
    return;
  }

  window.__isTransitioningPage = true;

  // 1. Activate top laser progress bar and gentle exit animation
  let progressBar = document.getElementById('page-transition-bar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'page-transition-bar';
    document.body.appendChild(progressBar);
  }

  progressBar.style.transition = 'width 0.22s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease';
  progressBar.style.opacity = '1';
  progressBar.style.width = '75%';

  document.body.classList.add('page-exit-anim');

  try {
    // 2. Fetch destination HTML concurrently in the background
    const response = await fetch(targetUrl.href, { cache: 'default' });
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const htmlText = await response.text();

    // 3. Parse the fetched HTML document
    const parser = new DOMParser();
    const newDoc = parser.parseFromString(htmlText, 'text/html');

    // Update document title and description
    document.title = newDoc.title;
    const newMetaDesc = newDoc.querySelector('meta[name="description"]');
    const curMetaDesc = document.querySelector('meta[name="description"]');
    if (newMetaDesc && curMetaDesc) {
      curMetaDesc.setAttribute('content', newMetaDesc.getAttribute('content'));
    }

    // Safely hold persistent UI overlays in memory
    const preloaderEl = document.getElementById('preloader');
    const progressBarEl = document.getElementById('page-transition-bar');
    const veilEl = document.getElementById('page-transition-veil');
    const feedbackBackdropEl = document.getElementById('patient-feedback-backdrop');
    const feedbackModalEl = document.getElementById('patient-feedback-modal');
    const waBtnEl = document.getElementById('whatsapp-float');
    const waBackdropEl = document.getElementById('wa-popup-backdrop');
    const waPopupEl = document.getElementById('wa-enquiry-popup');
    const thankyouModalEl = document.getElementById('enquiry-thankyou-modal');

    // Remove preloader, scripts, and duplicate overlays from newDoc body before swapping
    const newDocPreloader = newDoc.getElementById('preloader');
    if (newDocPreloader) newDocPreloader.remove();
    newDoc.querySelectorAll('#preloader, .preloader-card, .preloader-emblem-wrap, .ecg-line, .preloader-progress-track, .preloader-status-text').forEach(el => el.remove());
    newDoc.querySelectorAll('script').forEach(s => s.remove());
    newDoc.querySelectorAll('#whatsapp-float, #wa-popup-backdrop, #wa-enquiry-popup').forEach(el => el.remove());
    const newFbBackdrop = newDoc.getElementById('patient-feedback-backdrop');
    if (newFbBackdrop) newFbBackdrop.remove();
    const newFbModal = newDoc.getElementById('patient-feedback-modal');
    if (newFbModal) newFbModal.remove();

    // Seamless DOM swap without full page reload
    document.body.className = newDoc.body.className;
    document.body.innerHTML = newDoc.body.innerHTML;

    // Purge any residual preloader elements from the new document body before restoring overlays
    document.querySelectorAll('#preloader, .preloader-card, body > .ecg-line, body > .preloader-progress-track, body > .preloader-status-text').forEach(el => el.remove());

    // Restore persistent overlays
    if (preloaderEl) {
      preloaderEl.classList.add('loaded', 'hidden');
      preloaderEl.classList.remove('is-shifting');
      document.body.prepend(preloaderEl);
    }
    if (progressBarEl && !document.getElementById('page-transition-bar')) document.body.appendChild(progressBarEl);
    if (veilEl && !document.getElementById('page-transition-veil')) document.body.appendChild(veilEl);
    if (feedbackBackdropEl && !document.getElementById('patient-feedback-backdrop')) document.body.appendChild(feedbackBackdropEl);
    if (feedbackModalEl && !document.getElementById('patient-feedback-modal')) document.body.appendChild(feedbackModalEl);
    if (waBackdropEl && !document.getElementById('wa-popup-backdrop')) document.body.appendChild(waBackdropEl);
    if (waPopupEl && !document.getElementById('wa-enquiry-popup')) document.body.appendChild(waPopupEl);
    if (waBtnEl && !document.getElementById('whatsapp-float')) document.body.appendChild(waBtnEl);
    if (thankyouModalEl && !document.getElementById('enquiry-thankyou-modal')) document.body.appendChild(thankyouModalEl);

    // Guaranteed fresh mount or verification of WhatsApp floating widget
    initFloatingWhatsApp();

    // Update browser URL / history state
    if (updateHistory) {
      history.pushState({ href: targetUrl.href }, '', targetUrl.href);
    }

    // Scroll to target anchor or page top
    if (targetUrl.hash) {
      const rawHash = decodeURIComponent(targetUrl.hash.replace(/^#/, ''));
      const targetHashEl = rawHash ? document.getElementById(rawHash) : null;
      if (targetHashEl) {
        targetHashEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }

    // Apply soft entrance animation to new page content
    document.body.classList.remove('page-exit-anim');
    document.body.classList.add('page-enter-anim');

    // 4. Re-initialize all page components, carousels, forms, and event listeners
    initPageInteractiveComponents();

    // 4b. Re-apply selected language to the freshly swapped DOM
    if (window.GJSTranslationEngine) {
      window.GJSTranslationEngine.applyCurrentLanguage();
    }

    // Complete top progress bar
    if (progressBar) {
      progressBar.style.width = '100%';
    }

    window.__isTransitioningPage = false;

    setTimeout(() => {
      if (progressBar) progressBar.style.opacity = '0';
      setTimeout(() => {
        if (progressBar) progressBar.style.width = '0%';
        document.body.classList.remove('page-enter-anim');
      }, 250);
    }, 200);

  } catch (err) {
    console.warn('Seamless navigation encountered fallback to browser load:', err);
    window.__isTransitioningPage = false;
    window.location.href = href;
  }
}

// ---- BIND INTERNAL NAVIGATION LINKS FOR SEAMLESS HOME-STYLE TRANSITIONS ----
function attachInternalLinkHandlers() {
  if (window.__gjsLinkDelegationAttached) return;
  window.__gjsLinkDelegationAttached = true;

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href) return;

    // Ignore telephone, mailto, javascript, external target, or modifier key clicks
    if (
      href.startsWith('tel:') ||
      href.startsWith('mailto:') ||
      href.startsWith('javascript:') ||
      link.target === '_blank' ||
      link.getAttribute('rel') === 'external' ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
    ) {
      return;
    }

    // Check external domain or protocol
    let targetUrl;
    try {
      targetUrl = new URL(href, window.location.href);
      if (targetUrl.origin !== window.location.origin) {
        return;
      }

      // Check if navigating to the same path
      const currentPath = window.location.pathname.replace(/\/$/, '') || '/index.html';
      const targetPath = targetUrl.pathname.replace(/\/$/, '') || '/index.html';

      if (currentPath === targetPath) {
        if (targetUrl.hash) {
          const rawHash = decodeURIComponent(targetUrl.hash.replace(/^#/, ''));
          const targetEl = rawHash ? document.getElementById(rawHash) : null;
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, '', targetUrl.href);
            return;
          }
        } else {
          // Already on current page, smooth scroll to top
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }
    } catch (err) {
      return;
    }

    // Close mobile drawer if open
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    // Smooth, soft and minimal page shifting transition
    e.preventDefault();
    seamlessNavigate(targetUrl.href);
  }, { capture: true });
}

// ---- PREMIUM LOADING STAGE & INITIALIZATION ----
function initLoadingAndPageTransitions() {
  // 1. Create top laser progress bar & subtle transition veil if not present
  let progressBar = document.getElementById('page-transition-bar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'page-transition-bar';
    document.body.appendChild(progressBar);
  }

  let veil = document.getElementById('page-transition-veil');
  if (!veil) {
    veil = document.createElement('div');
    veil.id = 'page-transition-veil';
    document.body.appendChild(veil);
  }
  veil.classList.remove('active');

  // Template for Home-style preloader with zoom-out logo emblem
  const homePreloaderHTML = `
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
        <path class="ecg-glow-path" d="M0,30 L40,30 L50,30 L55,10 L60,50 L65,5 L72,55 L78,30 L120,30 L130,30 L135,10 L140,50 L145,5 L152,55 L158,30 L200,30 L210,30 L215,10 L220,50 L225,5 L232,55 L238,30 L260,30" />
        <path class="ecg-path" d="M0,30 L40,30 L50,30 L55,10 L60,50 L65,5 L72,55 L78,30 L120,30 L130,30 L135,10 L140,50 L145,5 L152,55 L158,30 L200,30 L210,30 L215,10 L220,50 L225,5 L232,55 L238,30 L260,30" />
      </svg>
      <div class="preloader-hospital-name text-white font-heading text-xl sm:text-2xl font-extrabold tracking-wide">GJS Multi Specialty Hospital</div>
      <div class="preloader-hospital-sub text-sky-300 text-xs font-semibold tracking-widest uppercase">Madhurawada, Visakhapatnam</div>
      <div class="preloader-progress-track" aria-hidden="true">
        <div class="preloader-progress-bar"></div>
      </div>
      <div class="preloader-status-text">Initializing Clinical Portal&hellip;</div>
    </div>
  `;

  // 2. Ensure exactly one #preloader exists and purge any duplicate or orphaned elements
  const allExistingPreloaders = document.querySelectorAll('#preloader');
  if (allExistingPreloaders.length > 1) {
    for (let i = 1; i < allExistingPreloaders.length; i++) {
      allExistingPreloaders[i].remove();
    }
  }
  document.querySelectorAll('body > .preloader-card, body > .ecg-line:not(#preloader *), body > .preloader-progress-track:not(#preloader *), body > .preloader-status-text:not(#preloader *)').forEach(el => el.remove());

  let preloader = document.getElementById('preloader');
  if (!preloader) {
    preloader = document.createElement('div');
    preloader.id = 'preloader';
    preloader.setAttribute('aria-label', 'Loading GJS Multi Specialty Hospital');
    preloader.innerHTML = homePreloaderHTML;
    document.body.prepend(preloader);
  } else if (!preloader.querySelector('.preloader-emblem-wrap') || !preloader.querySelector('.ecg-line') || !preloader.querySelector('.preloader-aura') || !preloader.querySelector('.preloader-logo-img')) {
    preloader.innerHTML = homePreloaderHTML;
  }

  // Animate top laser progress bar on initial page load synchronized with preloader (0.75s duration)
  progressBar.style.transition = 'none';
  progressBar.style.width = '0%';
  progressBar.style.opacity = '1';
  requestAnimationFrame(() => {
    progressBar.style.transition = 'width 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease';
    progressBar.style.width = '100%';
  });

  // Display initial preloader animation for 450ms, then smoothly unveil page
  const dismissPreloader = () => {
    if (!preloader || preloader.classList.contains('hidden')) return;
    preloader.classList.remove('is-shifting');
    preloader.classList.add('loaded');
    if (progressBar) progressBar.style.opacity = '0';
    if (veil) veil.classList.remove('active');
    setTimeout(() => {
      preloader.classList.add('hidden');
      preloader.classList.remove('is-shifting');
      preloader.style.removeProperty('display');
      preloader.style.removeProperty('opacity');
      preloader.style.removeProperty('visibility');
      preloader.style.removeProperty('pointer-events');
    }, 250);
  };

  const PRELOADER_DURATION_MS = window.__FAST_TEST__ ? 50 : 450;
  if (preloader) {
    setTimeout(dismissPreloader, PRELOADER_DURATION_MS);
    window.addEventListener('load', dismissPreloader, { once: true });
  }

  // Trigger smooth page content entrance animation
  document.body.classList.add('page-ready');

  // Handle URL hash anchor scrolling on direct entry safely
  if (window.location.hash) {
    const rawHash = window.location.hash.replace(/^#/, '');
    const targetEl = rawHash ? document.getElementById(rawHash) : null;
    if (targetEl) {
      setTimeout(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, PRELOADER_DURATION_MS + 250);
    }
  }

  // Handle browser back/forward buttons with seamless page transition
  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.href) {
      seamlessNavigate(e.state.href, false);
    } else {
      seamlessNavigate(window.location.href, false);
    }
  });

  // Ensure preloader and veil are cleared when navigating via browser history cache (bfcache)
  window.addEventListener('pageshow', () => {
    window.__isTransitioningPage = false;
    if (preloader) {
      preloader.classList.add('loaded', 'hidden');
      preloader.classList.remove('is-shifting');
      preloader.style.removeProperty('display');
      preloader.style.removeProperty('opacity');
      preloader.style.removeProperty('visibility');
      preloader.style.removeProperty('pointer-events');
    }
    if (veil) veil.classList.remove('active');
    if (progressBar) progressBar.style.opacity = '0';
  });
}

// ---- FLOATING WHATSAPP BUTTON & QUICK ENQUIRY ASSISTANT POPUP ----
const HOSPITAL_WHATSAPP_NUMBER = '917981225781';

const WA_PREDEFINED_OPTIONS = [
  {
    id: 'book-appointment',
    title: 'Book an Appointment',
    description: 'Schedule your doctor consultation.',
    message: 'Hello GJS Hospital, I would like to book an appointment with a doctor. Please share the available timings and appointment details.',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M8 14h.01"></path><path d="M12 14h.01"></path><path d="M16 14h.01"></path><path d="M8 18h.01"></path><path d="M12 18h.01"></path></svg>'
  },
  {
    id: 'doctor-availability',
    title: 'Doctor Availability',
    description: 'Check doctors and consultation timings.',
    message: 'Hello GJS Hospital, I would like to know which doctors and specialists are available today. Please share the consultation timings.',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"></path><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"></path><circle cx="20" cy="10" r="2"></circle></svg>'
  },
  {
    id: 'specialities-treatments',
    title: 'Specialities & Treatments',
    description: 'Explore medical departments and treatments.',
    message: 'Hello GJS Hospital, I would like to know more about your medical specialities and the treatments available at your hospital.',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>'
  },
  {
    id: 'hospital-facilities',
    title: 'Hospital Facilities',
    description: 'Rooms, ICU and patient care services.',
    message: 'Hello GJS Hospital, I would like to know about your hospital facilities, room availability, ICU and other patient care services.',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"></path><path d="M5 21V7l8-4v18"></path><path d="M19 21V11l-6-4"></path><path d="M9 9h.01"></path><path d="M9 13h.01"></path><path d="M9 17h.01"></path></svg>'
  },
  {
    id: 'general-enquiry',
    title: 'General Enquiry',
    description: 'Ask questions about hospital services.',
    message: 'Hello GJS Hospital, I have an enquiry regarding your hospital services. Could someone from your team please assist me?',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>'
  }
];

function buildWhatsAppUrl(message) {
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${HOSPITAL_WHATSAPP_NUMBER}?text=${encodedText}`;
}

function openWhatsAppWithText(message) {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
  return url;
}

function initFloatingWhatsApp() {
  const existingBtn = document.getElementById('whatsapp-float');
  const existingBackdrop = document.getElementById('wa-popup-backdrop');
  const existingPopup = document.getElementById('wa-enquiry-popup');
  if (existingBtn && existingBackdrop && existingPopup && document.body.contains(existingBtn)) {
    existingBtn.style.display = 'flex';
    existingBtn.style.visibility = 'visible';
    existingBtn.style.opacity = '1';
    return;
  }
  if (existingBtn) existingBtn.remove();
  if (existingBackdrop) existingBackdrop.remove();
  if (existingPopup) existingPopup.remove();

  // 1. Create Floating Trigger Button
  const waBtn = document.createElement('button');
  waBtn.type = 'button';
  waBtn.id = 'whatsapp-float';
  waBtn.setAttribute('aria-label', 'Open WhatsApp Quick Enquiry Assistant');
  waBtn.setAttribute('aria-haspopup', 'dialog');
  waBtn.setAttribute('aria-expanded', 'false');
  waBtn.setAttribute('aria-controls', 'wa-enquiry-popup');
  waBtn.style.display = 'flex';
  waBtn.style.visibility = 'visible';
  waBtn.style.opacity = '1';

  waBtn.innerHTML = `
    <span class="wa-glow-aura" aria-hidden="true"></span>
    <span class="wa-pulse-ring-1" aria-hidden="true"></span>
    <span class="wa-pulse-ring-2" aria-hidden="true"></span>
    <span class="wa-status-dot" aria-hidden="true"></span>
    <span class="wa-tooltip">WhatsApp Quick Enquiry</span>
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.564-1.722a12.74 12.74 0 0 0 6.34 1.682h.005c7.066 0 12.795-5.73 12.795-12.796 0-3.42-1.332-6.635-3.75-9.054A12.714 12.714 0 0 0 16.004 3.2zm0 23.404h-.004a10.61 10.61 0 0 1-5.408-1.48l-.388-.23-4.024 1.056 1.074-3.924-.252-.402a10.588 10.588 0 0 1-1.626-5.63c0-5.852 4.762-10.614 10.62-10.614 2.836 0 5.502 1.105 7.506 3.11a10.548 10.548 0 0 1 3.108 7.508c0 5.854-4.762 10.606-10.606 10.606zm5.822-7.942c-.318-.16-1.888-.932-2.18-.104-.292-.106-.504-.16-.716.16-.212.318-.822 1.038-1.008 1.25-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.586-1.886-1.772-2.204-.186-.318-.02-.49.14-.648.144-.142.318-.372.478-.558.158-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.522-.536-.716-.546l-.61-.01c-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654s1.14 3.078 1.3 3.29c.16.212 2.244 3.426 5.436 4.804.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.888-.772 2.154-1.516.266-.744.266-1.382.186-1.516-.08-.132-.292-.212-.61-.372z"/>
    </svg>
  `;

  // 2. Create Backdrop & Enquiry Popup Dialog
  const backdrop = document.createElement('div');
  backdrop.id = 'wa-popup-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');

  const popup = document.createElement('div');
  popup.id = 'wa-enquiry-popup';
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'false');
  popup.setAttribute('aria-labelledby', 'wa-popup-heading');
  popup.setAttribute('aria-hidden', 'true');

  const optionsHtml = WA_PREDEFINED_OPTIONS.map(opt => `
    <button type="button" class="wa-option-card" data-option-id="${opt.id}" title="${opt.description}">
      <span class="wa-option-icon" aria-hidden="true">${opt.iconSvg}</span>
      <span class="wa-option-title">${opt.title}</span>
      <span class="wa-option-desc sr-only">${opt.description}</span>
    </button>
  `).join('');

  const isTe = document.documentElement.lang === 'te';
  const hospitalName = isTe ? 'జి.జె.ఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్' : 'GJS Multi Speciality Hospital';
  const doctorName = isTe ? 'డా. అభిలాష్ జైన్ భన్సాలీ' : 'Dr. Abhilash Jain Bhansali';
  const doctorRole = isTe ? 'కన్సల్టెంట్ ఫిజీషియన్ & జెరియాట్రిషియన్' : 'Consultant Physician & Geriatrician';
  const doctorStatus = isTe ? 'ఆన్‌లైన్ • వాట్సాప్‌లో త్వరగా స్పందిస్తారు' : 'Online • Quick reply on WhatsApp';

  popup.innerHTML = `
    <div class="wa-popup-header">
      <div class="wa-header-top">
        <span class="wa-hospital-badge">
          <span class="wa-hospital-badge-dot" aria-hidden="true"></span>
          <span>${hospitalName}</span>
        </span>
        <button type="button" id="wa-popup-close" aria-label="Close WhatsApp enquiry popup">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      <!-- Doctor Profile Card in WhatsApp Header Board -->
      <div class="wa-doctor-card">
        <div class="wa-doctor-avatar-wrap">
          <img src="assets/images/hospital/doctor-profile.jpg" alt="${doctorName}" class="wa-doctor-avatar" width="44" height="44" />
          <span class="wa-doctor-online-badge" title="Online now" aria-hidden="true"></span>
        </div>
        <div class="wa-doctor-info">
          <div class="wa-doctor-name">${doctorName}</div>
          <div class="wa-doctor-role">${doctorRole}</div>
          <div class="wa-doctor-online-text">
            <span class="wa-online-pulse-dot" aria-hidden="true"></span>
            <span class="wa-online-status-label">${doctorStatus}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="wa-popup-body">
      <div class="wa-options-list" role="group" aria-label="Predefined WhatsApp Enquiry Options">
        ${optionsHtml}
      </div>

      <div class="wa-chat-bar">
        <input
          type="text"
          id="wa-custom-input"
          maxlength="500"
          placeholder="Type your message here..."
          aria-label="Type your message here"
          autocomplete="off"
        />
        <button type="button" id="wa-custom-send" class="wa-send-btn" disabled aria-label="Send via WhatsApp">
          <span class="wa-send-text">Send</span>
          <svg class="wa-send-arrow" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
            <path d="M1.101 21.757L23.8 12.028 1.101 2.3 1 9.873l15 2.155-15 2.156z"/>
          </svg>
        </button>
      </div>

      <div class="wa-safety-note" role="note">
        <strong>Emergency?</strong> <a href="tel:7981225781" class="underline font-bold text-red-800">Call 7981225781</a> for immediate 24/7 care.
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);
  document.body.appendChild(popup);
  document.body.appendChild(waBtn);

  const closeBtn = popup.querySelector('#wa-popup-close');
  const customInput = popup.querySelector('#wa-custom-input');
  const customSendBtn = popup.querySelector('#wa-custom-send');

  function openPopup() {
    popup.classList.add('open');
    backdrop.classList.add('open');
    waBtn.classList.add('popup-open');
    waBtn.setAttribute('aria-expanded', 'true');
    popup.setAttribute('aria-hidden', 'false');
  }

  function closePopup() {
    popup.classList.remove('open');
    backdrop.classList.remove('open');
    waBtn.classList.remove('popup-open');
    waBtn.setAttribute('aria-expanded', 'false');
    popup.setAttribute('aria-hidden', 'true');
  }

  function togglePopup(e) {
    if (e) e.stopPropagation();
    if (popup.classList.contains('open')) {
      closePopup();
    } else {
      openPopup();
    }
  }

  waBtn.addEventListener('click', togglePopup);
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closePopup();
  });
  backdrop.addEventListener('click', closePopup);

  // Close when clicking outside popup and button
  document.addEventListener('click', (e) => {
    if (!popup.classList.contains('open')) return;
    if (!popup.contains(e.target) && !waBtn.contains(e.target)) {
      closePopup();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('open')) {
      closePopup();
      waBtn.focus();
    }
  });

  // Handle Predefined Option Clicks
  popup.querySelectorAll('.wa-option-card').forEach(card => {
    card.addEventListener('click', () => {
      const optionId = card.getAttribute('data-option-id');
      const selected = WA_PREDEFINED_OPTIONS.find(o => o.id === optionId);
      if (!selected) return;
      customInput.value = selected.message;
      customSendBtn.disabled = false;
      openWhatsAppWithText(selected.message);
    });
  });

  // Handle Custom Message Input
  customInput.addEventListener('input', () => {
    const rawVal = customInput.value;
    const trimmed = rawVal.trim();
    customSendBtn.disabled = trimmed.length === 0;
  });

  // Send on Enter keypress
  customInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!customSendBtn.disabled) {
        customSendBtn.click();
      }
    }
  });

  // Handle Custom Message Send via WhatsApp
  customSendBtn.addEventListener('click', () => {
    const rawVal = customInput.value;
    if (rawVal.trim().length === 0) return;
    // Preserve internal line breaks while trimming only leading/trailing spaces if any
    const messageToSend = rawVal.replace(/^\s+|\s+$/g, '');
    openWhatsAppWithText(messageToSend);
  });
}

// ---- TACTILE RIPPLE & ACTION ANIMATIONS ----
function initActionAnimations() {
  const interactiveSelectors = [
    '.btn-primary',
    '.btn-outline',
    '.btn-outline-dark',
    '.btn-emergency',
    '.carousel-nav-btn',
    '.filter-btn',
    '.mobile-quickbar-btn',
    '.pf-btn-whatsapp',
    '.pf-btn-email',
    '.thankyou-confirm-btn',
    '.back-to-top-btn',
    'button[type="submit"]'
  ].join(',');

  document.querySelectorAll(interactiveSelectors).forEach(el => {
    if (el.dataset.rippleBound === 'true') return;
    el.dataset.rippleBound = 'true';
    el.classList.add('action-ripple-host');
    el.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'action-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      const clientX = e.clientX || (rect.left + rect.width / 2);
      const clientY = e.clientY || (rect.top + rect.height / 2);
      ripple.style.left = `${clientX - rect.left - size / 2}px`;
      ripple.style.top = `${clientY - rect.top - size / 2}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ==========================================================================
// SMART PATIENT FEEDBACK SYSTEM
// Reusable component mounted in:
//   1. Automatic Popup Modal after 10 minutes (600,000ms) of active browsing
//   2. Permanent Feedback Section on Contact Us page (#contact-feedback-mount)
// ==========================================================================
// (HOSPITAL_CONTACT_EMAIL, WEB3FORMS_ENDPOINT, and WEB3FORMS_ACCESS_KEY defined globally above)
const PF_ACTIVE_THRESHOLD_MS = 600000; // 10 minutes (600,000 ms)
const PF_STORAGE_TIME_KEY = 'gjs_pf_active_ms';
const PF_STORAGE_DONE_KEY = 'gjs_pf_done';

const PF_RATING_LABELS = {
  1: 'Poor',
  2: 'Needs Improvement',
  3: 'Average',
  4: 'Good',
  5: 'Excellent'
};

function countWords(text) {
  if (!text) return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function clampToWordLimit(text, maxWords) {
  if (!text) return '';
  const trimmed = text.trim();
  if (!trimmed) return text;
  const words = trimmed.split(/\s+/);
  if (words.length <= maxWords) return text;
  // Match first maxWords tokens preserving whitespace between them
  const tokenRegex = /\S+\s*/g;
  let match;
  let count = 0;
  let endIndex = text.length;
  while ((match = tokenRegex.exec(text)) !== null) {
    count++;
    if (count === maxWords) {
      endIndex = match.index + match[0].trimEnd().length;
      break;
    }
  }
  return text.slice(0, endIndex);
}

function buildPatientFeedbackMessage({ name, email, rating, problemTitle, problemDesc, comments }) {
  const label = PF_RATING_LABELS[rating] || '';
  const lines = [
    'GJS MULTI SPECIALITY HOSPITAL',
    'PATIENT FEEDBACK',
    '',
    `Patient Name: ${name}`
  ];

  if (email && email.length > 0) {
    lines.push(`Patient Email: ${email}`);
  }

  lines.push(`Overall Rating: ${rating}/5 — ${label}`);

  // Conditional problem fields ONLY included for 1-star or 2-star ratings
  if (rating === 1 || rating === 2) {
    lines.push('');
    lines.push(`Problem Title: ${problemTitle}`);
    lines.push('');
    lines.push('Problem Description:');
    lines.push(problemDesc);
  }

  if (comments && comments.length > 0) {
    lines.push('');
    lines.push('Additional Comments:');
    lines.push(comments);
  }

  lines.push('');
  lines.push('Thank you.');
  return lines.join('\n');
}

function createPatientFeedbackForm(instanceId, options = {}) {
  const wrapper = document.createElement('form');
  wrapper.className = 'pf-form';
  wrapper.id = `pf-form-${instanceId}`;
  wrapper.setAttribute('novalidate', 'novalidate');

  const starSvg = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;

  wrapper.innerHTML = `
    <!-- Web3Forms Honeypot Botcheck Field -->
    <input
      type="checkbox"
      name="botcheck"
      id="pf-botcheck-${instanceId}"
      class="hidden"
      style="display: none !important;"
      tabindex="-1"
      autocomplete="off"
    />

    <!-- A. Patient Name -->
    <div class="pf-field">
      <div class="pf-label-row">
        <label for="pf-name-${instanceId}" class="pf-label">
          Patient Name <span class="pf-required-star">*</span>
        </label>
      </div>
      <input
        type="text"
        id="pf-name-${instanceId}"
        name="patient_name"
        class="pf-input"
        placeholder="Enter your name"
        autocomplete="name"
        required
      />
      <span id="pf-name-err-${instanceId}" class="pf-error-text" role="alert"></span>
    </div>

    <!-- A2. Patient Email (Optional) -->
    <div class="pf-field">
      <div class="pf-label-row">
        <label for="pf-email-${instanceId}" class="pf-label">
          Patient Email <span style="font-size: 11.5px; font-weight: 500; color: #64748b;">(Optional)</span>
        </label>
      </div>
      <input
        type="email"
        id="pf-email-${instanceId}"
        name="patient_email"
        class="pf-input"
        placeholder="Enter your email to receive updates"
        autocomplete="email"
      />
      <span id="pf-email-err-${instanceId}" class="pf-error-text" role="alert"></span>
    </div>

    <!-- B. Overall Experience (5-Star Rating) -->
    <div class="pf-field">
      <div class="pf-label-row">
        <span id="pf-rating-label-${instanceId}" class="pf-label">
          Overall Experience <span class="pf-required-star">*</span>
        </span>
      </div>
      <div id="pf-rating-wrap-${instanceId}" class="pf-rating-wrap" role="radiogroup" aria-labelledby="pf-rating-label-${instanceId}">
        <div class="pf-star-group">
          ${[1, 2, 3, 4, 5].map(num => `
            <button
              type="button"
              class="pf-star-btn"
              data-star="${num}"
              role="radio"
              aria-checked="false"
              aria-label="${num} ${num === 1 ? 'Star' : 'Stars'} — ${PF_RATING_LABELS[num]}"
            >
              ${starSvg}
            </button>
          `).join('')}
        </div>
        <span id="pf-rating-badge-${instanceId}" class="pf-rating-badge" aria-live="polite">Select a rating</span>
      </div>
      <span id="pf-rating-err-${instanceId}" class="pf-error-text" role="alert"></span>
    </div>

    <!-- C. Conditional Problem Section (Only for 1-Star & 2-Star Ratings) -->
    <div id="pf-problem-box-${instanceId}" class="pf-problem-box hidden" aria-hidden="true">
      <h4 class="pf-problem-heading">What went wrong?</h4>

      <div class="pf-field">
        <div class="pf-label-row">
          <label for="pf-prob-title-${instanceId}" class="pf-label">
            Problem Title <span class="pf-required-star">*</span>
          </label>
          <span id="pf-prob-title-count-${instanceId}" class="pf-counter">0/75</span>
        </div>
        <input
          type="text"
          id="pf-prob-title-${instanceId}"
          name="problem_title"
          class="pf-input"
          maxlength="75"
          placeholder="Briefly describe the problem"
        />
        <span id="pf-prob-title-err-${instanceId}" class="pf-error-text" role="alert"></span>
      </div>

      <div class="pf-field">
        <div class="pf-label-row">
          <label for="pf-prob-desc-${instanceId}" class="pf-label">
            Problem Description <span class="pf-required-star">*</span>
          </label>
          <span id="pf-prob-desc-count-${instanceId}" class="pf-counter">0 / 1,000 words</span>
        </div>
        <textarea
          id="pf-prob-desc-${instanceId}"
          name="problem_description"
          class="pf-textarea"
          rows="3"
          placeholder="Please describe your experience and what we could improve."
        ></textarea>
        <span id="pf-prob-desc-err-${instanceId}" class="pf-error-text" role="alert"></span>
      </div>
    </div>

    <!-- D. General Feedback (Optional for All Ratings) -->
    <div class="pf-field">
      <div class="pf-label-row">
        <label for="pf-comments-${instanceId}" class="pf-label">
          Additional Comments (Optional)
        </label>
        <span id="pf-comments-count-${instanceId}" class="pf-counter">0 / 1,000 words</span>
      </div>
      <textarea
        id="pf-comments-${instanceId}"
        name="additional_comments"
        class="pf-textarea"
        rows="3"
        placeholder="Share any suggestions or general comments about your visit..."
      ></textarea>
      <span id="pf-comments-err-${instanceId}" class="pf-error-text" role="alert"></span>
    </div>

    <!-- Pre-Submission Guidance & Status Banner -->
    <div class="pf-instruction-note">
      Choose how you would like to share your feedback. You can submit directly via Email (Web3Forms) to GJS Hospital, or prefill and review in WhatsApp.
    </div>

    <div id="pf-status-${instanceId}" class="pf-status-banner" role="status" aria-live="polite"></div>

    <!-- E. Submission Options -->
    <div class="pf-actions">
      <button type="button" id="pf-submit-wa-${instanceId}" class="pf-btn-whatsapp">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
        <span>Submit via WhatsApp</span>
      </button>
      <button type="button" id="pf-submit-email-${instanceId}" class="pf-btn-email">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
        <span>Submit via Email</span>
      </button>
    </div>
  `;

  let selectedRating = 0;
  let isSubmitting = false;

  const botcheckInput = wrapper.querySelector(`#pf-botcheck-${instanceId}`);
  const nameInput = wrapper.querySelector(`#pf-name-${instanceId}`);
  const nameErr = wrapper.querySelector(`#pf-name-err-${instanceId}`);
  const emailInput = wrapper.querySelector(`#pf-email-${instanceId}`);
  const emailErr = wrapper.querySelector(`#pf-email-err-${instanceId}`);
  const ratingWrap = wrapper.querySelector(`#pf-rating-wrap-${instanceId}`);
  const starBtns = Array.from(wrapper.querySelectorAll('.pf-star-btn'));
  const ratingBadge = wrapper.querySelector(`#pf-rating-badge-${instanceId}`);
  const ratingErr = wrapper.querySelector(`#pf-rating-err-${instanceId}`);

  const problemBox = wrapper.querySelector(`#pf-problem-box-${instanceId}`);
  const probTitleInput = wrapper.querySelector(`#pf-prob-title-${instanceId}`);
  const probTitleCount = wrapper.querySelector(`#pf-prob-title-count-${instanceId}`);
  const probTitleErr = wrapper.querySelector(`#pf-prob-title-err-${instanceId}`);

  const probDescInput = wrapper.querySelector(`#pf-prob-desc-${instanceId}`);
  const probDescCount = wrapper.querySelector(`#pf-prob-desc-count-${instanceId}`);
  const probDescErr = wrapper.querySelector(`#pf-prob-desc-err-${instanceId}`);

  const commentsInput = wrapper.querySelector(`#pf-comments-${instanceId}`);
  const commentsCount = wrapper.querySelector(`#pf-comments-count-${instanceId}`);
  const commentsErr = wrapper.querySelector(`#pf-comments-err-${instanceId}`);

  const statusBanner = wrapper.querySelector(`#pf-status-${instanceId}`);
  const submitWaBtn = wrapper.querySelector(`#pf-submit-wa-${instanceId}`);
  const submitEmailBtn = wrapper.querySelector(`#pf-submit-email-${instanceId}`);

  function showFieldError(inputEl, errEl, message) {
    if (inputEl) inputEl.classList.add('pf-invalid');
    if (errEl) {
      errEl.textContent = message;
      errEl.classList.add('visible');
    }
  }

  function clearFieldError(inputEl, errEl) {
    if (inputEl) inputEl.classList.remove('pf-invalid');
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.remove('visible');
    }
  }

  const PF_RATING_LABELS_TE = {
    1: 'చాలా అసంతృప్తిగా ఉంది',
    2: 'మెరుగుదల అవసరం',
    3: 'పర్వాలేదు',
    4: 'బాగుంది',
    5: 'అద్భుతమైన సేవలు'
  };

  function isTeluguActive() {
    return document.documentElement.lang === 'te' || (window.GJSTranslationEngine && window.GJSTranslationEngine.getCurrentLanguage() === 'te');
  }

  function setRating(rating) {
    selectedRating = rating;
    clearFieldError(ratingWrap, ratingErr);

    starBtns.forEach(btn => {
      const s = Number(btn.getAttribute('data-star'));
      const active = s <= rating;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(s === rating));
    });

    const isTe = isTeluguActive();
    const label = isTe ? PF_RATING_LABELS_TE[rating] : PF_RATING_LABELS[rating];
    ratingBadge.textContent = isTe
      ? `${rating} ${rating === 1 ? 'స్టార్' : 'స్టార్లు'} — ${label}`
      : `${rating} ${rating === 1 ? 'Star' : 'Stars'} — ${label}`;
    ratingBadge.className = 'pf-rating-badge ' + (rating <= 2 ? 'rating-low' : rating === 3 ? 'rating-mid' : 'rating-high');

    // Conditional Problem Section Logic
    if (rating === 1 || rating === 2) {
      problemBox.classList.remove('hidden');
      problemBox.setAttribute('aria-hidden', 'false');
    } else {
      problemBox.classList.add('hidden');
      problemBox.setAttribute('aria-hidden', 'true');
      clearFieldError(probTitleInput, probTitleErr);
      clearFieldError(probDescInput, probDescErr);
    }
  }

  // Star button interactions (click, hover preview, and keyboard arrow navigation)
  starBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      setRating(Number(btn.getAttribute('data-star')));
    });

    btn.addEventListener('mouseenter', () => {
      const hoverVal = Number(btn.getAttribute('data-star'));
      starBtns.forEach(b => {
        b.classList.toggle('is-hovered', Number(b.getAttribute('data-star')) <= hoverVal);
      });
    });

    btn.addEventListener('mouseleave', () => {
      starBtns.forEach(b => b.classList.remove('is-hovered'));
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        const nextIdx = Math.min(starBtns.length - 1, idx + 1);
        starBtns[nextIdx].focus();
        setRating(nextIdx + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        const prevIdx = Math.max(0, idx - 1);
        starBtns[prevIdx].focus();
        setRating(prevIdx + 1);
      }
    });
  });

  // Live validation & counters
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim().length > 0) {
      clearFieldError(nameInput, nameErr);
    }
  });

  emailInput.addEventListener('input', () => {
    const val = emailInput.value.trim();
    if (!val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      clearFieldError(emailInput, emailErr);
    }
  });

  probTitleInput.addEventListener('input', () => {
    if (probTitleInput.value.length > 75) {
      probTitleInput.value = probTitleInput.value.slice(0, 75);
    }
    const len = probTitleInput.value.length;
    probTitleCount.textContent = `${len}/75`;
    probTitleCount.classList.toggle('limit-reached', len >= 75);
    if (probTitleInput.value.trim().length > 0) {
      clearFieldError(probTitleInput, probTitleErr);
    }
  });

  probDescInput.addEventListener('input', () => {
    let words = countWords(probDescInput.value);
    if (words > 1000) {
      probDescInput.value = clampToWordLimit(probDescInput.value, 1000);
      words = countWords(probDescInput.value);
    }
    probDescCount.textContent = isTeluguActive() ? `${words.toLocaleString()} / 1,000 పదాలు` : `${words.toLocaleString()} / 1,000 words`;
    probDescCount.classList.toggle('limit-reached', words >= 1000);
    if (probDescInput.value.trim().length > 0) {
      clearFieldError(probDescInput, probDescErr);
    }
  });

  commentsInput.addEventListener('input', () => {
    let words = countWords(commentsInput.value);
    if (words > 1000) {
      commentsInput.value = clampToWordLimit(commentsInput.value, 1000);
      words = countWords(commentsInput.value);
    }
    commentsCount.textContent = isTeluguActive() ? `${words.toLocaleString()} / 1,000 పదాలు` : `${words.toLocaleString()} / 1,000 words`;
    commentsCount.classList.toggle('limit-reached', words >= 1000);
    clearFieldError(commentsInput, commentsErr);
  });

  function validateForm() {
    let valid = true;
    const isTe = isTeluguActive();
    statusBanner.className = 'pf-status-banner';
    statusBanner.textContent = '';

    const nameVal = nameInput.value.trim();
    if (!nameVal) {
      showFieldError(nameInput, nameErr, isTe ? 'దయచేసి మీ పేరు నమోదు చేయండి.' : 'Please enter your name.');
      valid = false;
    } else {
      clearFieldError(nameInput, nameErr);
    }

    const emailVal = emailInput.value.trim();
    if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      showFieldError(emailInput, emailErr, isTe ? 'దయచేసి సరైన ఈమెయిల్ చిరునామాను నమోదు చేయండి.' : 'Please enter a valid email address or leave blank.');
      valid = false;
    } else {
      clearFieldError(emailInput, emailErr);
    }

    if (!selectedRating || selectedRating < 1 || selectedRating > 5) {
      showFieldError(ratingWrap, ratingErr, isTe ? 'దయచేసి రేటింగ్ ఎంచుకోండి (1 నుండి 5 స్టార్లు).' : 'Please select an overall star rating (1 to 5 stars).');
      valid = false;
    } else {
      clearFieldError(ratingWrap, ratingErr);
    }

    let probTitleVal = '';
    let probDescVal = '';

    if (selectedRating === 1 || selectedRating === 2) {
      probTitleVal = probTitleInput.value.trim();
      probDescVal = probDescInput.value.trim();

      if (!probTitleVal) {
        showFieldError(probTitleInput, probTitleErr, isTe ? 'దయచేసి సమస్య శీర్షికను అందించండి.' : 'Please enter a brief problem title (required for 1-star and 2-star ratings).');
        valid = false;
      } else if (probTitleVal.length > 75) {
        showFieldError(probTitleInput, probTitleErr, isTe ? 'సమస్య శీర్షిక 75 అక్షరాలకు మించకూడదు.' : 'Problem title must not exceed 75 characters.');
        valid = false;
      } else {
        clearFieldError(probTitleInput, probTitleErr);
      }

      const descWords = countWords(probDescVal);
      if (!probDescVal) {
        showFieldError(probDescInput, probDescErr, isTe ? 'దయచేసి సమస్యను వివరించండి.' : 'Please describe the problem so we can improve (required for 1-star and 2-star ratings).');
        valid = false;
      } else if (descWords > 1000) {
        showFieldError(probDescInput, probDescErr, isTe ? 'సమస్య వివరణ 1,000 పదాలకు మించకూడదు.' : 'Problem description must not exceed 1,000 words.');
        valid = false;
      } else {
        clearFieldError(probDescInput, probDescErr);
      }
    }

    const commentsVal = commentsInput.value.trim();
    if (commentsVal && countWords(commentsVal) > 1000) {
      showFieldError(commentsInput, commentsErr, isTe ? 'అదనపు వ్యాఖ్యలు 1,000 పదాలకు మించకూడదు.' : 'Additional comments must not exceed 1,000 words.');
      valid = false;
    } else {
      clearFieldError(commentsInput, commentsErr);
    }

    if (!valid) return null;

    return {
      name: nameVal,
      email: emailVal,
      rating: selectedRating,
      // Explicitly pass empty strings for 3, 4, 5 stars so stale problem inputs are never included
      problemTitle: (selectedRating === 1 || selectedRating === 2) ? probTitleVal : '',
      problemDesc: (selectedRating === 1 || selectedRating === 2) ? probDescVal : '',
      comments: commentsVal
    };
  }

  async function handleSubmission(channel) {
    if (isSubmitting) return;
    const data = validateForm();
    if (!data) return;

    if (channel === 'whatsapp') {
      isSubmitting = true;
      submitWaBtn.disabled = true;
      submitEmailBtn.disabled = true;

      const message = buildPatientFeedbackMessage(data);

      const waUrl = `https://wa.me/${HOSPITAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.__lastFeedbackSubmission = { channel: 'whatsapp', success: true };
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      statusBanner.className = 'pf-status-banner visible pf-status-success';
      statusBanner.textContent = isTeluguActive()
        ? 'మీ అభిప్రాయ వివరాలతో వాట్సాప్ తెరవబడింది. దయచేసి పరిశీలించి వాట్సాప్‌లో పంపండి.'
        : 'WhatsApp has been opened with your prefilled feedback details. Please review and press Send in WhatsApp to complete your submission.';

      if (typeof options.onSubmitted === 'function') {
        options.onSubmitted('whatsapp', data);
      }

      setTimeout(() => {
        isSubmitting = false;
        submitWaBtn.disabled = false;
        submitEmailBtn.disabled = false;
      }, 900);
    } else if (channel === 'email') {
      // Check botcheck honeypot field
      if (botcheckInput && botcheckInput.checked) {
        return;
      }

      isSubmitting = true;
      submitWaBtn.disabled = true;
      submitEmailBtn.disabled = true;

      const isTe = isTeluguActive();
      const originalEmailBtnHtml = submitEmailBtn.innerHTML;
      submitEmailBtn.innerHTML = `
        <svg class="pf-spinner" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle><path d="M12 2a10 10 0 0 1 10 10"></path></svg>
        <span>${isTe ? 'పంపబడుతోంది...' : 'Sending...'}</span>
      `;

      statusBanner.className = 'pf-status-banner visible pf-status-loading';
      statusBanner.textContent = isTe
        ? 'మీ అభిప్రాయాన్ని జీజేఎస్ ఆసుపత్రికి పంపుతున్నాము...'
        : 'Preparing and sending your feedback to GJS Hospital...';

      const now = new Date();
      const formattedDateTime = now.toLocaleString('en-IN', {
        dateStyle: 'full',
        timeStyle: 'medium'
      });

      const ratingLabel = PF_RATING_LABELS[data.rating] || '';
      const overallRatingStr = `${data.rating} ${data.rating === 1 ? 'Star' : 'Stars'} — ${ratingLabel}`;
      const isProblem = (data.rating === 1 || data.rating === 2);
      const submissionSource = instanceId === 'contact' ? 'Contact Us' : 'Popup';

      // 1. Build Mailto Fallback Link directly to gjshospitalvizag@gmail.com
      const mailSubject = encodeURIComponent(`Patient Feedback – GJS Multi Speciality Hospital [${data.name}]`);
      const mailBodyText = 
        `GJS MULTI SPECIALTY HOSPITAL - PATIENT FEEDBACK\n` +
        `--------------------------------------------------\n` +
        `Patient Name: ${data.name}\n` +
        `Patient Email: ${data.email || 'Not provided'}\n` +
        `Overall Star Rating: ${overallRatingStr}\n` +
        (isProblem ? `Problem Title: ${data.problemTitle || '—'}\n` : '') +
        (isProblem ? `Problem Description: ${data.problemDesc || '—'}\n` : '') +
        `Additional Comments: ${data.comments || '—'}\n` +
        `Submission Source: ${submissionSource}\n` +
        `Date & Time: ${formattedDateTime}\n` +
        `--------------------------------------------------`;
      const mailtoUrl = `mailto:${HOSPITAL_CONTACT_EMAIL}?subject=${mailSubject}&body=${encodeURIComponent(mailBodyText)}`;

      // 2. Dispatch via Background Form POST to Web3Forms (bypasses CORS restrictions)
      try {
        let hiddenIframe = document.getElementById('gjs-web3forms-iframe');
        if (!hiddenIframe) {
          hiddenIframe = document.createElement('iframe');
          hiddenIframe.id = 'gjs-web3forms-iframe';
          hiddenIframe.name = 'gjs-web3forms-iframe';
          hiddenIframe.style.display = 'none';
          hiddenIframe.setAttribute('aria-hidden', 'true');
          document.body.appendChild(hiddenIframe);
        }

        const bgForm = document.createElement('form');
        bgForm.method = 'POST';
        bgForm.action = WEB3FORMS_ENDPOINT;
        bgForm.target = 'gjs-web3forms-iframe';
        bgForm.style.display = 'none';

        const formFields = {
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Patient Feedback – GJS Hospital (${data.name})`,
          from_name: 'GJS Multi Speciality Hospital',
          botcheck: '',
          'Patient Name': data.name,
          'Patient Email': data.email || '—',
          'Overall Star Rating': overallRatingStr,
          'Problem Title': isProblem ? (data.problemTitle || '—') : '—',
          'Problem Description': isProblem ? (data.problemDesc || '—') : '—',
          'Additional Feedback': (data.comments && data.comments.length > 0) ? data.comments : '—',
          'Submission Source': submissionSource,
          'Submission Date and Time': formattedDateTime
        };

        if (data.email) {
          formFields.email = data.email;
        }

        for (const [k, v] of Object.entries(formFields)) {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = k;
          input.value = v;
          bgForm.appendChild(input);
        }

        document.body.appendChild(bgForm);
        bgForm.submit();

        setTimeout(() => {
          if (bgForm.parentNode) bgForm.parentNode.removeChild(bgForm);
        }, 3000);
      } catch (postErr) {
        console.warn('Background form dispatch warning:', postErr);
      }

      // Also attempt standard fetch with a quick 2.5s AbortController timeout as additional delivery channel
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);

        fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: 'New Patient Feedback – GJS Multi Speciality Hospital',
            from_name: 'GJS Multi Speciality Hospital',
            'Patient Name': data.name,
            'Patient Email': data.email || '—',
            'Overall Star Rating': overallRatingStr,
            'Problem Title': isProblem ? (data.problemTitle || '—') : '—',
            'Problem Description': isProblem ? (data.problemDesc || '—') : '—',
            'Additional Feedback': data.comments || '—',
            'Submission Source': submissionSource,
            'Submission Date and Time': formattedDateTime
          }),
          signal: controller.signal
        }).then(() => clearTimeout(timeoutId)).catch(() => clearTimeout(timeoutId));
      } catch (fetchErr) {
        // Handled silently
      }

      // 3. Complete submission smoothly after 1.2s without keeping user in loading state
      setTimeout(() => {
        isSubmitting = false;

        statusBanner.className = 'pf-status-banner visible pf-status-success';
        statusBanner.innerHTML = isTe ? `
          <div class="flex items-start gap-2">
            <span style="font-size: 16px; line-height: 1;">✓</span>
            <div>
              <strong>ధన్యవాదాలు! మీ అభిప్రాయం జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్‌కు పంపబడింది.</strong>
              <div class="text-xs mt-1 text-emerald-800">
                మీ వివరాలు నమోదు చేయబడ్డాయి. మీరు <a href="${mailtoUrl}" class="underline font-bold hover:text-emerald-950">ఈమెయిల్ యాప్‌లో తెరవడానికి ఇక్కడ క్లిక్ చేయవచ్చు</a>.
              </div>
            </div>
          </div>
        ` : `
          <div class="flex items-start gap-2">
            <span style="font-size: 16px; line-height: 1;">✓</span>
            <div>
              <strong>Thank you! Your feedback has been sent to GJS Multi Speciality Hospital.</strong>
              <div class="text-xs mt-1 text-emerald-800">
                A copy has been recorded. You can also <a href="${mailtoUrl}" class="underline font-bold hover:text-emerald-950">click here to open directly in your email app</a>.
              </div>
            </div>
          </div>
        `;

        submitEmailBtn.innerHTML = `
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>${isTe ? 'అభిప్రాయం పంపబడింది' : 'Feedback Sent'}</span>
        `;
        submitEmailBtn.style.background = '#059669';
        submitEmailBtn.disabled = true;
        submitWaBtn.disabled = true;

        // Disable form inputs to prevent duplicate edits
        wrapper.querySelectorAll('input, textarea').forEach(el => {
          el.disabled = true;
        });

        // Trigger user's mail client as well if supported
        try {
          const mailLink = document.createElement('a');
          mailLink.href = mailtoUrl;
          mailLink.style.display = 'none';
          document.body.appendChild(mailLink);
          mailLink.click();
          setTimeout(() => { if (mailLink.parentNode) mailLink.parentNode.removeChild(mailLink); }, 1000);
        } catch (e) {}

        window.__lastFeedbackSubmission = {
          channel: 'email',
          mode: 'direct_and_web3forms',
          success: true
        };

        if (typeof options.onSubmitted === 'function') {
          options.onSubmitted('email', data);
        }

        if (instanceId === 'popup') {
          setTimeout(() => {
            const backdrop = document.getElementById('patient-feedback-backdrop');
            if (backdrop) {
              backdrop.classList.remove('open');
              backdrop.setAttribute('aria-hidden', 'true');
            }
          }, 3000);
        }
      }, 1200);
    }
  }

  submitWaBtn.addEventListener('click', () => handleSubmission('whatsapp'));
  submitEmailBtn.addEventListener('click', () => handleSubmission('email'));
  wrapper.addEventListener('submit', (e) => e.preventDefault());

  return wrapper;
}

function initPatientFeedbackSystem() {
  // Clear any legacy session-blocking flags so the recurring 2-minute timer works reliably
  try {
    sessionStorage.removeItem('gjs_pf_done');
    sessionStorage.removeItem('gjs_pf_dismissed');
  } catch (e) {}

  // 1. Mount Permanent Feedback Form on Contact Us page if #contact-feedback-mount is present
  const contactMount = document.getElementById('contact-feedback-mount');
  if (contactMount && !contactMount.hasChildNodes()) {
    const contactForm = createPatientFeedbackForm('contact');
    contactMount.appendChild(contactForm);
  }

  // 2. Create Automatic Feedback Popup Modal (#patient-feedback-backdrop & #patient-feedback-modal)
  if (document.getElementById('patient-feedback-backdrop')) return;

  const backdrop = document.createElement('div');
  backdrop.id = 'patient-feedback-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');

  const modal = document.createElement('div');
  modal.id = 'patient-feedback-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'pf-modal-heading');

  modal.innerHTML = `
    <div class="pf-modal-header">
      <div class="pf-modal-top-row">
        <span class="wa-hospital-badge">
          <span class="wa-hospital-badge-dot" aria-hidden="true"></span>
          <span>GJS Multi Speciality Hospital</span>
        </span>
        <button type="button" id="pf-modal-close" class="pf-modal-close" aria-label="Close patient feedback popup">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      <h2 id="pf-modal-heading" class="pf-modal-title">How Was Your Experience With GJS Hospital?</h2>
      <p class="pf-modal-subtitle">Your feedback helps us improve our care and services.</p>
    </div>
    <div id="pf-modal-body" class="pf-modal-body"></div>
  `;

  backdrop.appendChild(modal);
  document.body.appendChild(backdrop);

  const modalBody = modal.querySelector('#pf-modal-body');
  const closeBtn = modal.querySelector('#pf-modal-close');

  function resetPopupForm() {
    const form = modalBody.querySelector('.pf-form');
    if (!form) return;
    form.reset();
    form.querySelectorAll('input, textarea, button').forEach(el => {
      el.disabled = false;
    });
    form.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
    form.querySelectorAll('.pf-error-text').forEach(el => {
      el.textContent = '';
      el.classList.remove('visible');
    });
    form.querySelectorAll('.pf-star-btn').forEach(btn => btn.classList.remove('active'));
    const ratingValueInput = form.querySelector('[name="rating_value"]');
    if (ratingValueInput) ratingValueInput.value = '';
    const probBox = form.querySelector('.pf-problem-box');
    if (probBox) probBox.style.display = 'none';
    const banner = form.querySelector('.pf-status-banner');
    if (banner) {
      banner.className = 'pf-status-banner';
      banner.textContent = '';
      banner.style.display = 'none';
    }
    const emailBtn = form.querySelector('.pf-btn-email');
    if (emailBtn) {
      emailBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
        <span>Submit via Email</span>
      `;
    }
  }

  function openModal() {
    resetPopupForm();
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    // Reset timer to 0 so the next popup triggers in exactly 10 minutes
    activeMs = 0;
    setStoredActiveMs(0);
    lastTickTime = Date.now();
  }

  const popupForm = createPatientFeedbackForm('popup', {
    onSubmitted: () => {
      // Auto-close popup after showing success message and reset for next 10-minute cycle
      setTimeout(() => {
        closeModal();
      }, 2600);
    }
  });
  modalBody.appendChild(popupForm);

  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeModal();
  });

  // Clicking outside modal on backdrop closes popup and resets timer for next 10 minutes
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  // Escape key closes popup and resets timer for next 10 minutes
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      closeModal();
    }
  });

  // 3. Recurring 10-Minute Browsing Timer (Triggers every 600,000ms across site browsing)
  function getStoredActiveMs() {
    try {
      const raw = sessionStorage.getItem(PF_STORAGE_TIME_KEY);
      const parsed = parseInt(raw || '0', 10);
      return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    } catch (e) {
      return 0;
    }
  }

  function setStoredActiveMs(ms) {
    try {
      sessionStorage.setItem(PF_STORAGE_TIME_KEY, String(Math.floor(ms)));
    } catch (e) {}
  }

  let activeMs = getStoredActiveMs();
  let lastTickTime = Date.now();

  function checkAndTriggerPopup() {
    const now = Date.now();
    const delta = Math.max(0, Math.min(now - lastTickTime, 5000));
    lastTickTime = now;

    // Only count when modal is not already open
    if (!backdrop.classList.contains('open')) {
      activeMs += delta;
      setStoredActiveMs(activeMs);

      if (activeMs >= PF_ACTIVE_THRESHOLD_MS) {
        openModal();
        activeMs = 0;
        setStoredActiveMs(0);
      }
    } else {
      activeMs = 0;
      setStoredActiveMs(0);
    }
    return activeMs;
  }

  // Interval checks every second
  const tickInterval = setInterval(checkAndTriggerPopup, 1000);

  document.addEventListener('visibilitychange', () => {
    lastTickTime = Date.now();
    if (document.visibilityState === 'visible') {
      activeMs = getStoredActiveMs();
      checkAndTriggerPopup();
    }
  });

  window.addEventListener('pagehide', () => {
    setStoredActiveMs(activeMs);
  });

  window.addEventListener('beforeunload', () => {
    setStoredActiveMs(activeMs);
  });

  // Expose controlled API for inspection and testing
  window.GJSFeedbackSystem = {
    getActiveTimeMs: () => activeMs,
    getThresholdMs: () => PF_ACTIVE_THRESHOLD_MS,
    advanceActiveTimeMs: (msToAdd) => {
      activeMs += msToAdd;
      setStoredActiveMs(activeMs);
      lastTickTime = Date.now();
      if (activeMs >= PF_ACTIVE_THRESHOLD_MS && !backdrop.classList.contains('open')) {
        openModal();
        activeMs = 0;
        setStoredActiveMs(0);
      }
      return activeMs;
    },
    openModal,
    closeModal,
    isModalOpen: () => backdrop.classList.contains('open')
  };
}

// ---- DOCTOR POPUP: SLIDES IN FROM THE RIGHT EVERY 10 MINUTES ----
function initDoctorPopup() {
  if (window.__doctorPopupBound) return;
  window.__doctorPopupBound = true;

  const INTERVAL_MS = 10 * 60 * 1000;
  const VISIBLE_MS = 15000;
  const FIRST_DELAY_MS = 6000;
  const KEY = 'gjsDoctorPopupNext';
  let hideTimer = null;

  function removePopup() {
    const el = document.getElementById('doctor-popup');
    if (!el) return;
    el.classList.remove('show');
    el.classList.add('leaving');
    setTimeout(() => el.remove(), 700);
  }

  function showPopup() {
    if (document.getElementById('doctor-popup')) return;
    const el = document.createElement('aside');
    el.id = 'doctor-popup';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Meet our doctor');
    el.innerHTML = `
      <button type="button" class="doctor-popup-close" aria-label="Close doctor popup">&times;</button>
      <div class="doctor-popup-stage">
        <div class="doctor-popup-glow" aria-hidden="true"></div>
        <img src="assets/images/hospital/doctor-profile.jpg" alt="Dr. Abhilash Jain Bhansali" class="doctor-popup-img" />
      </div>
      <div class="doctor-popup-info">
        <div class="doctor-popup-name">Dr. Abhilash Jain Bhansali</div>
        <div class="doctor-popup-role">Consultant Physician and Geriatrician</div>
        <a href="tel:7981225781" class="doctor-popup-call">Call 7981225781</a>
      </div>`;
    if (window.GJSTranslationEngine && window.GJSTranslationEngine.getCurrentLanguage() === 'te') {
      window.GJSTranslationEngine.applyTelugu(el);
    }
    // Attached to <html> so seamless page swaps (body.innerHTML) never remove it
    document.documentElement.appendChild(el);
    el.querySelector('.doctor-popup-close').addEventListener('click', () => {
      clearTimeout(hideTimer);
      removePopup();
    });
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
    clearTimeout(hideTimer);
    hideTimer = setTimeout(removePopup, VISIBLE_MS);
  }

  // Next-show time persists across reloads so the 3-minute cycle is never reset
  function getNext() {
    let n = parseInt(sessionStorage.getItem(KEY) || '0', 10);
    if (!n) { n = Date.now() + FIRST_DELAY_MS; sessionStorage.setItem(KEY, String(n)); }
    return n;
  }
  setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    if (Date.now() >= getNext()) {
      showPopup();
      sessionStorage.setItem(KEY, String(Date.now() + INTERVAL_MS));
    }
  }, 1000);

  window.GJSDoctorPopup = { show: showPopup, hide: removePopup, intervalMs: INTERVAL_MS };
}
document.addEventListener('DOMContentLoaded', initDoctorPopup);


