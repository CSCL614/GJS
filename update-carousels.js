const fs = require('fs');
const path = require('path');
const ROOT = __dirname;

const facilities = [
  {
    num: '01',
    title: '50-Bed Inpatient Services',
    desc: 'Comprehensive inpatient accommodation spanning suite rooms, single rooms, general wards, and sharing wards under attentive 24/7 care.',
    img: 'assets/images/facilities/inpatient-beds.jpg',
    icon: 'bed',
    link: 'facilities.html#inpatient'
  },
  {
    num: '02',
    title: '24/7 Emergency Services',
    desc: 'Continuous casualty and trauma intervention backed by dedicated critical care specialists and emergency response equipment.',
    img: 'assets/images/facilities/emergency.jpg',
    icon: 'shield-alert',
    isEmergency: true,
    link: 'facilities.html#emergency'
  },
  {
    num: '03',
    title: 'Intensive Care Unit (ICU)',
    desc: 'Multi-parameter cardiac monitoring, ventilators, central oxygen, and continuous critical care supervision.',
    img: 'assets/images/facilities/icu.jpg',
    icon: 'activity',
    isEmergency: true,
    link: 'facilities.html#icu'
  },
  {
    num: '04',
    title: 'Executive Suite Rooms',
    desc: 'Spacious air-conditioned private suites designed with companion amenities for dignified, stress-free recovery.',
    img: 'assets/images/facilities/suite-room.jpg',
    icon: 'home',
    link: 'facilities.html#suite'
  },
  {
    num: '05',
    title: 'Single Private Rooms',
    desc: 'Dedicated single recovery rooms ensuring quiet, focused patient healing with individualized nursing.',
    img: 'assets/images/facilities/single-room.jpg',
    icon: 'user',
    link: 'facilities.html#single'
  },
  {
    num: '06',
    title: 'General Wards',
    desc: 'Clean, well-ventilated, hygienic general inpatient wards maintained to high clinical and infection-control standards.',
    img: 'assets/images/facilities/general-ward.jpg',
    icon: 'users',
    link: 'facilities.html#general'
  },
  {
    num: '07',
    title: 'Sharing Wards',
    desc: 'Comfortable twin-sharing rooms providing an optimal balance of cost-efficiency, privacy, and clinical care.',
    img: 'assets/images/facilities/sharing-ward.jpg',
    icon: 'users-2',
    link: 'facilities.html#sharing'
  },
  {
    num: '08',
    title: '24/7 In-House Pharmacy',
    desc: 'Round-the-clock dispensary providing verified medications, life-saving injectables, and surgical supplies.',
    img: 'assets/images/facilities/pharmacy.jpg',
    icon: 'pill',
    link: 'facilities.html#pharmacy'
  },
  {
    num: '09',
    title: 'Clinical Laboratory Services',
    desc: 'Full-spectrum pathology, clinical biochemistry, and microbiology delivering rapid, precise investigation reports.',
    img: 'assets/images/facilities/laboratory.jpg',
    icon: 'flask-conical',
    link: 'facilities.html#lab'
  },
  {
    num: '10',
    title: 'Diagnostic ECG',
    desc: 'Multi-lead electrocardiogram diagnostics facilitating rapid bedside cardiac evaluation and rhythm monitoring.',
    img: 'assets/images/facilities/ecg.jpg',
    icon: 'heart-pulse',
    link: 'facilities.html#ecg'
  },
  {
    num: '11',
    title: 'Ultrasound Sonography',
    desc: 'High-resolution sonography for abdominal, pelvic, vascular, obstetrical, and superficial tissue imaging.',
    img: 'assets/images/facilities/ultrasound.jpg',
    icon: 'scan',
    link: 'facilities.html#ultrasound'
  },
  {
    num: '12',
    title: 'Operation Theatre & Laparoscopy',
    desc: 'Sterile surgical theatre equipped with modern laparoscopy stacks for minimally invasive and general surgeries.',
    img: 'assets/images/facilities/operation-theatre.jpg',
    icon: 'scissors',
    link: 'facilities.html#ot'
  },
  {
    num: '13',
    title: 'Experienced Nursing Staff',
    desc: 'Compassionate, qualified nursing professionals providing round-the-clock bedside assistance and patient monitoring.',
    img: 'assets/images/facilities/nursing.jpg',
    icon: 'stethoscope',
    link: 'facilities.html#nursing'
  },
  {
    num: '14',
    title: '24-Hour Ambulance',
    desc: 'Emergency patient transit vehicle equipped with life-support equipment, oxygen, and emergency medical personnel.',
    img: 'assets/images/facilities/ambulance.jpg',
    icon: 'truck',
    isEmergency: true,
    link: 'facilities.html#ambulance'
  },
  {
    num: '15',
    title: 'Child & Adult Vaccination',
    desc: 'Complete immunization programs for infants, children, adults, and international travelers per medical guidelines.',
    img: 'assets/images/facilities/vaccination.jpg',
    icon: 'syringe',
    link: 'facilities.html#vaccination'
  }
];

const specialities = [
  {
    num: '01',
    title: 'General Medicine',
    desc: 'Primary healthcare, diagnosis of acute and chronic illnesses, lifestyle disease control, and adult preventive care.',
    img: 'assets/images/specialities/general-medicine.jpg',
    icon: 'stethoscope',
    link: 'specialities.html'
  },
  {
    num: '02',
    title: 'General & Laparoscopic Surgery',
    desc: 'Minimally invasive keyhole procedures and general surgeries in an advanced sterile theatre for faster recovery.',
    img: 'assets/images/specialities/laparoscopic-surgery.jpg',
    icon: 'scissors',
    link: 'specialities.html'
  },
  {
    num: '03',
    title: 'Gynaecology & Obstetrics',
    desc: 'Comprehensive women’s health, antenatal care, obstetric management, and treatment of gynecological conditions.',
    img: 'assets/images/specialities/gynaecology-obstetrics.jpg',
    icon: 'heart',
    link: 'specialities.html'
  },
  {
    num: '04',
    title: 'Pediatrics & Child Care',
    desc: 'Specialized medical care for newborns, infants, children, and adolescents, including development checks.',
    img: 'assets/images/specialities/pediatrics.jpg',
    icon: 'baby',
    link: 'specialities.html'
  },
  {
    num: '05',
    title: 'Orthopaedics & Joint Care',
    desc: 'Diagnosis and care of musculoskeletal conditions, fractures, joint pain, spine health, and mobility rehabilitation.',
    img: 'assets/images/specialities/orthopaedics.jpg',
    icon: 'bone',
    link: 'specialities.html'
  },
  {
    num: '06',
    title: 'Pulmonology & Chest Medicine',
    desc: 'Management of respiratory disorders, asthma, chronic bronchitis, allergies, pneumonia, and lung wellness.',
    img: 'assets/images/specialities/pulmonology.jpg',
    icon: 'wind',
    link: 'specialities.html'
  },
  {
    num: '07',
    title: 'ENT (Ear, Nose & Throat)',
    desc: 'Specialized evaluation of sinusitis, hearing disorders, allergic rhinitis, throat infections, and tonsil ailments.',
    img: 'assets/images/specialities/ent.jpg',
    icon: 'ear',
    link: 'specialities.html'
  },
  {
    num: '08',
    title: 'Ophthalmology & Eye Care',
    desc: 'Comprehensive eye consultations, visual acuity checks, cataract screenings, eye trauma, and ocular health.',
    img: 'assets/images/specialities/ophthalmology.jpg',
    icon: 'eye',
    link: 'specialities.html'
  },
  {
    num: '09',
    title: 'Nephrology & Renal Care',
    desc: 'Kidney disease evaluations, proteinuria, fluid management, hypertension control, and renal consultations.',
    img: 'assets/images/specialities/nephrology.jpg',
    icon: 'droplet',
    link: 'specialities.html'
  },
  {
    num: '10',
    title: 'Cardiology & Heart Health',
    desc: 'Cardiovascular consultations, hypertension management, diagnostic ECG investigations, and preventive heart care.',
    img: 'assets/images/specialities/cardiology.jpg',
    icon: 'heart-pulse',
    link: 'specialities.html'
  },
  {
    num: '11',
    title: 'Neurology & Nerve Health',
    desc: 'Expert care for chronic headaches, neuropathy, vertigo, seizure disorders, and nervous system consultations.',
    img: 'assets/images/specialities/neurology.jpg',
    icon: 'brain',
    link: 'specialities.html'
  },
  {
    num: '12',
    title: 'Urology & Bladder Care',
    desc: 'Care for urinary tract infections, kidney stones, prostate health, and urinary incontinence.',
    img: 'assets/images/specialities/urology.jpg',
    icon: 'shield',
    link: 'specialities.html'
  },
  {
    num: '13',
    title: 'Gastroenterology & Digestive Health',
    desc: 'Diagnosis of digestive disorders, acid reflux, peptic ulcers, liver wellness, and irritable bowel care.',
    img: 'assets/images/specialities/gastroenterology.jpg',
    icon: 'utensils',
    link: 'specialities.html'
  },
  {
    num: '14',
    title: 'Geriatrics (Elderly Care)',
    desc: 'Holistic healthcare for seniors addressing age-related multi-morbidity, mobility, and preventive longevity.',
    img: 'assets/images/specialities/geriatrics.jpg',
    icon: 'smile',
    link: 'specialities.html'
  },
  {
    num: '15',
    title: 'Endocrinology & Diabetes',
    desc: 'Specialized management of Type 1 & 2 diabetes, thyroid disorders, and metabolic health.',
    img: 'assets/images/specialities/endocrinology-diabetes.jpg',
    icon: 'activity',
    link: 'specialities.html'
  }
];

function generateSlideHtml(item) {
  const badgeClass = item.isEmergency ? 'circular-avatar-badge emergency-badge' : 'circular-avatar-badge';
  return `        <div class="circular-carousel-slide">
          <div class="circular-card group">
            <div class="circular-avatar-wrap">
              <img src="${item.img}" alt="${item.title} at GJS Multi Specialty Hospital" width="104" height="104" class="circular-avatar-img" />
              <span class="${badgeClass}" aria-hidden="true">
                <i data-lucide="${item.icon}" class="w-4 h-4"></i>
              </span>
            </div>
            <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug group-hover:text-blue-700 transition-colors">
              ${item.title}
            </h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 flex-1">
              ${item.desc}
            </p>
            <a href="${item.link}" class="text-xs font-bold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1.5 pt-3 border-t border-slate-100 w-full justify-center">
              <span>Explore Details</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>`;
}

function generateFacilitiesSectionHtml() {
  const slidesHtml = facilities.map(f => generateSlideHtml(f)).join('\n');
  return `  <!-- ===================== FACILITIES AT A GLANCE (CIRCULAR CAROUSEL) ===================== -->
  <section class="section-padding bg-white border-b border-slate-200" id="facilities">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div class="section-tag mb-2">Hospital Infrastructure</div>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Facilities at a Glance</h2>
          <p class="text-slate-600 text-sm sm:text-base mt-2 max-w-xl">
            Explore our hospital facilities in an interactive rotating showcase with automatic shifting.
          </p>
        </div>
        <div class="flex items-center gap-3 self-end sm:self-auto">
          <button id="facilities-prev" class="carousel-nav-btn" aria-label="Previous Facility">
            <i data-lucide="chevron-left" class="w-5 h-5"></i>
          </button>
          <button id="facilities-next" class="carousel-nav-btn" aria-label="Next Facility">
            <i data-lucide="chevron-right" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Circular Carousel Container -->
      <div id="facilities-carousel-wrapper" class="circular-carousel-wrapper" aria-label="Hospital Facilities Carousel">
        <div id="facilities-track" class="circular-carousel-track">
${slidesHtml}
        </div>
      </div>

      <div class="text-center mt-6">
        <a href="facilities.html" class="btn-primary text-sm py-2.5 px-6 shadow-md shadow-blue-700/20">
          <span>View All Facilities Details</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    </div>
  </section>`;
}

function generateSpecialitiesSectionHtml() {
  const slidesHtml = specialities.map(s => generateSlideHtml(s)).join('\n');
  return `  <!-- ===================== FEATURED SPECIALITIES (CIRCULAR CAROUSEL) ===================== -->
  <section class="section-padding bg-slate-50 border-b border-slate-200" id="specialities">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div class="section-tag mb-2">Departments & Clinical Care</div>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Medical Specialities</h2>
          <p class="text-slate-600 text-sm sm:text-base mt-2 max-w-xl">
            Multi-disciplinary medical care across diagnostic, surgical, and therapeutic specialities.
          </p>
        </div>
        <div class="flex items-center gap-3 self-end sm:self-auto">
          <button id="specialities-prev" class="carousel-nav-btn" aria-label="Previous Speciality">
            <i data-lucide="chevron-left" class="w-5 h-5"></i>
          </button>
          <button id="specialities-next" class="carousel-nav-btn" aria-label="Next Speciality">
            <i data-lucide="chevron-right" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Circular Carousel Container -->
      <div id="specialities-carousel-wrapper" class="circular-carousel-wrapper" aria-label="Medical Specialities Carousel">
        <div id="specialities-track" class="circular-carousel-track">
${slidesHtml}
        </div>
      </div>

      <div class="text-center mt-6">
        <a href="specialities.html" class="btn-primary text-sm py-2.5 px-6 shadow-md shadow-blue-700/20">
          <span>Explore All Medical Specialities</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    </div>
  </section>`;
}

// Now update index.html
const indexPath = path.join(ROOT, 'index.html');
let indexContent = fs.readFileSync(indexPath, 'utf8');

// 1. Remove old Facilities section
// 2. Remove old Specialities section
// 3. Place Facilities section, then Specialities section directly following Hero section!

// Match Hero section end: </header>
const heroEndRegex = /<\/header>\s*(?:<!-- ===================== FACILITIES[\s\S]*?<\/section>)?/;

// Extract About Hospital section
const aboutRegex = /<!-- ===================== ABOUT THE HOSPITAL ===================== -->[\s\S]*?<!-- ===================== DOCTOR INTRODUCTION ===================== -->[\s\S]*?<\/section>/;
const aboutMatch = indexContent.match(aboutRegex);
if (!aboutMatch) {
  console.error('Could not find About / Doctor section in index.html');
  process.exit(1);
}
const aboutSectionHtml = aboutMatch[0];

// Extract Gallery section
const galleryRegex = /<!-- ===================== GALLERY PREVIEW ===================== -->[\s\S]*?<\/section>/;
const galleryMatch = indexContent.match(galleryRegex);
if (!galleryMatch) {
  console.error('Could not find Gallery section in index.html');
  process.exit(1);
}
const gallerySectionHtml = galleryMatch[0];

// Extract Enquiry section & rest
const enquiryRegex = /<!-- ===================== APPOINTMENT ENQUIRY CTA & CONTACT ===================== -->[\s\S]*$/;
const enquiryMatch = indexContent.match(enquiryRegex);
if (!enquiryMatch) {
  console.error('Could not find Enquiry section in index.html');
  process.exit(1);
}
const enquirySectionHtml = enquiryMatch[0];

// Extract Top part up to </header>
const heroEndIdx = indexContent.indexOf('</header>');
const topHtml = indexContent.substring(0, heroEndIdx + '</header>'.length);

const newIndexContent = `${topHtml}

${generateFacilitiesSectionHtml()}

${generateSpecialitiesSectionHtml()}

  ${aboutSectionHtml}

  ${gallerySectionHtml}

  ${enquirySectionHtml}`;

fs.writeFileSync(indexPath, newIndexContent, 'utf8');
console.log('[OK] index.html updated successfully with Facilities circular carousel, followed by Specialities circular carousel!');
