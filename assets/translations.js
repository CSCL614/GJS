/**
 * GJS Multi Specialty Hospital - Bilingual Translation System (English ↔ Telugu)
 * Madhurawada, Visakhapatnam, Andhra Pradesh
 *
 * Implements full instant bilingual translation across every page, route, and dynamic component.
 * Preserves user preference in localStorage without page reload.
 */

(function () {
  'use strict';

  // ==========================================
  // 1. DYNAMIC COMPONENT TRANSLATIONS
  // ==========================================
  const DYNAMIC_TRANSLATIONS = {
    en: {
      siteTitle: "GJS Multi Specialty Hospital | Trusted Healthcare, Close to Home | Madhurawada, Visakhapatnam",
      metaDesc: "GJS Multi Specialty Hospital in Madhurawada, Visakhapatnam provides 50-bed inpatient care, 24/7 emergency, ICU, advanced operation theatre with laparoscopy, 24/7 pharmacy, laboratory, and comprehensive medical specialities.",
      brandTitle: "GJS Multi Specialty Hospital",
      brandSubtitle: "Madhurawada, Visakhapatnam",
      langName: "English",
      emergencyTop: "24/7 Emergency:",
      addressTop: "MIG-223, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam - 530041",
      nav: {
        home: "Home",
        about: "About",
        aboutHospital: "About Hospital",
        facilities: "Facilities",
        facilities15: "Facilities",
        specialities: "Specialities",
        specialities15: "Specialities",
        gallery: "Gallery",
        photoGallery: "Photo Gallery",
        blog: "Blog",
        healthBlog: "Health Blog",
        contact: "Contact Us",
        contactDirections: "Contact & Directions",
        callHospital: "Call Hospital",
        bookAppointmentEnquiry: "Book Appointment / Enquiry"
      },
      quickbar: {
        emergency: "24/7 Emergency: 7981225781",
        enquiry: "Enquiry"
      },
      whatsapp: {
        tooltip: "WhatsApp Quick Enquiry",
        headerBadge: "GJS Multi Speciality Hospital",
        title: "How can we assist you?",
        subtitle: "Select an option below and our team will be happy to help you.",
        customLabel: "Write Your Own Message",
        placeholder: "Type your question or message here...",
        charCount: "{count} / 500",
        sendBtn: "Send",
        safetyNotice: "<strong>Patient Safety Notice:</strong> For medical emergencies, please contact the hospital directly. WhatsApp messages may not receive an immediate response. (<a href=\"tel:7981225781\" class=\"underline font-bold text-red-800\">Call 7981225781</a>)",
        options: [
          {
            id: 'book-appointment',
            title: 'Book an Appointment',
            description: 'Schedule your doctor consultation.',
            message: 'Hello GJS Hospital, I would like to book an appointment with a doctor. Please share the available timings and appointment details.'
          },
          {
            id: 'doctor-availability',
            title: 'Doctor Availability',
            description: 'Check doctors and consultation timings.',
            message: 'Hello GJS Hospital, I would like to know which doctors and specialists are available today. Please share the consultation timings.'
          },
          {
            id: 'specialities-treatments',
            title: 'Specialities & Treatments',
            description: 'Explore medical departments and treatments.',
            message: 'Hello GJS Hospital, I would like to know more about your medical specialities and the treatments available at your hospital.'
          },
          {
            id: 'hospital-facilities',
            title: 'Hospital Facilities',
            description: 'Rooms, ICU and patient care services.',
            message: 'Hello GJS Hospital, I would like to know about your hospital facilities, room availability, ICU and other patient care services.'
          },
          {
            id: 'general-enquiry',
            title: 'General Enquiry',
            description: 'Ask questions about hospital services.',
            message: 'Hello GJS Hospital, I have an enquiry regarding your hospital services. Could someone from your team please assist me?'
          }
        ]
      },
      feedback: {
        title: "Patient Feedback",
        subtitle: "Help us improve our clinical services",
        nameLabel: "Patient Name",
        namePlaceholder: "Enter your name",
        emailLabel: "Patient Email",
        emailOptional: "(Optional)",
        emailPlaceholder: "Enter your email to receive updates",
        experienceLabel: "Overall Experience",
        selectRating: "Select a rating",
        ratingLabels: {
          1: "Terrible",
          2: "Poor",
          3: "Average",
          4: "Good",
          5: "Excellent"
        },
        problemHeading: "What went wrong?",
        problemTitleLabel: "Problem Title",
        problemTitlePlaceholder: "Brief title of the issue",
        problemDescLabel: "Problem Description",
        problemDescPlaceholder: "Please describe what happened (minimum 5 words)",
        commentsLabel: "Additional Comments",
        commentsPlaceholder: "Share suggestions or compliments (optional)",
        submitEmail: "Submit via Email",
        submitWa: "Submit via WhatsApp",
        successMsg: "Thank you for your valuable feedback! We appreciate your response.",
        validation: {
          nameRequired: "Please enter your name.",
          emailInvalid: "Please enter a valid email address.",
          ratingRequired: "Please select a rating.",
          probTitleRequired: "Please provide a brief problem title.",
          probDescMinWords: "Please write at least 5 words explaining the issue."
        }
      },
      doctorPopup: {
        name: "Dr. Abhilash Jain Bhansali",
        role: "Consultant Physician and Geriatrician",
        spec: "Specialist in Diabetes & Hormone Disease",
        call: "Call 7981225781"
      },
      preloader: {
        initializing: "Initializing Clinical Portal…",
        connectingTo: "Connecting to {page}…"
      },
      forms: {
        name: "Patient Name",
        phone: "Phone Number",
        email: "Email Address",
        dept: "Preferred Department",
        selectDept: "Select Department",
        date: "Appointment Date",
        message: "Message / Health Query",
        submit: "Submit Appointment Enquiry",
        submitting: "Submitting Enquiry…",
        success: "Thank you! Your enquiry has been received. Our team will contact you shortly."
      }
    },
    te: {
      siteTitle: "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్ | నమ్మకమైన వైద్య సేవలు, మీ చెంతనే | మధురవాడ, విశాఖపట్నం",
      metaDesc: "విశాఖపట్నం, మధురవాడలోని GJS మల్టీ స్పెషాలిటీ హాస్పిటల్ 50 పడకల ఇన్‌పేషెంట్ కేర్, 24/7 ఎమర్జెన్సీ, ఐసీయూ, లాపరోస్కోపీతో కూడిన అత్యాధునిక ఆపరేషన్ థియేటర్, 24/7 ఫార్మసీ, ల్యాబ్ మరియు ప్రత్యేక వైద్య విభాగాలను అందిస్తుంది.",
      brandTitle: "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్",
      brandSubtitle: "మధురవాడ, విశాఖపట్నం",
      langName: "తెలుగు",
      emergencyTop: "24/7 అత్యవసర విభాగం:",
      addressTop: "MIG-223, మిథిలాపురి వుడా కాలనీ, మధురవాడ, విశాఖపట్నం - 530041",
      nav: {
        home: "హోమ్",
        about: "మా గురించి",
        aboutHospital: "ఆసుపత్రి గురించి",
        facilities: "సదుపాయాలు",
        facilities15: "సదుపాయాలు",
        specialities: "ప్రత్యేక విభాగాలు",
        specialities15: "ప్రత్యేక విభాగాలు",
        gallery: "గ్యాలరీ",
        photoGallery: "ఫొటో గ్యాలరీ",
        blog: "బ్లాగ్",
        healthBlog: "ఆరోగ్య బ్లాగ్",
        contact: "మమ్మల్ని సంప్రదించండి",
        contactDirections: "సంప్రదించండి & మార్గం",
        callHospital: "హాస్పిటల్‌కు కాల్ చేయండి",
        bookAppointmentEnquiry: "అపాయింట్‌మెంట్ బుకింగ్ / విచారణ"
      },
      quickbar: {
        emergency: "24/7 అత్యవసర సేవలు: 7981225781",
        enquiry: "విచారణ"
      },
      whatsapp: {
        tooltip: "వాట్సాప్ తక్షణ విచారణ",
        headerBadge: "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్",
        title: "మేము మీకు ఎలా సహాయపడగలము?",
        subtitle: "క్రింది వాటిలో ఒక ఆప్షన్‌ను ఎంచుకోండి, మా బృందం మీకు తక్షణమే సహాయం చేస్తుంది.",
        customLabel: "మీ స్వంత సందేశాన్ని వ్రాయండి",
        placeholder: "మీ ప్రశ్న లేదా సందేశాన్ని ఇక్కడ టైప్ చేయండి...",
        charCount: "{count} / 500",
        sendBtn: "పంపండి",
        safetyNotice: "<strong>రోగుల భద్రతా గమనిక:</strong> అత్యవసర వైద్య పరిస్థితులలో దయచేసి నేరుగా ఆసుపత్రికి ఫోన్ చేయండి. వాట్సాప్ సందేశాలకు తక్షణ ప్రత్యుత్తరం లభించకపోవచ్చు. (<a href=\"tel:7981225781\" class=\"underline font-bold text-red-800\">కాల్: 7981225781</a>)",
        options: [
          {
            id: 'book-appointment',
            title: 'అపాయింట్‌మెంట్ బుకింగ్',
            description: 'డాక్టర్ కన్సల్టేషన్ కోసం సమయం నమోదు చేసుకోండి.',
            message: 'నమస్కారం GJS హాస్పిటల్, నేను డాక్టర్ అపాయింట్‌మెంట్ బుక్ చేసుకోవాలనుకుంటున్నాను. అందుబాటులో ఉన్న సమయాలు మరియు వివరాలను తెలియజేయగలరు.'
          },
          {
            id: 'doctor-availability',
            title: 'డాక్టర్ల లభ్యత వివరాలు',
            description: 'డాక్టర్లు మరియు సంప్రదింపుల సమయాలు తెలుసుకోండి.',
            message: 'నమస్కారం GJS హాస్పిటల్, ఈ రోజు ఏ డాక్టర్లు మరియు స్పెషలిస్టులు అందుబాటులో ఉన్నారో మరియు వారి సంప్రదింపుల సమయాలను తెలియజేయగలరు.'
          },
          {
            id: 'specialities-treatments',
            title: 'ప్రత్యేక విభాగాలు & చికిత్సలు',
            description: 'వైద్య విభాగాలు మరియు అందుబాటులో ఉన్న చికిత్సల వివరాలు.',
            message: 'నమస్కారం GJS హాస్పిటల్, మీ ఆసుపత్రిలోని ప్రత్యేక వైద్య విభాగాలు మరియు చికిత్సల గురించి మరింత సమాచారం తెలుసుకోవాలనుకుంటున్నాను.'
          },
          {
            id: 'hospital-facilities',
            title: 'ఆసుపత్రి సదుపాయాలు',
            description: 'గదులు, ఐసీయూ మరియు రోగుల సంరక్షణ సేవలు.',
            message: 'నమస్కారం GJS హాస్పిటల్, మీ ఆసుపత్రిలో గదుల లభ్యత, ఐసీయూ మరియు ఇతర రోగి సంరక్షణ సదుపాయాల గురించి వివరాలు తెలియజేయండి.'
          },
          {
            id: 'general-enquiry',
            title: 'సాధారణ విచారణ',
            description: 'ఆసుపత్రి సేవలకు సంబంధించిన సందేహాలు అడగండి.',
            message: 'నమస్కారం GJS హాస్పిటల్, మీ ఆసుపత్రి సేవల గురించి నాకు కొన్ని వివరాలు కావాలి. మీ బృందం నుండి ఎవరైనా సహాయం చేయగలరా?'
          }
        ]
      },
      feedback: {
        title: "రోగుల అభిప్రాయం",
        subtitle: "మా వైద్య సేవలను మరింత మెరుగుపరచడంలో సహాయపడండి",
        nameLabel: "రోగి పేరు",
        namePlaceholder: "మీ పేరు నమోదు చేయండి",
        emailLabel: "రోగి ఈమెయిల్",
        emailOptional: "(ఐచ్ఛికం)",
        emailPlaceholder: "అప్‌డేట్‌ల కోసం మీ ఈమెయిల్ నమోదు చేయండి",
        experienceLabel: "మీ మొత్తం అనుభవం",
        selectRating: "రేటింగ్ ఎంచుకోండి",
        ratingLabels: {
          1: "చాలా అసంతృప్తిగా ఉంది",
          2: "బాగా లేదు",
          3: "పర్వాలేదు",
          4: "బాగుంది",
          5: "అద్భుతమైన సేవలు"
        },
        problemHeading: "ఎక్కడ సమస్య ఎదురైంది?",
        problemTitleLabel: "సమస్య శీర్షిక",
        problemTitlePlaceholder: "సమస్య యొక్క సంక్షిప్త శీర్షిక",
        problemDescLabel: "సమస్య వివరణ",
        problemDescPlaceholder: "దయచేసి ఏమి జరిగిందో వివరించండి (కనీసం 5 పదాలు)",
        commentsLabel: "అదనపు సూచనలు / వ్యాఖ్యలు",
        commentsPlaceholder: "మీ సలహాలు లేదా అభినందనలు తెలియజేయండి (ఐచ్ఛికం)",
        submitEmail: "ఈమెయిల్ ద్వారా పంపండి",
        submitWa: "వాట్సాప్ ద్వారా పంపండి",
        successMsg: "మీ విలువైన అభిప్రాయానికి ధన్యవాదాలు! మేము మీ స్పందనను గౌరవిస్తాము.",
        validation: {
          nameRequired: "దయచేసి మీ పేరు నమోదు చేయండి.",
          emailInvalid: "దయచేసి సరైన ఈమెయిల్ చిరునామాను నమోదు చేయండి.",
          ratingRequired: "దయచేసి రేటింగ్ ఎంచుకోండి.",
          probTitleRequired: "దయచేసి సమస్య శీర్షికను అందించండి.",
          probDescMinWords: "దయచేసి సమస్యను వివరిస్తూ కనీసం 5 పదాలు వ్రాయండి."
        }
      },
      doctorPopup: {
        name: "డాక్టర్ అభిలాష్ జైన్ భన్సాలీ",
        role: "కన్సల్టెంట్ ఫిజీషియన్ & జెరియాట్రిషియన్",
        spec: "మధుమేహం & హార్మోన్ల వ్యాధుల నిపుణులు",
        call: "కాల్ చేయండి: 7981225781"
      },
      preloader: {
        initializing: "క్లినికల్ పోర్టల్ ప్రారంభమవుతోంది…",
        connectingTo: "{page} కు కనెక్ట్ అవుతోంది…"
      },
      forms: {
        name: "రోగి పేరు",
        phone: "ఫోన్ నంబర్",
        email: "ఈమెయిల్ చిరునామా",
        dept: "కావాల్సిన వైద్య విభాగం",
        selectDept: "విభాగాన్ని ఎంచుకోండి",
        date: "అపాయింట్‌మెంట్ తేదీ",
        message: "సందేశం / ఆరోగ్య సమస్య వివరాలు",
        submit: "అపాయింట్‌మెంట్ విచారణను సమర్పించండి",
        submitting: "విచారణ సమర్పించబడుతోంది…",
        success: "ధన్యవాదాలు! మీ విచారణ స్వీకరించబడింది. మా బృందం త్వరలోనే మిమ్మల్ని సంప్రదిస్తుంది."
      }
    }
  };

  // ==========================================
  // 2. PHRASE MAPPINGS (ENGLISH -> TELUGU)
  // ==========================================
  const PHRASES = [
    // Dedicated Doctors Page & 16 Speciality Divisions Directory (100% Telugu Coverage)
    ["Doctors", "వైద్యులు"],
    ["Founder & Chief Physician", "వ్యవస్థాపకులు & ప్రధాన వైద్యులు"],
    ["Our Doctors", "మా వైద్యులు"],
    ["Our Specialist Doctors", "మా నిపుణులైన వైద్యులు"],
    ["GJS Multi Speciality Hospital • Specialist Doctors Directory", "జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్ • నిపుణులైన వైద్యుల డైరెక్టరీ"],
    ["Meet our team of senior physicians, super-specialists, and surgeons across our medical and surgical specialities at GJS Multi Specialty Hospital, Madhurawada, Visakhapatnam.", "విశాఖపట్నం, మధురవాడలోని జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో మా వైద్య మరియు శస్త్రచికిత్స విభాగాలలో సేవలందిస్తున్న సీనియర్ ఫిజీషియన్లు, సూపర్-స్పెషలిస్టులు మరియు సర్జన్ల బృందాన్ని కలవండి."],
    ["Search by doctor name, specialization (e.g. ENT, Neurology) or qualification...", "డాక్టర్ పేరు, వైద్య విభాగం (ఉదా: ఈఎన్‌టీ, న్యూరాలజీ) లేదా విద్యార్హత ద్వారా వెతకండి..."],
    ["All Doctors", "అందరు వైద్యులు"],
    ["Show All Doctors", "అందరు వైద్యులను చూపించు"],
    ["No matching doctors found", "సరిపోయే వైద్యులు కనుగొనబడలేదు"],
    ["Doctor Photo Unavailable", "డాక్టర్ ఫోటో అందుబాటులో లేదు"],
    ["Specialization", "స్పెషలైజేషన్ (వైద్య విభాగం)"],
    ["General Medicine, Geriatrics & Diabetes", "జనరల్ మెడిసిన్, జెరియాట్రిక్స్ & మధుమేహం"],
    ["Specialist in Pulmonology", "పల్మనాలజీ (శ్వాసకోశ వ్యాధుల) నిపుణులు"],
    ["Specialist in Orthopaedics", "ఆర్థోపెడిక్స్ (ఎముకలు & కీళ్ల) నిపుణులు"],
    ["Specialist in Paediatrics", "పీడియాట్రిక్స్ (చిన్నపిల్లల వైద్య) నిపుణులు"],
    ["Specialist in Emergency Medicine", "అత్యవసర వైద్య నిపుణులు"],
    ["Specialist in ENT", "ఈఎన్‌టీ (చెవి, ముక్కు, గొంతు) నిపుణులు"],
    ["Specialist in Plastic Surgery", "ప్లాస్టిక్ & రీకన్‌స్ట్రక్టివ్ సర్జరీ నిపుణులు"],
    ["Specialist in Neurology", "న్యూరాలజీ (మెదడు & నరాల) నిపుణులు"],
    ["Neuro Surgeon (Brain & Spine)", "న్యూరో సర్జన్ (మెదడు & వెన్నెముక శస్త్రచికిత్స)"],
    ["Specialist in Cardiology", "కార్డియాలజీ (గుండె వైద్య) నిపుణులు"],
    ["Specialist in Gastroenterology", "గ్యాస్ట్రోఎంటరాలజీ (జీర్ణకోశ & కాలేయ) నిపుణులు"],
    ["Specialist in Nephrology", "నెఫ్రాలజీ (కిడ్నీ వైద్య) నిపుణులు"],
    ["Specialist in Urology", "యూరాలజీ (మూత్రకోశ శస్త్రచికిత్స) నిపుణులు"],
    ["Dr. P. Chirista Jashmita Rani", "డాక్టర్ పి. చిరిష్ట జశ్మిత రాణి"],
    ["Dr. J. Kishore", "డాక్టర్ జె. కిషోర్"],
    ["Dr. U. Grace Lalitha Priya", "డాక్టర్ యు. గ్రేస్ లలిత ప్రియ"],
    ["Dr. Navya Teja Malla", "డాక్టర్ నవ్య తేజ మల్ల"],
    ["Dr. M. Prasana Kumar", "డాక్టర్ ఎం. ప్రసన్న కుమార్"],
    ["Dr. P. Charisma", "డాక్టర్ పి. కరిష్మా"],
    ["Dr. Shaik Mastan Ahmed", "డాక్టర్ షేక్ మస్తాన్ అహ్మద్"],
    ["Dr. V. V. Raja Sekhar", "డాక్టర్ వి. వి. రాజశేఖర్"],
    ["Prof. Dr. Siva G. Prasad", "ప్రొఫెసర్ డాక్టర్ శివ జి. ప్రసాద్"],
    ["Dr. V. Pundarikaksha", "డాక్టర్ వి. పుండరీకాక్ష"],
    ["Dr. J. Sarat Chandra", "డాక్టర్ జె. శరత్ చంద్ర"],
    ["Dr. U. Sneha Jyothsna", "డాక్టర్ యు. స్నేహ జ్యోత్స్న"],
    ["Dr. G. Suvarnanjali", "డాక్టర్ జి. సువర్ణాంజలి"],
    ["Dr. Ch. Deepthi", "డాక్టర్ సిహెచ్. దీప్తి"],
    ["Dr. B. N. V. Mounisha", "డాక్టర్ బి. ఎన్. వి. మౌనిష"],
    ["Dr. Ramadasu", "డాక్టర్ రామదాసు"],
    ["Dr. R. Siri Sandhya", "డాక్టర్ ఆర్. సిరి సంధ్య"],
    ["Dr. P. Srinivas Narsinga Rao", "డాక్టర్ పి. శ్రీనివాస్ నర్సింగ రావు"],
    ["Dr. I. Hemanth", "డాక్టర్ ఐ. హేమంత్"],
    ["Dr. Hyma Sree G.", "డాక్టర్ హైమా శ్రీ జి."],
    ["Dr. B. Chaitanya", "డాక్టర్ బి. చైతన్య"],
    ["Dr. J. Avinash", "డాక్టర్ జె. అవినాష్"],
    ["Dr. Aravind", "డాక్టర్ అరవింద్"],
    ["Dr. V. Ravindra Dev", "డాక్టర్ వి. రవీంద్ర దేవ్"],
    ["Dr. Anirudh", "డాక్టర్ అనిరుధ్"],
    ["Dr. D. Kiran Kumar", "డాక్టర్ డి. కిరణ్ కుమార్"],
    ["Dr. D. Jaswanth", "డాక్టర్ డి. జశ్వంత్"],
    ["Dr. Sumanth", "డాక్టర్ సుమంత్"],
    ["Dr. Anurag Jose", "డాక్టర్ అనురాగ్ జోస్"],
    ["Specialist Doctors & Clinical Divisions", "నిపుణులైన వైద్యులు & క్లినికల్ విభాగాలు"],
    ["GJS Multi Speciality Hospital • Speciality Services Directory", "జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్ • ప్రత్యేక వైద్య విభాగాల డైరెక్టరీ"],
    ["Our Specialist Doctors &", "మా నిపుణులైన వైద్యులు &"],
    ["Clinical Divisions", "క్లినికల్ విభాగాలు"],
    ["Meet our distinguished team of 30 senior physicians, super-specialists, and surgeons organized across 16 specialized medical and surgical divisions at GJS Multi Specialty Hospital, Madhurawada, Visakhapatnam.", "విశాఖపట్నం, మధురవాడలోని జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో 16 ప్రత్యేక వైద్య మరియు శస్త్రచికిత్స విభాగాలలో సేవలందిస్తున్న 30 మంది సీనియర్ ఫిజీషియన్లు, సూపర్-స్పెషలిస్టులు మరియు సర్జన్ల బృందాన్ని కలవండి."],
    ["Search by doctor name, qualification (e.g. MRCP, DM, MCh, MS, MD) or speciality...", "డాక్టర్ పేరు, విద్యార్హత (ఉదా: MRCP, DM, MCh, MS, MD) లేదా వైద్య విభాగం ద్వారా వెతకండి..."],
    ["Division Cards", "విభాగాల కార్డులు"],
    ["Master Sheet", "మాస్టర్ జాబితా"],
    ["30 Doctors", "30 మంది వైద్యులు"],
    ["Specialist Faculty", "నిపుణుల బృందం"],
    ["16 Divisions", "16 విభాగాలు"],
    ["Speciality Services", "ప్రత్యేక వైద్య సేవలు"],
    ["Super-Specialists", "సూపర్-స్పెషలిస్టులు"],
    ["Emergency & ICU Care", "అత్యవసర & ఐసీయూ సంరక్షణ"],
    ["All Speciality Divisions", "అన్ని ప్రత్యేక విభాగాలు"],
    ["01. General Medicine, Geriatrics & Diabetes", "01. జనరల్ మెడిసిన్, జెరియాట్రిక్స్ & మధుమేహం"],
    ["02. General, Laparoscopic & Onco Surgery", "02. జనరల్, లాపరోస్కోపిక్ & ఆంకో సర్జరీ"],
    ["03. Pulmonology", "03. పల్మనాలజీ (ఊపిరితిత్తులు)"],
    ["04. Orthopaedics", "04. ఆర్థోపెడిక్స్ (ఎముకలు & కీళ్లు)"],
    ["05. Paediatrics", "05. పీడియాట్రిక్స్ (పిల్లల వైద్యం)"],
    ["06. Obstetrics & Gynaecology", "06. గైనకాలజీ & ప్రసూతి వైద్యం"],
    ["07. Emergency Medicine", "07. అత్యవసర వైద్యం (ఎమర్జెన్సీ)"],
    ["08. Dermatology & Cosmetology", "08. డెర్మటాలజీ & కాస్మటాలజీ (చర్మ వైద్యం)"],
    ["09. ENT", "09. ఈఎన్‌టీ (చెవి, ముక్కు, గొంతు)"],
    ["10. Plastic Surgery", "10. ప్లాస్టిక్ సర్జరీ"],
    ["11. Neurology", "11. న్యూరాలజీ (మెదడు & నరాలు)"],
    ["12. Neuro Surgeon", "12. న్యూరో సర్జన్"],
    ["13. Cardiology", "13. కార్డియాలజీ (గుండె వైద్యం)"],
    ["14. Gastroenterology", "14. గ్యాస్ట్రోఎంటరాలజీ (జీర్ణకోశం & కాలేయం)"],
    ["15. Nephrology", "15. నెఫ్రాలజీ (కిడ్నీ వైద్యం)"],
    ["16. Urology", "16. యూరాలజీ (మూత్రకోశ శస్త్రచికిత్స)"],
    ["No matching doctors or speciality divisions found", "సరిపోయే వైద్యులు లేదా వైద్య విభాగాలు కనుగొనబడలేదు"],
    ["Try clearing your search filter or call our hospital front desk directly at", "దయచేసి మీ సెర్చ్ ఫిల్టర్‌ను క్లియర్ చేయండి లేదా మా ఆసుపత్రి ఫ్రంట్ డెస్క్‌కు నేరుగా కాల్ చేయండి:"],
    ["for immediate assistance.", "తక్షణ సహాయం కోసం."],
    ["Show All 16 Divisions & 30 Doctors", "అన్ని 16 విభాగాలు & 30 మంది వైద్యులను చూపించు"],
    ["Division 01", "విభాగం 01"],
    ["Division 02", "విభాగం 02"],
    ["Division 03", "విభాగం 03"],
    ["Division 04", "విభాగం 04"],
    ["Division 05", "విభాగం 05"],
    ["Division 06", "విభాగం 06"],
    ["Division 07", "విభాగం 07"],
    ["Division 08", "విభాగం 08"],
    ["Division 09", "విభాగం 09"],
    ["Division 10", "విభాగం 10"],
    ["Division 11", "విభాగం 11"],
    ["Division 12", "విభాగం 12"],
    ["Division 13", "విభాగం 13"],
    ["Division 14", "విభాగం 14"],
    ["Division 15", "విభాగం 15"],
    ["Division 16", "విభాగం 16"],
    ["2 Specialist Doctors", "ఇద్దరు నిపుణులైన వైద్యులు"],
    ["3 Specialist Doctors", "ముగ్గురు నిపుణులైన వైద్యులు"],
    ["4 Specialist Surgeons", "నలుగురు నిపుణులైన సర్జన్లు"],
    ["2 Specialist Surgeons", "ఇద్దరు నిపుణులైన సర్జన్లు"],
    ["2 Super-Specialist Surgeons", "ఇద్దరు సూపర్-స్పెషలిస్ట్ సర్జన్లు"],
    ["2 Super-Specialist Doctors", "ఇద్దరు సూపర్-స్పెషలిస్ట్ వైద్యులు"],
    ["GENERAL MEDICINE, GERIATRICS, DIABETES & HORMONE DISEASE", "జనరల్ మెడిసిన్, జెరియాట్రిక్స్, మధుమేహం & హార్మోన్ల వ్యాధుల విభాగం"],
    ["GENERAL, LAPAROSCOPIC & ONCO SURGERY", "జనరల్, లాపరోస్కోపిక్ & ఆంకో సర్జరీ విభాగం"],
    ["PULMONOLOGY", "పల్మనాలజీ (ఊపిరితిత్తులు & శ్వాసకోశ విభాగం)"],
    ["ORTHOPAEDICS", "ఆర్థోపెడిక్స్ (ఎముకలు & కీళ్ల విభాగం)"],
    ["PAEDIATRICS", "పీడియాట్రిక్స్ (చిన్నపిల్లల వైద్య విభాగం)"],
    ["OBSTETRICS & GYNAECOLOGY", "గైనకాలజీ & ప్రసూతి వైద్య విభాగం"],
    ["EMERGENCY MEDICINE", "ఎమర్జెన్సీ మెడిసిన్ (అత్యవసర వైద్య విభాగం)"],
    ["DERMATOLOGY & COSMETOLOGY", "డెర్మటాలజీ & కాస్మటాలజీ (చర్మ & సౌందర్య వైద్య విభాగం)"],
    ["ENT (EAR, NOSE & THROAT)", "ఈఎన్‌టీ (చెవి, ముక్కు & గొంతు విభాగం)"],
    ["PLASTIC SURGERY", "ప్లాస్టిక్ & రీకన్‌స్ట్రక్టివ్ సర్జరీ విభాగం"],
    ["NEUROLOGY", "న్యూరాలజీ (మెదడు & నరాల వైద్య విభాగం)"],
    ["NEURO SURGEON", "న్యూరో సర్జరీ విభాగం (మెదడు & వెన్నెముక శస్త్రచికిత్స)"],
    ["CARDIOLOGY", "కార్డియాలజీ (గుండె వైద్య విభాగం)"],
    ["GASTROENTEROLOGY", "గ్యాస్ట్రోఎంటరాలజీ (జీర్ణకోశ & కాలేయ వైద్య విభాగం)"],
    ["NEPHROLOGY", "నెఫ్రాలజీ (కిడ్నీ వైద్య విభాగం)"],
    ["UROLOGY", "యూరాలజీ (మూత్రపిండ & మూత్రాశయ శస్త్రచికిత్స విభాగం)"],
    ["Dr. ABHILASH JAIN BHANSALI", "డాక్టర్ అభిలాష్ జైన్ భన్సాలీ"],
    ["Dr. P. CHIRISTA JASHMITA RANI", "డాక్టర్ పి. చిరిష్ట జశ్మిత రాణి"],
    ["Dr. J. KISHORE", "డాక్టర్ జె. కిషోర్"],
    ["Dr. U. GRACE LALITHA PRIYA", "డాక్టర్ యు. గ్రేస్ లలిత ప్రియ"],
    ["Dr. NAVYA TEJA MALLA", "డాక్టర్ నవ్య తేజ మల్ల"],
    ["Dr. M. PRASANA KUMAR", "డాక్టర్ ఎం. ప్రసన్న కుమార్"],
    ["Dr. P. CHARISMA", "డాక్టర్ పి. కరిష్మా"],
    ["Dr. SHAIK MASTAN AHMED", "డాక్టర్ షేక్ మస్తాన్ అహ్మద్"],
    ["Dr. V. V. RAJA SEKHAR", "డాక్టర్ వి. వి. రాజశేఖర్"],
    ["Prof. Dr. SIVA G. PRASAD", "ప్రొఫెసర్ డాక్టర్ శివ జి. ప్రసాద్"],
    ["Dr. V. PUNDARIKAKSHA", "డాక్టర్ వి. పుండరీకాక్ష"],
    ["Dr. J. SARAT CHANDRA", "డాక్టర్ జె. శరత్ చంద్ర"],
    ["Dr. U. SNEHA JYOTHSNA", "డాక్టర్ యు. స్నేహ జ్యోత్స్న"],
    ["Dr. G. SUVARNANJALI", "డాక్టర్ జి. సువర్ణాంజలి"],
    ["Dr. CH. DEEPTHI", "డాక్టర్ సిహెచ్. దీప్తి"],
    ["Dr. B. N. V. MOUNISHA", "డాక్టర్ బి. ఎన్. వి. మౌనిష"],
    ["Dr. RAMADASU", "డాక్టర్ రామదాసు"],
    ["Dr. R. SIRI SANDHYA", "డాక్టర్ ఆర్. సిరి సంధ్య"],
    ["Dr. P. SRINIVAS NARSINGA RAO", "డాక్టర్ పి. శ్రీనివాస్ నర్సింగ రావు"],
    ["Dr. I. HEMANTH", "డాక్టర్ ఐ. హేమంత్"],
    ["Dr. HYMA SREE G.", "డాక్టర్ హైమా శ్రీ జి."],
    ["Dr. B. CHAITANYA", "డాక్టర్ బి. చైతన్య"],
    ["Dr. J. AVINASH", "డాక్టర్ జె. అవినాష్"],
    ["Dr. ARAVIND", "డాక్టర్ అరవింద్"],
    ["Dr. V. RAVINDRA DEV", "డాక్టర్ వి. రవీంద్ర దేవ్"],
    ["Dr. ANIRUDH", "డాక్టర్ అనిరుధ్"],
    ["Dr. D. KIRAN KUMAR", "డాక్టర్ డి. కిరణ్ కుమార్"],
    ["Dr. D. JASWANTH", "డాక్టర్ డి. జశ్వంత్"],
    ["Dr. SUMANTH", "డాక్టర్ సుమంత్"],
    ["Dr. ANURAG JOSE", "డాక్టర్ అనురాగ్ జోస్"],
    ["Speciality Division", "ప్రత్యేక వైద్య విభాగం"],
    ["Qualifications & Fellowships", "విద్యార్హతలు & ఫెలోషిప్‌లు"],
    ["Super-Speciality Qualifications", "సూపర్-స్పెషాలిటీ విద్యార్హతలు"],
    ["Qualifications", "విద్యార్హతలు"],
    ["Clinical Focus & Sub-Specialities", "క్లినికల్ ప్రత్యేకతలు & చికిత్సలు"],
    ["Clinical Focus", "క్లినికల్ ప్రత్యేకత"],
    ["Book Consultation", "కన్సల్టేషన్ బుక్ చేయండి"],
    ["Book →", "బుక్ చేయండి →"],
    ["Book", "బుక్ చేయండి"],
    ["Call: 7981225781", "కాల్: 7981225781"],
    ["Emergency: 7981225781", "అత్యవసర కాల్: 7981225781"],
    ["Reception Desk: 7981225781", "రిసెప్షన్ డెస్క్: 7981225781"],
    ["Complete Roster • Divided by Speciality", "పూర్తి వైద్యుల జాబితా • విభాగాల వారీగా"],
    ["GJS Multispeciality Hospital — Speciality Services Master Directory", "జీజేఎస్ మల్టీస్పెషాలిటీ హాస్పిటల్ — ప్రత్యేక వైద్య సేవల మాస్టర్ డైరెక్టరీ"],
    ["Structured overview of all 16 speciality divisions, 30 consultant doctors, and their academic qualifications.", "అన్ని 16 ప్రత్యేక వైద్య విభాగాలు, 30 మంది కన్సల్టెంట్ వైద్యులు మరియు వారి విద్యార్హతల సమగ్ర పట్టిక."],
    ["Div #", "విభాగం #"],
    ["Doctor Name", "డాక్టర్ పేరు"],
    ["Action", "చర్య"],
    ["Book Specialist Consultation", "స్పెషలిస్ట్ కన్సల్టేషన్ బుకింగ్"],
    ["Schedule an Appointment with Our Doctors", "మా నిపుణులైన వైద్యులతో అపాయింట్‌మెంట్ బుక్ చేసుకోండి"],
    ["Select any specialist doctor above or fill out the consultation request form. Our reception desk will confirm doctor availability and OP consultation timings promptly.", "పైన ఉన్న ఏదైనా స్పెషలిస్ట్ డాక్టర్‌ను ఎంచుకోండి లేదా క్రింది కన్సల్టేషన్ ఫారమ్‌ను పూరించండి. మా రిసెప్షన్ బృందం డాక్టర్ లభ్యత మరియు ఓపీ సమయాలను వెంటనే నిర్ధారిస్తుంది."],
    ["24/7 Hospital & Appointment Desk", "24/7 ఆసుపత్రి & అపాయింట్‌మెంట్ డెస్క్"],
    ["OPD Timings: Mon – Sat (9:00 AM – 8:00 PM) | Emergency: 24/7", "ఓపీడీ సమయాలు: సోమ – శని (ఉదయం 9:00 – రాత్రి 8:00) | అత్యవసర సేవలు: 24/7"],
    ["Doctor Consultation & Appointment Enquiry", "డాక్టర్ కన్సల్టేషన్ & అపాయింట్‌మెంట్ విచారణ"],
    ["Submit your preferred specialist doctor and department below. Our medical coordinator will contact you shortly.", "మీరు సంప్రదించాలనుకుంటున్న స్పెషలిస్ట్ డాక్టర్ మరియు విభాగాన్ని క్రింద సమర్పించండి. మా మెడికల్ కోఆర్డినేటర్ మిమ్మల్ని త్వరలోనే సంప్రదిస్తారు."],
    ["Preferred Doctor & Symptoms / Query", "కావాల్సిన డాక్టర్ పేరు & ఆరోగ్య లక్షణాలు / విచారణ"],
    ["Mention preferred doctor name and any specific health symptoms...", "సంప్రదించాలనుకుంటున్న డాక్టర్ పేరు మరియు మీ ఆరోగ్య లక్షణాలను ఇక్కడ పేర్కొనండి..."],
    ["Internal Medicine & Endocrinology", "ఇంటర్నల్ మెడిసిన్ & ఎండోక్రైనాలజీ"],
    ["Comprehensive adult internal medicine, elderly multi-morbidity care, diabetes management, thyroid & endocrine hormone disorders, and preventive clinical evaluations.", "సమగ్ర అడల్ట్ ఇంటర్నల్ మెడిసిన్, వయోవృద్ధుల బహుళ-వ్యాధుల సంరక్షణ, మధుమేహం నియంత్రణ, థైరాయిడ్ & హార్మోన్ల రుగ్మతలు మరియు నివారణ ఆరోగ్య పరీక్షలు."],
    ["Senior Consultant", "సీనియర్ కన్సల్టెంట్"],
    ["Consultant Physician, Geriatrician & Specialist in Diabetes & Hormone Disease", "కన్సల్టెంట్ ఫిజీషియన్, జెరియాట్రిషియన్ & మధుమేహం మరియు హార్మోన్ల వ్యాధుల నిపుణులు"],
    ["General Medicine, Geriatrics, Diabetes & Hormone Disease", "జనరల్ మెడిసిన్, జెరియాట్రిక్స్, మధుమేహం & హార్మోన్ల వ్యాధులు"],
    ["(General Medicine & Geriatrics)", "(జనరల్ మెడిసిన్ & జెరియాట్రిక్స్)"],
    ["Type 1 & Type 2 Diabetes Mellitus, Thyroid & Endocrine Hormone Disorders, Comprehensive Senior Citizen (Geriatric) Healthcare, Complex Multi-System Internal Medicine & Preventive Longevity.", "టైప్ 1 & టైప్ 2 మధుమేహం (షుగర్), థైరాయిడ్ & హార్మోన్ల సమస్యలు, వయోవృద్ధుల సమగ్ర వైద్య సంరక్షణ (జెరియాట్రిక్స్), సంక్లిష్ట ఇంటర్నల్ మెడిసిన్ & వ్యాధి నివారణ సేవలు."],
    ["Consultant Physician", "కన్సల్టెంట్ ఫిజీషియన్"],
    ["Consultant General Medicine & Adult Internal Medicine Specialist", "కన్సల్టెంట్ జనరల్ మెడిసిన్ & అడల్ట్ ఇంటర్నల్ మెడిసిన్ స్పెషలిస్ట్"],
    ["Acute & Chronic Adult Illnesses, Seasonal & Tropical Fevers, Hypertension Stabilization, Metabolic Disorders, Geriatric Care & Preventive Health Screenings.", "తీవ్రమైన & దీర్ఘకాలిక సాధారణ వ్యాధులు, సీజనల్ జ్వరాలు, అధిక రక్తపోటు (బీపీ) నియంత్రణ, జీవక్రియ రుగ్మతలు, వయోవృద్ధుల సంరక్షణ & నివారణ ఆరోగ్య పరీక్షలు."],
    ["Minimally Invasive & Surgical Oncology", "లాపరోస్కోపిక్ & సర్జికల్ ఆంకాలజీ"],
    ["Advanced minimally invasive keyhole (laparoscopic) surgeries, gastrointestinal endoscopic procedures, hernia & gallbladder surgeries, and surgical oncology care.", "అత్యాధునిక కీహోల్ (లాపరోస్కోపిక్) శస్త్రచికిత్సలు, జీర్ణకోశ ఎండోస్కోపిక్ చికిత్సలు, హెర్నియా & పిత్తాశయ (గాల్‌బ్లాడర్) సర్జరీలు మరియు ఆంకో సర్జరీ సేవలు."],
    ["Consultant Surgeon", "కన్సల్టెంట్ సర్జన్"],
    ["Consultant General, Laparoscopic & Onco Surgeon", "కన్సల్టెంట్ జనరల్, లాపరోస్కోపిక్ & ఆంకో సర్జన్"],
    ["General, Laparoscopic & Onco Surgery", "జనరల్, లాపరోస్కోపిక్ & ఆంకో సర్జరీ"],
    ["General Surgical Procedures, Laparoscopic Abdominal Surgeries, Onco-Surgical Evaluations & Emergency Surgical Care.", "సాధారణ శస్త్రచికిత్సలు, లాపరోస్కోపిక్ ఉదర శస్త్రచికిత్సలు, ఆంకో-సర్జికల్ పరీక్షలు & అత్యవసర శస్త్రచికిత్స సంరక్షణ."],
    ["Laparoscopic Specialist", "లాపరోస్కోపిక్ స్పెషలిస్ట్"],
    ["Consultant General & Minimal Access Laparoscopic Surgeon", "కన్సల్టెంట్ జనరల్ & మినిమల్ యాక్సెస్ లాపరోస్కోపిక్ సర్జన్"],
    ["Minimal Access Keyhole Surgery, Gastrointestinal Endo-Surgery, Gallbladder, Appendix, Hernia Repair & Women's Surgical Care.", "మినిమల్ యాక్సెస్ కీహోల్ సర్జరీ, గ్యాస్ట్రోఇంటెస్టినల్ ఎండో-సర్జరీ, గాల్‌బ్లాడర్, అపెండిక్స్, హెర్నియా & సాధారణ శస్త్రచికిత్సలు."],
    ["Advanced Laparoscopy", "అడ్వాన్స్‌డ్ లాపరోస్కోపీ"],
    ["Consultant General & Advanced Laparoscopic Surgeon", "కన్సల్టెంట్ జనరల్ & అడ్వాన్స్‌డ్ లాపరోస్కోపిక్ సర్జన్"],
    ["Fellowship-Trained Advanced Laparoscopic Surgery (FALS), Minimal Access Procedures, Colorectal, Hepatobiliary & Soft Tissue Surgery.", "అడ్వాన్స్‌డ్ లాపరోస్కోపిక్ సర్జరీ (FALS), మినిమల్ యాక్సెస్ శస్త్రచికిత్సలు, కొలొరెక్టల్, హెపటోబిలియరీ & సాఫ్ట్ టిష్యూ సర్జరీ."],
    ["Consultant General, Laparoscopic & Surgical Care Specialist", "కన్సల్టెంట్ జనరల్, లాపరోస్కోపిక్ & సర్జికల్ కేర్ స్పెషలిస్ట్"],
    ["Elective & Emergency General Surgery, Laparoscopic Cholecystectomy, Appendectomy, Hernia & Trauma Surgical Care.", "సాధారణ & అత్యవసర శస్త్రచికిత్సలు, లాపరోస్కోపిక్ గాల్‌బ్లాడర్, అపెండిసెక్టమీ, హెర్నియా & ట్రామా సర్జికల్ కేర్."],
    ["Respiratory & Chest Medicine", "శ్వాసకోశ & ఊపిరితిత్తుల వైద్యం"],
    ["Specialized care for asthma, COPD, chronic cough, pneumonia, tuberculosis, sleep-related breathing disorders, and respiratory critical care.", "ఆస్తమా, సీఓపీడీ, దీర్ఘకాలిక దగ్గు, న్యుమోనియా, టీబీ, నిద్రలో శ్వాస సమస్యలు మరియు అత్యవసర శ్వాసకోశ సంరక్షణ."],
    ["Consultant Pulmonologist", "కన్సల్టెంట్ పల్మనాలజిస్ట్"],
    ["Consultant Pulmonologist & Respiratory Specialist", "కన్సల్టెంట్ పల్మనాలజిస్ట్ & శ్వాసకోశ వ్యాధుల నిపుణులు"],
    ["Bronchial Asthma, COPD, Allergic Rhinitis, Respiratory Tract Infections, Pulmonary Function Evaluation & Chest Medicine.", "ఆస్తమా, సీఓపీడీ, అలెర్జీ, శ్వాసకోశ ఇన్‌ఫెక్షన్లు, ఊపిరితిత్తుల సామర్థ్య పరీక్షలు & చెస్ట్ మెడిసిన్."],
    ["Senior Pulmonologist", "సీనియర్ పల్మనాలజిస్ట్"],
    ["Senior Consultant Pulmonologist & Chest Physician", "సీనియర్ కన్సల్టెంట్ పల్మనాలజిస్ట్ & చెస్ట్ ఫిజీషియన్"],
    ["Interstitial Lung Diseases, Severe Asthma & COPD, Pleural Disorders, Sleep Apnea, Critical Respiratory Care & Bronchoscopy.", "ఇంటర్‌స్టిషియల్ లంగ్ డిసీజెస్, తీవ్రమైన ఆస్తమా & సీఓపీడీ, ప్లూరల్ వ్యాధులు, స్లీప్ అప్నియా, క్రిటికల్ రెస్పిరేటరీ కేర్ & బ్రాంకోస్కోపీ."],
    ["Bone, Joint, Arthroscopy & Trauma", "ఎముకలు, కీళ్లు, ఆర్థ్రోస్కోపీ & ట్రామా"],
    ["Comprehensive fracture & trauma management, arthroscopy, sports injury care, primary & revision joint replacement surgery, and spine rehabilitation.", "సమగ్ర ఫ్రాక్చర్ & ట్రామా చికిత్స, ఆర్థ్రోస్కోపీ, స్పోర్ట్స్ ఇంజ్యూరీ కేర్, కీళ్ల మార్పిడి శస్త్రచికిత్సలు మరియు వెన్నెముక పునరావాసం."],
    ["Arthroscopy & Ortho", "ఆర్థ్రోస్కోపీ & ఆర్థో"],
    ["Consultant Orthopaedic & Arthroscopy Surgeon", "కన్సల్టెంట్ ఆర్థోపెడిక్ & ఆర్థ్రోస్కోపీ సర్జన్"],
    ["Arthroscopic Keyhole Joint Surgery, Ligament Reconstruction, Sports Injuries, Fracture Fixation & Degenerative Joint Care.", "ఆర్థ్రోస్కోపిక్ కీహోల్ జాయింట్ సర్జరీ, లిగమెంట్ రీకన్‌స్ట్రక్షన్, క్రీడా గాయాలు, ఫ్రాక్చర్ చికిత్స & కీళ్ల నొప్పుల సంరక్షణ."],
    ["Professor & Senior Surgeon", "ప్రొఫెసర్ & సీనియర్ సర్జన్"],
    ["Professor & Senior Consultant Orthopaedic & Joint Replacement Surgeon", "ప్రొఫెసర్ & సీనియర్ కన్సల్టెంట్ ఆర్థోపెడిక్ & జాయింట్ రీప్లేస్‌మెంట్ సర్జన్"],
    ["Complex & Revision Joint Replacement Surgery (Knee & Hip), Complex Trauma Reconstruction, Spine & Senior Orthopaedic Care.", "సంక్లిష్ట & రివిజన్ జాయింట్ రీప్లేస్‌మెంట్ సర్జరీ (మోకాలు & తుంటి కీళ్ల మార్పిడి), ట్రామా రీకన్‌స్ట్రక్షన్, వెన్నెముక & వయోవృద్ధుల ఆర్థోపెడిక్ సంరక్షణ."],
    ["Newborn, Infant & Child Healthcare", "నవజాత శిశువులు & చిన్నపిల్లల ఆరోగ్య సంరక్షణ"],
    ["Dedicated pediatric care for newborns, infants, children, and adolescents — covering immunization, growth monitoring, nutrition, and childhood infections.", "నవజాత శిశువులు, చిన్నారులు మరియు కౌమార వయస్సు పిల్లలకు టీకాలు, ఎదుగుదల పర్యవేక్షణ, పోషకాహారం మరియు బాల్య వ్యాధుల సమగ్ర వైద్య సంరక్షణ."],
    ["Consultant Paediatrician", "కన్సల్టెంట్ పీడియాట్రిషియన్"],
    ["Consultant Paediatrician & Child Specialist", "కన్సల్టెంట్ పీడియాట్రిషియన్ & చిన్నపిల్లల వైద్య నిపుణులు"],
    ["Newborn & Infant Care, Childhood Immunization Schedules, Pediatric Fevers, Respiratory Infections & Growth Tracking.", "నవజాత శిశు సంరక్షణ, పిల్లల వ్యాక్సినేషన్ (టీకాలు), జ్వరాలు, శ్వాసకోశ ఇన్‌ఫెక్షన్లు & ఎదుగుదల పర్యవేక్షణ."],
    ["Consultant Paediatrician & Adolescent Health Specialist", "కన్సల్టెంట్ పీడియాట్రిషియన్ & పిల్లల ఆరోగ్య నిపుణులు"],
    ["Pediatric Nutrition, Childhood Asthma & Allergies, Seasonal Viral Illnesses, Vaccination & Developmental Assessments.", "పిల్లల పోషకాహారం, బాల్య ఆస్తమా & అలెర్జీలు, సీజనల్ వైరల్ జ్వరాలు, వ్యాక్సినేషన్ & పిల్లల వికాస పరీక్షలు."],
    ["Consultant Paediatrician & Neonatal Care Specialist", "కన్సల్టెంట్ పీడియాట్రిషియన్ & నియోనాటల్ కేర్ స్పెషలిస్ట్"],
    ["Newborn Wellness, Pediatric Infectious Diseases, Immunization Counseling, Child Growth Milestones & Preventive Pediatrics.", "నవజాత శిశు ఆరోగ్యం, పిల్లల ఇన్‌ఫెక్షన్ వ్యాధులు, టీకాల కౌన్సెలింగ్, పిల్లల ఎదుగుదల & వ్యాధి నివారణ సంరక్షణ."],
    ["Maternity, Fertility & Women's Health", "ప్రసూతి, సంతాన సాఫల్యత & మహిళల ఆరోగ్యం"],
    ["Complete women's healthcare across all life stages — antenatal pregnancy care, safe delivery, reproductive medicine & fertility (FRM), PCOS, and laparoscopic gynaecology.", "మహిళలకు అన్ని దశలలో సంపూర్ణ వైద్య సంరక్షణ — గర్భిణీ సంరక్షణ, సురక్షిత ప్రసవం, సంతాన సాఫల్యత (FRM), పీసీఓఎస్ మరియు లాపరోస్కోపిక్ గైనకాలజీ."],
    ["OBG Specialist", "గైనకాలజీ నిపుణులు"],
    ["Consultant Obstetrician & Gynaecologist", "కన్సల్టెంట్ ఆబ్స్టెట్రీషియన్ & గైనకాలజిస్ట్"],
    ["Obstetrics & Gynaecology", "గైనకాలజీ & ప్రసూతి వైద్యం"],
    ["Antenatal & Maternity Care, High-Risk Pregnancy Management, Normal & Cesarean Deliveries & Preventive Gynaecology.", "గర్భిణీ & ప్రసూతి సంరక్షణ, హై-రిస్క్ ప్రెగ్నెన్సీ చికిత్స, సాధారణ & సిజేరియన్ ప్రసవాలు మరియు మహిళల ఆరోగ్య పరీక్షలు."],
    ["OBG & Reproductive Medicine", "గైనకాలజీ & రీప్రొడక్టివ్ మెడిసిన్"],
    ["Consultant Obstetrician, Gynaecologist & Fertility Specialist", "కన్సల్టెంట్ ఆబ్స్టెట్రీషియన్, గైనకాలజిస్ట్ & ఫెర్టిలిటీ స్పెషలిస్ట్"],
    ["Fellowship in Reproductive Medicine (FRM), Infertility Evaluation, PCOS & Hormonal Care, Antenatal Monitoring & Maternity Care.", "రీప్రొడక్టివ్ మెడిసిన్‌లో ఫెలోషిప్ (FRM), సంతానలేమి పరీక్షలు & చికిత్స, పీసీఓఎస్ & హార్మోన్ల సంరక్షణ, గర్భిణీ & ప్రసూతి వైద్యం."],
    ["Comprehensive Obstetric Care, Menstrual & Adolescent Gynaecology, Gynaecological Surgeries & Postnatal Mother Care.", "సమగ్ర ప్రసూతి సంరక్షణ, రుతుక్రమ సమస్యలు, గైనకాలజికల్ శస్త్రచికిత్సలు & ప్రసవానంతర తల్లి సంరక్షణ."],
    ["24/7 Critical & Trauma Care", "24/7 క్రిటికల్ & ట్రామా కేర్"],
    ["Rapid triage, resuscitation, acute trauma stabilization, cardiac & stroke emergency response.", "తక్షణ అత్యవసర ట్రయాజ్, రీససిటేషన్, రోడ్డు ప్రమాద గాయాల చికిత్స, గుండెపోటు & స్ట్రోక్ అత్యవసర వైద్యం."],
    ["24/7 Emergency Physician", "24/7 ఎమర్జెన్సీ ఫిజీషియన్"],
    ["Consultant Emergency Medicine & Critical Care Specialist", "కన్సల్టెంట్ ఎమర్జెన్సీ మెడిసిన్ & క్రిటికల్ కేర్ స్పెషలిస్ట్"],
    ["Emergency Medicine", "ఎమర్జెన్సీ మెడిసిన్ (అత్యవసర వైద్యం)"],
    ["24/7 Emergency Resuscitation, Polytrauma Management, Acute Cardiac & Stroke Stabilization, Poisoning & ICU Triage.", "24/7 అత్యవసర వైద్యం, పాలీట్రామా మేనేజ్‌మెంట్, గుండెపోటు & పక్షవాతం తక్షణ చికిత్స, పాయిజనింగ్ & ఐసీయూ ట్రయాజ్."],
    ["Skin, Hair & Aesthetic Medicine", "చర్మ, జుట్టు & కాస్మటాలజీ వైద్యం"],
    ["Clinical dermatology, skin allergy & infection care, acne & scar treatment, hair & nail disorders, and cosmetology.", "క్లినికల్ డెర్మటాలజీ, చర్మ అలెర్జీలు & ఇన్‌ఫెక్షన్ల చికిత్స, మొటిమలు & మచ్చల చికిత్స, జుట్టు & గోళ్ల సమస్యలు మరియు కాస్మటాలజీ."],
    ["Consultant Dermatologist", "కన్సల్టెంట్ డెర్మటాలజిస్ట్"],
    ["Consultant Dermatologist & Cosmetologist", "కన్సల్టెంట్ డెర్మటాలజిస్ట్ & కాస్మటాలజిస్ట్"],
    ["Dermatology & Cosmetology", "డెర్మటాలజీ & కాస్మటాలజీ"],
    ["Clinical Dermatology, Eczema, Psoriasis, Fungal & Allergic Skin Conditions, Acne, Pigmentation, Hair Loss & Medical Cosmetology.", "క్లినికల్ డెర్మటాలజీ, ఎగ్జిమా, సోరియాసిస్, ఫంగల్ & అలెర్జీ చర్మ వ్యాధులు, మొటిమలు, మంగు మచ్చలు, జుట్టు రాలడం & మెడికల్ కాస్మటాలజీ."],
    ["Otorhinolaryngology, Head & Neck", "చెవి, ముక్కు, గొంతు & తల-మెడ విభాగం"],
    ["Comprehensive medical and surgical management of ear infections, hearing loss, sinusitis, nasal polyps, tonsillitis, vertigo, and voice disorders.", "చెవి ఇన్‌ఫెక్షన్లు, వినికిడి లోపం, సైనసైటిస్, ముక్కు పాలిప్స్, టాన్సిలైటిస్, తలతిరగడం (వర్టిగో) మరియు గొంతు సమస్యలకు సమగ్ర వైద్యం & శస్త్రచికిత్స."],
    ["Senior ENT Surgeon", "సీనియర్ ఈఎన్‌టీ సర్జన్"],
    ["Consultant ENT, Head & Neck Surgeon", "కన్సల్టెంట్ ఈఎన్‌టీ, హెడ్ & నెక్ సర్జన్"],
    ["ENT (Ear, Nose & Throat)", "ఈఎన్‌టీ (చెవి, ముక్కు & గొంతు)"],
    ["Micro-Ear Surgery, Endoscopic Sinus Surgery, Tonsil & Adenoid Care, Hearing Evaluation & Head-Neck Conditions.", "మైక్రో-ఇయర్ సర్జరీ, ఎండోస్కోపిక్ సైనస్ సర్జరీ, టాన్సిల్స్ & అడినాయిడ్ చికిత్స, వినికిడి పరీక్షలు & తల-మెడ శస్త్రచికిత్సలు."],
    ["Consultant ENT Surgeon", "కన్సల్టెంట్ ఈఎన్‌టీ సర్జన్"],
    ["Consultant ENT & Otorhinolaryngology Surgeon", "కన్సల్టెంట్ ఈఎన్‌టీ & ఓటోరినోలారింగాలజీ సర్జన్"],
    ["Sinusitis & Nasal Allergy Management, Vertigo & Balance Disorders, Throat & Voice Care, and Endoscopic ENT Procedures.", "సైనసైటిస్ & ముక్కు అలెర్జీ చికిత్స, వర్టిగో (తలతిరగడం), గొంతు & స్వర సమస్యలు మరియు ఎండోస్కోపిక్ ఈఎన్‌టీ చికిత్సలు."],
    ["Reconstructive, Microvascular & Aesthetic Surgery", "రీకన్‌స్ట్రక్టివ్, మైక్రోవాస్కులర్ & ప్లాస్టిక్ సర్జరీ"],
    ["Super-speciality plastic and reconstructive surgery for trauma reconstruction, burn management, diabetic foot salvage, hand surgery, and aesthetic procedures.", "ప్రమాద గాయాల పునర్నిర్మాణం, కాలిన గాయాల చికిత్స, డయాబెటిక్ ఫుట్ సంరక్షణ, చేతి శస్త్రచికిత్స మరియు కాస్మెటిక్ సర్జరీల కోసం సూపర్-స్పెషాలిటీ ప్లాస్టిక్ సర్జరీ."],
    ["MCh Super-Specialist", "MCh సూపర్-స్పెషలిస్ట్"],
    ["Super-Speciality Consultant Plastic & Reconstructive Surgeon", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ ప్లాస్టిక్ & రీకన్‌స్ట్రక్టివ్ సర్జన్"],
    ["Plastic Surgery", "ప్లాస్టిక్ సర్జరీ"],
    ["Reconstructive & Microvascular Surgery, Post-Trauma & Burn Reconstruction, Scar Revision & Aesthetic Plastic Surgery.", "రీకన్‌స్ట్రక్టివ్ & మైక్రోవాస్కులర్ సర్జరీ, ట్రామా & కాలిన గాయాల ప్లాస్టిక్ సర్జరీ, మచ్చల సవరణ & కాస్మెటిక్ ప్లాస్టిక్ సర్జరీ."],
    ["Super-Speciality Consultant Plastic & Microvascular Surgeon", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ ప్లాస్టిక్ & మైక్రోవాస్కులర్ సర్జన్"],
    ["Hand & Facial Trauma Reconstruction, Diabetic Foot & Chronic Wound Salvage, Microvascular Tissue Transfer & Cosmetic Surgery.", "చేతి & ముఖ గాయాల రీకన్‌స్ట్రక్షన్, డయాబెటిక్ ఫుట్ & దీర్ఘకాలిక పుండ్ల చికిత్స, మైక్రోవాస్కులర్ సర్జరీ & కాస్మెటిక్ సర్జరీ."],
    ["Brain, Stroke & Nerve Medicine", "మెదడు, స్ట్రోక్ & నరాల వైద్యం"],
    ["Super-speciality management of stroke, epilepsy, migraine, neuropathy, vertigo, and movement disorders.", "పక్షవాతం (స్ట్రోక్), ఫిట్స్ (ఎపిలెప్సీ), మైగ్రేన్ తలనొప్పి, నరాల బలహీనత, వర్టిగో మరియు వణుకు వ్యాధులకు సూపర్-స్పెషాలిటీ వైద్యం."],
    ["DM Super-Specialist", "DM సూపర్-స్పెషలిస్ట్"],
    ["Super-Speciality Consultant Neurologist", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ న్యూరాలజిస్ట్"],
    ["Acute Stroke Management, Epilepsy & Seizure Disorders, Chronic Migraine & Headache, Peripheral Neuropathy & Parkinson's Care.", "అక్యూట్ స్ట్రోక్ (పక్షవాతం) చికిత్స, ఫిట్స్ & మూర్ఛ వ్యాధులు, దీర్ఘకాలిక మైగ్రేన్ & తలనొప్పి, పెరిఫెరల్ న్యూరోపతి & పార్కిన్సన్స్ సంరక్షణ."],
    ["Brain & Spine Neurosurgery", "మెదడు & వెన్నెముక న్యూరోసర్జరీ"],
    ["Super-speciality surgical intervention for head trauma, intracranial hemorrhage, brain tumors, and spinal disc disorders.", "తలకు తగిలిన గాయాలు, మెదడులో రక్తస్రావం, బ్రెయిన్ ట్యూమర్లు మరియు వెన్నెముక డిస్క్ సమస్యలకు సూపర్-స్పెషాలిటీ శస్త్రచికిత్స."],
    ["Super-Speciality Consultant Neurosurgeon (Brain & Spine)", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ న్యూరోసర్జన్ (మెదడు & వెన్నెముక)"],
    ["Neuro Surgeon (Neurosurgery)", "న్యూరో సర్జన్ (న్యూరోసర్జరీ)"],
    ["Head Injury & Neuro-Trauma Surgery, Micro-Neurosurgery, Spine & Disc Prolapse Surgery, Brain Hemorrhage & Tumor Care.", "తల గాయాలు & న్యూరో-ట్రామా సర్జరీ, మైక్రో-న్యూరోసర్జరీ, వెన్నెముక & డిస్క్ సర్జరీ, మెదడు రక్తస్రావం & ట్యూమర్ చికిత్స."],
    ["Heart & Cardiovascular Medicine", "గుండె & రక్తనాళాల వైద్యం"],
    ["Comprehensive cardiac evaluations, ECG & echo diagnostics, hypertension, coronary artery disease, and heart failure management.", "సమగ్ర గుండె పరీక్షలు, ఈసీజీ & ఎకో డయాగ్నస్టిక్స్, అధిక రక్తపోటు, కరోనరీ ఆర్టరీ వ్యాధి మరియు హార్ట్ ఫెయిల్యూర్ చికిత్స."],
    ["Super-Speciality Consultant Cardiologist", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ కార్డియాలజిస్ట్"],
    ["Ischemic Heart Disease, Resistant Hypertension, Heart Failure, Arrhythmia Evaluation, 12-Lead ECG & Preventive Cardiology.", "ఇస్కీమిక్ హార్ట్ డిసీజ్, అధిక రక్తపోటు నియంత్రణ, హార్ట్ ఫెయిల్యూర్, గుండె దడ (అరిథ్మియా), 12-లీడ్ ఈసీజీ & నివారణ గుండె వైద్యం."],
    ["Digestive, Liver & Pancreatic Care", "జీర్ణకోశ, కాలేయ & క్లోమగ్రంథి సంరక్షణ"],
    ["Super-speciality medical gastroenterology and hepatology for acid-peptic disease, liver disorders, IBS, and endoscopy.", "ఎసిడిటీ-అల్సర్ వ్యాధులు, కాలేయ రుగ్మతలు, ఐబీఎస్ మరియు ఎండోస్కోపీ కోసం సూపర్-స్పెషాలిటీ మెడికల్ గ్యాస్ట్రోఎంటరాలజీ & హెపటాలజీ."],
    ["Super-Speciality Consultant Medical Gastroenterologist & Hepatologist", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ మెడికల్ గ్యాస్ట్రోఎంటరాలజిస్ట్ & హెపటాలజిస్ట్"],
    ["Peptic Ulcer & GERD, Fatty Liver & Hepatitis, Pancreatic & Biliary Disorders, Inflammatory Bowel Disease & Endoscopic Diagnostics.", "పెప్టిక్ అల్సర్ & గ్యాస్ట్రైటిస్, ఫ్యాటీ లివర్ & హెపటైటిస్, ప్యాంక్రియాటిక్ & పిత్తాశయ వ్యాధులు, ప్రేగు వ్యాధులు & ఎండోస్కోపీ పరీక్షలు."],
    ["Kidney & Renal Super-Speciality", "కిడ్నీ & రీనల్ సూపర్-స్పెషాలిటీ"],
    ["Super-speciality renal care for acute and chronic kidney disease (CKD), diabetic nephropathy, proteinuria, electrolyte imbalances, and renal hypertension.", "అక్యూట్ మరియు క్రానిక్ కిడ్నీ వ్యాధి (CKD), డయాబెటిక్ నెఫ్రోపతి, ప్రోటీన్యూరియా, ఎలక్ట్రోలైట్ అసమతుల్యత మరియు రీనల్ హైపర్‌టెన్షన్ కోసం సూపర్-స్పెషాలిటీ కిడ్నీ వైద్యం."],
    ["Super-Speciality Consultant Nephrologist & Renal Physician", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ నెఫ్రాలజిస్ట్ & కిడ్నీ వైద్య నిపుణులు"],
    ["Chronic Kidney Disease (CKD), Diabetic & Hypertensive Nephropathy, Acute Kidney Injury, Electrolyte Disorders & Renal Care.", "దీర్ఘకాలిక కిడ్నీ వ్యాధి (CKD), డయాబెటిక్ & హైపర్‌టెన్సివ్ నెఫ్రోపతి, అక్యూట్ కిడ్నీ ఇంజ్యూరీ, ఎలక్ట్రోలైట్ రుగ్మతలు & సమగ్ర కిడ్నీ సంరక్షణ."],
    ["Super-Speciality Consultant Nephrologist", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ నెఫ్రాలజిస్ట్"],
    ["Glomerular Diseases, Proteinuria & Hematuria Evaluation, Critical Care Nephrology, Renal Infections & Preventive Kidney Health.", "గ్లోమెరులర్ వ్యాధులు, మూత్రంలో ప్రోటీన్ & రక్తం పరీక్షలు, క్రిటికల్ కేర్ నెఫ్రాలజీ, కిడ్నీ ఇన్‌ఫెక్షన్లు & నివారణ కిడ్నీ ఆరోగ్యం."],
    ["Endo-Urology, Kidney Stones & Prostate Care", "ఎండో-యూరాలజీ, కిడ్నీ రాళ్లు & ప్రోస్టేట్ సంరక్షణ"],
    ["Super-speciality urological surgery and medical management for kidney stones, prostate enlargement, urinary tract infections, bladder conditions, and reconstructive urology.", "కిడ్నీలో రాళ్లు, ప్రోస్టేట్ గ్రంథి వాపు, మూత్రనాళ ఇన్‌ఫెక్షన్లు, మూత్రాశయ సమస్యలు మరియు రీకన్‌స్ట్రక్టివ్ యూరాలజీ కోసం సూపర్-స్పెషాలిటీ యూరాలజీ శస్త్రచికిత్సలు."],
    ["Super-Speciality Consultant Urologist & Endo-UroSurgeon", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ యూరాలజిస్ట్ & ఎండో-యూరోసర్జన్"],
    ["Endo-Urology, Minimally Invasive Kidney & Ureteric Stone Surgery, Prostate Care (TURP), UTI & Bladder Disorders.", "ఎండో-యూరాలజీ, కిడ్నీ & మూత్రనాళ రాళ్ల లేజర్/కీహోల్ సర్జరీ, ప్రోస్టేట్ చికిత్స (TURP), యూటీఐ & మూత్రాశయ రుగ్మతలు."],
    ["Super-Speciality Consultant Urologist & Reconstructive Uro-Surgeon", "సూపర్-స్పెషాలిటీ కన్సల్టెంట్ యూరాలజిస్ట్ & రీకన్‌స్ట్రక్టివ్ యూరో-సర్జన్"],
    ["Reconstructive Urology, Laser Stone Treatment, Male Urological Health, Laparoscopic Uro-Surgery & Complex Urinary Disorders.", "రీకన్‌స్ట్రక్టివ్ యూరాలజీ, లేజర్ కిడ్నీ స్టోన్ చికిత్స, పురుషుల యూరాలజీ ఆరోగ్యం, లాపరోస్కోపిక్ యూరో-సర్జరీ & సంక్లిష్ట మూత్రకోశ వ్యాధులు."],

    // Health Blog Page & Blog Detail Article phrases (100% Telugu Coverage)
    ["Health & Medical Guidance Blog", "ఆరోగ్య & వైద్య మార్గదర్శక బ్లాగ్"],
    ["Health Blog & Guidance", "ఆరోగ్య బ్లాగ్ & వైద్య మార్గదర్శకాలు"],
    ["GJS Hospital Health & Medical Guidance", "జీజేఎస్ హాస్పిటల్ ఆరోగ్య & వైద్య మార్గదర్శక సమాచారం"],
    ["Clinical Insights & Patient Guidance", "క్లినికల్ సమాచారం & రోగుల మార్గదర్శకత్వం"],
    ["Evidence-based medical advice, senior healthcare guidance, preventive health awareness, and practical wellness articles from Dr. Abhilash Jain Bhansali and our multi-speciality clinical team in Madhurawada, Visakhapatnam.", "విశాఖపట్నం, మధురవాడలోని డాక్టర్ అభిలాష్ జైన్ భన్సాలీ మరియు మా మల్టీ-స్పెషాలిటీ వైద్య బృందం నుండి శాస్త్రీయ వైద్య సలహాలు, వయోవృద్ధుల ఆరోగ్య మార్గదర్శకాలు, వ్యాధి నివారణ అవగాహన మరియు ఆచరణాత్మక ఆరోగ్య వ్యాసాలు."],
    ["Reviewed by Consultant Physician", "కన్సల్టెంట్ ఫిజీషియన్‌చే సమీక్షించబడింది"],
    ["Approved Clinical Specialities", "ఆమోదించబడిన క్లినికల్ విభాగాలు"],
    ["Madhurawada Community Care", "మధురవాడ సామాజిక ఆరోగ్య సంరక్షణ"],
    ["All Articles", "అన్ని వ్యాసాలు"],
    ["Geriatrics & Elderly Care", "జెరియాట్రిక్స్ & వయోవృద్ధుల సంరక్షణ"],
    ["Child & Mother Health", "పిల్లల & స్త్రీల ఆరోగ్యం"],
    ["Diabetes & Lifestyle", "మధుమేహం & జీవనశైలి"],
    ["Emergency & Critical Care", "అత్యవసర & క్రిటికల్ కేర్"],
    ["Featured Clinical Guide", "ప్రత్యేక క్లినికల్ గైడ్"],
    ["By Dr. Abhilash Jain Bhansali (MD General Medicine, Geriatrician)", "డాక్టర్ అభిలాష్ జైన్ భన్సాలీ (ఎండీ జనరల్ మెడిసిన్, జెరియాట్రిషియన్)"],
    ["Clinical Guidance", "వైద్య మార్గదర్శకత్వం"],
    ["6 Min Read", "6 నిమిషాల పఠనం"],
    ["5 Min Read", "5 నిమిషాల పఠనం"],
    ["4 Min Read", "4 నిమిషాల పఠనం"],
    ["GJS Geriatric Medicine", "జీజేఎస్ జెరియాట్రిక్ మెడిసిన్"],
    ["Read Full Clinical Article", "పూర్తి క్లినికల్ వ్యాసం చదవండి"],
    ["Book Geriatric Consultation", "జెరియాట్రిక్ కన్సల్టేషన్ బుక్ చేయండి"],
    ["Comprehensive Geriatric Care: Supporting Healthy Ageing & Managing Chronic Illnesses in Seniors", "సమగ్ర జెరియాట్రిక్ సంరక్షణ: వయోవృద్ధులలో ఆరోగ్యకరమైన వృద్ధాప్యం & దీర్ఘకాలిక వ్యాధుల నిర్వహణ"],
    ["As senior family members age, multiple health conditions often interact simultaneously. Dr. Abhilash Jain Bhansali shares practical medical advice on safe medication reviews, preventing falls, regular cognitive assessments, and comprehensive care tailored for elderly patients in Madhurawada.", "కుటుంబంలోని పెద్దలకు వయస్సు పెరిగేకొద్దీ అనేక ఆరోగ్య సమస్యలు ఒకేసారి తలెత్తుతాయి. సురక్షితమైన మందుల సమీక్ష, కింద పడకుండా నివారించడం, జ్ఞాపకశక్తి పరీక్షలు మరియు మధురవాడలోని వయోవృద్ధులకు ప్రత్యేకంగా అందించే సమగ్ర సంరక్షణపై డాక్టర్ అభిలాష్ జైన్ భన్సాలీ ఆచరణాత్మక వైద్య సలహాలను అందిస్తున్నారు."],
    ["Surgery", "శస్త్రచికిత్స"],
    ["Laparoscopic Care", "లాపరోస్కోపిక్ సంరక్షణ"],
    ["Why Laparoscopic Surgery Is Safer: Faster Recovery & Minimal Scarring", "లాపరోస్కోపిక్ సర్జరీ ఎందుకు సురక్షితం: వేగవంతమైన కోలుకోవడం & తక్కువ మచ్చలు"],
    ["Modern minimally invasive techniques allow appendectomy, gallbladder removal, and hernia repairs through keyhole incisions with minimal blood loss and early hospital discharge.", "ఆధునిక కీహోల్ (లాపరోస్కోపిక్) శస్త్రచికిత్స ద్వారా అపెండిసైటిస్, పిత్తాశయ రాళ్లు (గాల్‌బ్లాడర్) మరియు హెర్నియా ఆపరేషన్లను అతి తక్కువ రక్తస్రావంతో చేసి, త్వరగా ఆసుపత్రి నుండి డిశ్చార్జ్ అయ్యేలా చేస్తాయి."],
    ["GJS Surgery OT", "జీజేఎస్ సర్జరీ ఆపరేషన్ థియేటర్"],
    ["Essential Child Immunization & Monsoon Health: A Parent's Practical Checklist", "పిల్లల టీకాలు & వర్షాకాల ఆరోగ్య సంరక్షణ: తల్లిదండ్రులకు మార్గదర్శకాలు"],
    ["Protecting children from viral fevers, seasonal infections, and waterborne illnesses in coastal Visakhapatnam, along with timely childhood vaccination schedules.", "విశాఖపట్నం తీరప్రాంతంలో వైరల్ జ్వరాలు, సీజనల్ ఇన్ఫెక్షన్లు మరియు నీటి ద్వారా వచ్చే వ్యాధుల నుండి పిల్లలను రక్షించడంతో పాటు సకాలంలో అందించాల్సిన బాల్య టీకాల పూర్తి సమాచారం."],
    ["Vaccination Wing", "వ్యాక్సినేషన్ విభాగం"],
    ["Endocrinology", "ఎండోక్రైనాలజీ"],
    ["Diabetes Care", "మధుమేహ సంరక్షణ"],
    ["Managing Type 2 Diabetes: Beyond Daily Glucose to Protecting Vital Organs", "టైప్ 2 మధుమేహం నిర్వహణ: రక్తంలో చక్కెర నియంత్రణ మరియు ముఖ్య అవయవాల రక్షణ"],
    ["Why long-term HbA1c control safeguards your kidneys, eyes, and heart. Practical dietary adjustments and clinical monitoring guidance from our medical desk.", "దీర్ఘకాలిక HbA1c నియంత్రణ మీ కిడ్నీలు, కళ్లు మరియు గుండెను ఎలా కాపాడుతుందో తెలుసుకోండి. మా వైద్య బృందం నుండి ఆచరణాత్మక ఆహార నియమాలు మరియు పర్యవేక్షణ సూచనలు."],
    ["Maternal Care", "మాతృత్వ సంరక్షణ"],
    ["Safe Pregnancy & Antenatal Health: Nutrition, Routine Scans & Delivery Care", "సురక్షిత గర్భధారణ & ప్రసవ సంరక్షణ: పోషకాహారం, స్కానింగ్‌లు మరియు నిపుణుల సలహాలు"],
    ["A trimester-by-trimester guide to prenatal ultrasound scans, maternal nutrition, blood pressure vigilance, and 24/7 institutional delivery support at GJS.", "గర్భధారణ సమయంలో త్రైమాసికాల వారీగా అల్ట్రాసౌండ్ స్కాన్‌లు, గర్భిణీల పోషకాహారం, రక్తపోటు పర్యవేక్షణ మరియు జీజేఎస్ ఆసుపత్రిలో 24/7 సురక్షిత ప్రసవ సేవలపై సమగ్ర గైడ్."],
    ["Gynaecology Wing", "గైనకాలజీ విభాగం"],
    ["Protecting Your Kidneys: Hydration, Creatinine Monitoring & Warning Signs", "మూత్రపిండాల రక్షణ: నీటి వినియోగం, క్రియాటినిన్ పర్యవేక్షణ & హెచ్చరిక సంకేతాలు"],
    ["Recognizing silent kidney stress early. How controlling blood pressure and routine laboratory creatinine tests help prevent chronic renal disease.", "కిడ్నీలపై పడే భారాన్ని ముందుగానే గుర్తించడం ఎలా? రక్తపోటు నియంత్రణ మరియు సాధారణ క్రియాటినిన్ ల్యాబ్ పరీక్షలు దీర్ఘకాలిక కిడ్నీ వ్యాధులను నివారించడంలో ఎలా సహాయపడతాయో తెలుసుకోండి."],
    ["Critical Response", "అత్యవసర వైద్య స్పందన"],
    ["Acute Emergency Signs & The Golden Hour: Why Rapid Response Saves Lives", "అత్యవసర వైద్య లక్షణాలు & గోల్డెన్ అవర్: సత్వర స్పందన ప్రాణాలను ఎలా కాపాడుతుంది"],
    ["Recognizing severe breathlessness, stroke signs, sudden chest pain, and head injuries. How GJS emergency wing and 24-hour ambulance provide immediate clinical care.", "తీవ్రమైన శ్వాస ఆడకపోవడం, పక్షవాతం లక్షణాలు, ఆకస్మిక ఛాతీ నొప్పి మరియు తల గాయాలను వెంటనే గుర్తించడం ఎలా? జీజేఎస్ 24/7 అత్యవసర విభాగం మరియు అంబులెన్స్ సేవలు అందించే తక్షణ చికిత్స."],
    ["24/7 Ambulance", "24/7 అంబులెన్స్"],
    ["Chief Consultant", "చీఫ్ కన్సల్టెంట్"],
    ["MBBS, MD (General Medicine)", "ఎంబీబీఎస్, ఎండీ (జనరల్ మెడిసిన్)"],
    ["Providing compassionate, evidence-based clinical consultations for adults, seniors, and multi-morbidity patients in Madhurawada.", "మధురవాడలో పెద్దలు, వయోవృద్ధులు మరియు బహుళ ఆరోగ్య సమస్యలు ఉన్న రోగులకు దయతో కూడిన, శాస్త్రీయ వైద్య సంప్రదింపులను అందిస్తున్నారు."],
    ["Book Consultation: 7981225781", "కన్సల్టేషన్ బుకింగ్: 7981225781"],
    ["24/7 Emergency Wing", "24/7 అత్యవసర విభాగం"],
    ["Medical Emergency or Ambulance?", "అత్యవసర వైద్య సహాయం లేదా అంబులెన్స్ కావాలా?"],
    ["Our trauma and emergency team is on duty 24 hours a day with 50 inpatient beds, ICU support, and on-call ambulance dispatch.", "50 ఇన్‌పేషెంట్ పడకలు, ఐసీయూ సదుపాయం మరియు తక్షణ అంబులెన్స్ సేవలతో మా ట్రామా మరియు అత్యవసర వైద్య బృందం 24 గంటలూ విధుల్లో ఉంటుంది."],
    ["Call Helpline: 7981225781", "హెల్ప్‌లైన్‌కు కాల్ చేయండి: 7981225781"],
    ["Clinical Specialities", "క్లినికల్ ప్రత్యేక విభాగాలు"],
    ["GJS Hospital Facilities", "జీజేఎస్ ఆసుపత్రి సదుపాయాలు"],
    ["Comprehensive clinical infrastructure under one roof in Madhurawada, Visakhapatnam:", "విశాఖపట్నం, మధురవాడలో ఒకే పైకప్పు కింద సమగ్ర వైద్య సదుపాయాలు:"],
    ["50 Inpatient Beds", "50 ఇన్‌పేషెంట్ పడకలు"],
    ["24/7 ICU Wing", "24/7 ఐసీయూ విభాగం"],
    ["Laparoscopy OT", "లాపరోస్కోపీ ఆపరేషన్ థియేటర్"],
    ["24/7 Pharmacy", "24/7 ఫార్మసీ"],
    ["Pathology Lab", "పాథాలజీ ల్యాబ్"],
    ["Ultrasound & ECG", "అల్ట్రాసౌండ్ & ఈసీజీ"],
    ["Have a Medical Question or Need Clinical Advice?", "మీకు ఏదైనా వైద్య సందేహం ఉందా లేదా నిపుణుల సలహా కావాలా?"],
    ["Our medical desk and experienced nursing staff are available around the clock to assist you and your family in Madhurawada, Visakhapatnam.", "విశాఖపట్నం, మధురవాడలో మీకు మరియు మీ కుటుంబానికి సహాయం చేయడానికి మా మెడికల్ డెస్క్ మరియు అనుభవజ్ఞులైన నర్సింగ్ సిబ్బంది 24 గంటలూ అందుబాటులో ఉంటారు."],
    ["Call 24/7 Helpline: 7981225781", "24/7 హెల్ప్‌లైన్‌కు కాల్ చేయండి: 7981225781"],
    ["Trusted 50-bed multi-speciality hospital in Madhurawada providing round-the-clock emergency care, ICU, operation theatre with laparoscopy, pharmacy, laboratory, and comprehensive medical specialities.", "24 గంటల అత్యవసర సంరక్షణ, ఐసీయూ, లాపరోస్కోపీ ఆపరేషన్ థియేటర్, ఫార్మసీ, ల్యాబొరేటరీ మరియు సమగ్ర వైద్య విభాగాలను అందిస్తున్న మధురవాడలోని నమ్మకమైన 50 పడకల మల్టీ-స్పెషాలిటీ ఆసుపత్రి."],
    ["Back to All Health Articles", "తిరిగి అన్ని ఆరోగ్య వ్యాసాలకు"],
    // Blog Detail Article Body phrases
    ["Comprehensive Geriatric Care", "సమగ్ర వయోవృద్ధుల వైద్య సంరక్షణ"],
    ["A physician's practical guide for elderly adults and their families in Visakhapatnam on medication safety, mobility preservation, and cognitive wellness.", "మందుల భద్రత, చలనశీలత రక్షణ మరియు మానసిక ఆరోగ్యంపై విశాఖపట్నంలోని వయోవృద్ధులు మరియు వారి కుటుంబాలకు వైద్యుల ఆచరణాత్మక మార్గదర్శి."],
    ["MBBS, MD (General Medicine) — Consultant Physician & Geriatrician", "ఎంబీబీఎస్, ఎండీ (జనరల్ మెడిసిన్) — కన్సల్టెంట్ ఫిజీషియన్ & జెరియాట్రిషియన్"],
    ["Published by GJS Clinical Desk", "జీజేఎస్ క్లినికల్ డెస్క్ ద్వారా ప్రచురించబడింది"],
    ["Ageing is a natural phase of life, but it brings unique physiological changes that require nuanced, compassionate medical attention. Unlike younger patients who often visit a physician for a single acute illness, elderly individuals typically navigate a combination of interconnected chronic conditions — such as hypertension, diabetes, osteoarthritis, mild memory loss, or kidney vulnerabilities.", "వృద్ధాప్యం అనేది జీవితంలో ఒక సహజమైన దశ, అయితే ఇది ప్రత్యేకమైన శారీరక మార్పులను తీసుకువస్తుంది, వీటికి సున్నితమైన మరియు దయతో కూడిన వైద్య శ్రద్ధ అవసరం. ఒకే తాత్కాలిక అనారోగ్యంతో డాక్టర్‌ను సంప్రదించే యువ రోగుల వలె కాకుండా, వయోవృద్ధులు సాధారణంగా అధిక రక్తపోటు, మధుమేహం, కీళ్ల నొప్పులు, స్వల్ప జ్ఞాపకశక్తి తగ్గడం లేదా కిడ్నీ సమస్యల వంటి పరస్పర సంబంధం ఉన్న దీర్ఘకాలిక వ్యాధులను ఎదుర్కొంటారు."],
    ["1. The Challenge of Polypharmacy (Multiple Medications)", "1. పాలీఫార్మసీ (అనేక మందుల వినియోగం) సవాలు"],
    ["One of the most frequent risks observed in elderly healthcare is", "వయోవృద్ధుల ఆరోగ్య సంరక్షణలో తరచుగా కనిపించే ప్రధాన ప్రమాదాలలో ఒకటి"],
    ["polypharmacy", "పాలీఫార్మసీ (అనేక మందుల వినియోగం)"],
    ["— the simultaneous use of five or more medications prescribed by different specialists over many years. As metabolism slows with age, liver and kidney clearance of drugs changes significantly.", "— అంటే అనేక సంవత్సరాలుగా వివిధ నిపుణులు సూచించిన ఐదు లేదా అంతకంటే ఎక్కువ మందులను ఒకేసారి వాడటం. వయస్సుతో పాటు జీవక్రియ నెమ్మదించే కొద్దీ, కాలేయం మరియు మూత్రపిండాల ద్వారా మందుల శుద్ధి ప్రక్రియలో గణనీయమైన మార్పులు వస్తాయి."],
    ["Doctor's Advice:", "డాక్టర్ సలహా:"],
    ["Bring every medication bottle, supplement, and over-the-counter painkiller to your physician consultation every 6 months. A periodic medication audit helps eliminate duplicate prescriptions and prevents harmful drug-drug interactions.", "ప్రతి 6 నెలలకు ఒకసారి మీరు డాక్టర్ కన్సల్టేషన్‌కు వచ్చేటప్పుడు మీరు వాడుతున్న ప్రతి మందుల సీసా, విటమిన్ సప్లిమెంట్లు మరియు పెయిన్‌కిల్లర్లను తప్పనిసరిగా తీసుకురండి. కాలానుగుణ మందుల సమీక్ష వల్ల నకిలీ మందులను తొలగించవచ్చు మరియు మందుల మధ్య జరిగే హానికరమైన దుష్ప్రభావాలను నివారించవచ్చు."],
    ["2. Preserving Mobility & Preventing Accidental Falls", "2. చలనశీలతను కాపాడుకోవడం & ప్రమాదవశాత్తు కింద పడకుండా నివారించడం"],
    ["A fall in an elderly individual is never just an accident; it can lead to hip fractures, prolonged immobilization, and a sudden decline in quality of life. Common causes include postural hypotension (sudden drop in blood pressure upon standing), cataracts, muscle weakness (sarcopenia), or joint stiffness.", "వయోవృద్ధులు కింద పడటం అనేది కేవలం ఒక సాధారణ ప్రమాదం మాత్రమే కాదు; ఇది తుంటి ఎముక విరగడం, దీర్ఘకాలం మంచానికే పరిమితం కావడం మరియు జీవన నాణ్యత తగ్గడానికి దారితీస్తుంది. నిలబడినప్పుడు ఒక్కసారిగా రక్తపోటు తగ్గడం (పోస్చురల్ హైపోటెన్షన్), కంటిశుక్లం, కండరాల బలహీనత లేదా కీళ్ల బిగుతు దీనికి ప్రధాన కారణాలు."],
    ["Home Safety Modifications:", "ఇంటి భద్రతా మార్పులు:"],
    ["Install grab rails in bathrooms, eliminate loose floor rugs, and ensure well-lit hallways at night.", "బాత్‌రూమ్‌లలో పట్టుకోవడానికి గ్రాబ్ రెయిల్స్ అమర్చండి, జారిపోయే మ్యాట్‌లను తొలగించండి మరియు రాత్రిపూట నడిచే ప్రదేశాలలో తగినంత వెలుతురు ఉండేలా చూసుకోండి."],
    ["Routine Vision & Joint Reviews:", "కంటి చూపు & కీళ్ల క్రమబద్ధమైన పరీక్షలు:"],
    ["Regular eye checks and gentle physical therapy routines maintain balance and gait stability.", "క్రమం తప్పకుండా కంటి పరీక్షలు మరియు తేలికపాటి ఫిజియోథెరపీ వ్యాయామాలు శరీర సమతుల్యతను మరియు నడక స్థిరత్వాన్ని కాపాడతాయి."],
    ["Hydration Awareness:", "తగినంత నీరు త్రాగడంపై అవగాహన:"],
    ["Many seniors consciously reduce water intake to avoid frequent urination, leading to chronic dehydration, dizziness, and urinary tract infections.", "చాలామంది పెద్దలు తరచుగా మూత్రవిసర్జనకు వెళ్లాల్సి వస్తుందని నీరు త్రాగడం తగ్గిస్తారు, దీనివల్ల డీహైడ్రేషన్, తల తిరగడం మరియు మూత్రనాళ ఇన్ఫెక్షన్లు వస్తాయి."],
    ["3. Essential Health Screenings for Seniors Over 60", "3. 60 ఏళ్లు పైబడిన పెద్దలకు అవసరమైన ఆరోగ్య పరీక్షలు"],
    ["Proactive clinical screenings prevent small silent issues from escalating into acute hospital emergencies. At GJS Multi Speciality Hospital, our geriatric evaluations focus on comprehensive baseline checks:", "ముందస్తు ఆరోగ్య పరీక్షలు చిన్నపాటి సమస్యలు తీవ్రమైన అత్యవసర పరిస్థితులుగా మారకుండా నివారిస్తాయి. జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో మా జెరియాట్రిక్ పరీక్షలు సమగ్ర ప్రాథమిక తనిఖీలపై దృష్టి పెడతాయి:"],
    ["Cardiovascular & Blood Pressure", "గుండె ఆరోగ్యం & రక్తపోటు"],
    ["Regular ECG, lipid profile, and blood pressure monitoring to detect silent arrhythmias or ischemic changes early.", "గుండె లయలో మార్పులు లేదా రక్తప్రసరణ లోపాలను ముందుగానే గుర్తించడానికి క్రమం తప్పకుండా ఈసీజీ, లిపిడ్ ప్రొఫైల్ మరియు రక్తపోటు పర్యవేక్షణ."],
    ["Kidney & Metabolic Function", "కిడ్నీ & జీవక్రియ పనితీరు"],
    ["Serum creatinine, eGFR, and HbA1c to guard against diabetic kidney disease and electrolyte imbalances.", "డయాబెటిక్ కిడ్నీ వ్యాధి మరియు ఎలక్ట్రోలైట్ అసమతుల్యత నుండి రక్షణ కోసం సీరమ్ క్రియాటినిన్, ఈజీఎఫ్ఆర్ మరియు హెచ్‌బిఎ1సి (HbA1c) పరీక్షలు."],
    ["Bone Density & Joint Health", "ఎముకల సాంద్రత & కీళ్ల ఆరోగ్యం"],
    ["Calcium, Vitamin D levels, and bone mineral evaluations to prevent osteoporosis-related fractures.", "ఆస్టియోపోరోసిస్ వల్ల కలిగే ఎముకల పగుళ్లను నివారించడానికి కాల్షియం, విటమిన్ డి స్థాయిలు మరియు ఎముకల బలం పరీక్షలు."],
    ["Cognitive & Sleep Health", "జ్ఞాపకశక్తి & నిద్ర ఆరోగ్యం"],
    ["Screening for memory lapses, depression, sleep apnea, and thyroid irregularities affecting daily vitality.", "రోజువారీ ఉత్సాహాన్ని ప్రభావితం చేసే మతిమరుపు, మానసిక కుంగుబాటు, నిద్ర సమస్యలు మరియు థైరాయిడ్ లోపాల కోసం స్క్రీనింగ్."],
    ["4. When to Seek Urgent Clinical Attention at GJS Hospital", "4. జీజేఎస్ ఆసుపత్రిలో తక్షణ వైద్య సహాయం ఎప్పుడు పొందాలి"],
    ["Seniors often exhibit", "తీవ్రమైన ఇన్ఫెక్షన్లు లేదా గుండె సమస్యల సమయంలో వయోవృద్ధులు తరచుగా"],
    ["atypical symptoms", "అసాధారణ లక్షణాలను"],
    ["during serious infections or cardiovascular events. For example, a severe urinary or chest infection in an elderly person may not produce a high fever, but may manifest as sudden confusion, drowsiness, refusal to eat, or unsteady gait.", "ప్రదర్శిస్తారు. ఉదాహరణకు, వయోవృద్ధులలో తీవ్రమైన మూత్ర లేదా ఛాతీ ఇన్ఫెక్షన్ వచ్చినప్పుడు అధిక జ్వరం రాకపోవచ్చు, కానీ ఆకస్మిక గందరగోళం, మత్తుగా ఉండటం, ఆహారం తినకపోవడం లేదా నడకలో తడబాటుగా కనిపించవచ్చు."],
    ["Do not dismiss sudden changes in mental alertness, localized weakness, persistent vomiting, or sudden shortness of breath. The 24/7 Emergency Wing and Intensive Care Unit (ICU) at GJS Multi Speciality Hospital in Madhurawada are fully equipped with round-the-clock doctors and continuous vital monitoring.", "మానసిక చురుకుదనంలో ఆకస్మిక మార్పులు, శరీర భాగాలలో బలహీనత, నిరంతర వాంతులు లేదా ఆకస్మిక శ్వాస ఆడకపోవడాన్ని అశ్రద్ధ చేయవద్దు. మధురవాడలోని జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్ యొక్క 24/7 అత్యవసర విభాగం మరియు ఐసీయూ 24 గంటల వైద్యులు మరియు నిరంతర పర్యవేక్షణతో పూర్తిస్థాయిలో సన్నద్ధంగా ఉన్నాయి."],
    ["Consult Dr. Abhilash Jain Bhansali", "డాక్టర్ అభిలాష్ జైన్ భన్సాలీని సంప్రదించండి"],
    ["Consultant Physician & Geriatrician | GJS Multi Speciality Hospital, Madhurawada", "కన్సల్టెంట్ ఫిజీషియన్ & జెరియాట్రిషియన్ | జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్, మధురవాడ"],

    // All-Page Complete Telugu Coverage (Home, About, Facilities, Specialities, Gallery, Contact, Help, Privacy, Terms, 404 & Modals)
    ["GJS Multi Specialty Hospital", "జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్"],
    ["GJS Multi Speciality Hospital", "జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్"],
    ["Initializing Clinical Portal…", "క్లినికల్ పోర్టల్ ప్రారంభమవుతోంది…"],
    ["Initializing Clinical Portal...", "క్లినికల్ పోర్టల్ ప్రారంభమవుతోంది…"],
    ["Connect With Us:", "మాతో కనెక్ట్ అవ్వండి:"],
    ["Powered by Win Win", "విన్ విన్ ద్వారా రూపొందించబడింది"],
    ["Suite & Single Rooms", "సూట్ & సింగిల్ రూమ్‌లు"],
    ["Departments & Clinical Care", "వైద్య విభాగాలు & క్లినికల్ సంరక్షణ"],
    ["In-House Lab, ECG & Ultrasound", "ఇన్-హౌస్ ల్యాబ్, ఈసీజీ & అల్ట్రాసౌండ్ స్కానింగ్"],
    ["Patient Full Name", "రోగి పూర్తి పేరు"],
    ["Phone Number (10 Digits)", "ఫోన్ నంబర్ (10 అంకెలు)"],
    ["e.g. Ramesh Kumar", "ఉదా: రమేష్ కుమార్"],
    ["e.g. 9876543210", "ఉదా: 9876543210"],
    ["Please describe briefly (e.g. consultation, symptoms, routine checkup)...", "దయచేసి క్లుప్తంగా వివరించండి (ఉదా: కన్సల్టేషన్, లక్షణాలు, సాధారణ పరీక్ష)..."],
    ["Search speciality (e.g. Surgery, Paediatrics, Cardiology)...", "వైద్య విభాగాన్ని వెతకండి (ఉదా: సర్జరీ, పీడియాట్రిక్స్, కార్డియాలజీ)..."],
    ["MIG-223, Opp. ICICI Bank, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam, Andhra Pradesh 530041, India", "MIG-223, ఐసీఐసీఐ బ్యాంక్ ఎదురుగా, మిథిలాపురి వుడా కాలనీ, మధురవాడ, విశాఖపట్నం, ఆంధ్రప్రదేశ్ 530041, భారతదేశం"],
    ["MIG-223, Opposite ICICI Bank, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam, Andhra Pradesh 530041, India.", "MIG-223, ఐసీఐసీఐ బ్యాంక్ ఎదురుగా, మిథిలాపురి వుడా కాలనీ, మధురవాడ, విశాఖపట్నం, ఆంధ్రప్రదేశ్ 530041, భారతదేశం."],
    ["MIG-223, Opp. ICICI Bank, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam, AP 530041", "MIG-223, ఐసీఐసీఐ బ్యాంక్ ఎదురుగా, మిథిలాపురి వుడా కాలనీ, మధురవాడ, విశాఖపట్నం, ఆంధ్రప్రదేశ్ 530041"],
    ["© 2026 GJS Multi Speciality Hospital. All rights reserved.", "© 2026 జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్. సర్వహక్కులు ప్రత్యేకించబడ్డాయి."],
    ["Cashless Insurance Support", "క్యాష్‌లెస్‌ ఇన్సూరెన్స్ మద్దతు"],
    ["15 Units", "15 యూనిట్లు"],
    ["Verified Medical Facilities", "ఆమోదించబడిన వైద్య సదుపాయాలు"],
    ["Ambulance & Pharmacy", "అంబులెన్స్ & ఫార్మసీ"],
    ["Capacity: 50 Beds", "సామర్థ్యం: 50 పడకలు"],
    ["Surgery & Care", "శస్త్రచికిత్స & సంరక్షణ"],
    ["Surgical & Nursing Care", "శస్త్రచికిత్స & నర్సింగ్ సంరక్షణ"],
    ["Sterile Surgical Suite", "స్టెరైల్ సర్జికల్ సూట్"],
    ["Round-the-clock Experienced Nursing Staff", "24 గంటల అనుభవజ్ఞులైన నర్సింగ్ సిబ్బంది"],
    ["Continuous Inpatient Monitoring", "నిరంతర ఇన్‌పేషెంట్ పర్యవేక్షణ"],
    ["Diagnostics, Pharmacy & Prevention", "డయాగ్నస్టిక్స్, ఫార్మసీ & వ్యాధి నివారణ"],
    ["In-house laboratory, imaging, and pharmaceutical services supporting accurate diagnosis and timely treatment.", "ఖచ్చితమైన రోగ నిర్ధారణ మరియు సకాలంలో చికిత్సకు తోడ్పడే ఇన్-హౌస్ ల్యాబొరేటరీ, ఇమేజింగ్ మరియు ఫార్మసీ సేవలు."],
    ["Clinical Diagnostics", "క్లినికల్ డయాగ్నస్టిక్స్"],
    ["In-house clinical pathology testing, hematology, biochemistry, and diagnostic investigations providing dependable and rapid test reporting for physicians and patients.", "వైద్యులు మరియు రోగులకు నమ్మకమైన, వేగవంతమైన పరీక్షా ఫలితాలను అందించే ఇన్-హౌస్ క్లినికల్ పాథాలజీ, హెమటాలజీ, బయోకెమిస్ట్రీ మరియు డయాగ్నస్టిక్ పరీక్షలు."],
    ["Diagnostic ultrasound sonography for abdominal evaluation, pelvic imaging, obstetric tracking, and soft-tissue diagnostic assessments.", "పొత్తికడుపు పరీక్షలు, పెల్విక్ ఇమేజింగ్, గర్భధారణ పర్యవేక్షణ మరియు మృదు కణజాల నిర్ధారణ కోసం డయాగ్నస్టిక్ అల్ట్రాసౌండ్ సోనోగ్రఫీ."],
    ["Routine and preventative immunization programs for newborns, infants, children, and adults, administered under clinical hygiene standards.", "నవజాత శిశువులు, పసిపిల్లలు, పిల్లలు మరియు పెద్దలకు క్లినికల్ పరిశుభ్రత ప్రమాణాలతో అందించే సాధారణ మరియు ముందస్తు వ్యాధి నిరోధక టీకా కార్యక్రమాలు."],
    ["Need Admission or Facility Information?", "అడ్మిషన్ లేదా ఆసుపత్రి సదుపాయాల సమాచారం కావాలా?"],
    ["Our administrative desk at Madhurawada is available 24 hours a day to guide you regarding room availability, emergency admissions, and diagnostic appointments.", "గదుల లభ్యత, అత్యవసర అడ్మిషన్లు మరియు డయాగ్నస్టిక్ అపాయింట్‌మెంట్‌ల గురించి మీకు మార్గనిర్దేశం చేయడానికి మధురవాడలోని మా అడ్మినిస్ట్రేటివ్ డెస్క్ 24 గంటలూ అందుబాటులో ఉంటుంది."],
    ["Patient-First Care", "రోగికి ప్రథమ ప్రాధాన్యత గల సంరక్షణ"],
    ["Provides clinical care for women across all life stages, including routine gynecological screenings, menstrual disorders, antenatal monitoring during pregnancy, and maternal post-delivery care.", "సాధారణ గైనకాలజికల్ పరీక్షలు, రుతుక్రమ సమస్యలు, గర్భధారణ సమయంలో యాంటీనేటల్ పర్యవేక్షణ మరియు ప్రసవానంతర సంరక్షణతో సహా అన్ని వయసుల మహిళలకు సమగ్ర వైద్య సంరక్షణ."],
    ["Dedicated healthcare for newborns, infants, children, and young adolescents. Covers developmental assessments, nutritional guidance, childhood infectious illnesses, and immunization administration.", "నవజాత శిశువులు, పసిపిల్లలు, పిల్లలు మరియు కౌమారదశ వారికి ప్రత్యేక వైద్య సంరక్షణ. ఎదుగుదల పరీక్షలు, పోషకాహార మార్గదర్శకత్వం, బాల్య ఇన్ఫెక్షన్ల చికిత్స మరియు టీకాలు అందించబడతాయి."],
    ["Clinical evaluation and management of the musculoskeletal system, including bone fractures, joint pain, spinal conditions, degenerative arthritis, sports-related strains, and mobility support.", "ఎముకల పగుళ్లు, కీళ్ల నొప్పులు, వెన్నెముక సమస్యలు, ఆర్థరైటిస్, క్రీడా గాయాలు మరియు చలనశీలత మద్దతుతో కూడిన ఎముకలు మరియు కీళ్ల వైద్య సేవలు."],
    ["Respiratory Care", "శ్వాసకోశ సంరక్షణ"],
    ["Specialized in respiratory and pulmonary health, addressing breathing difficulties, asthma, chronic bronchitis, respiratory tract infections, and chronic cough syndromes.", "శ్వాస తీసుకోవడంలో ఇబ్బందులు, ఆస్తమా, క్రానిక్ బ్రాంకైటిస్, శ్వాసకోశ ఇన్ఫెక్షన్లు మరియు దీర్ఘకాలిక దగ్గు సమస్యలకు ప్రత్యేక ఊపిరితిత్తుల వైద్య సేవలు."],
    ["Diagnosis and medical management of conditions affecting the ear, nose, throat, head and neck, including sinusitis, tonsillitis, ear infections, and nasal allergies.", "సైనసైటిస్, టాన్సిలైటిస్, చెవి ఇన్ఫెక్షన్లు మరియు ముక్కు అలెర్జీలతో సహా చెవి, ముక్కు, గొంతు, తల మరియు మెడ సమస్యల నిర్ధారణ మరియు చికిత్స."],
    ["Eye care services covering vision evaluation, detection of refractive errors, conjunctivitis and ocular surface infections, and diagnostic consultations for ocular health.", "కంటి చూపు పరీక్షలు, దృష్టి లోపాల గుర్తింపు, కంటి ఇన్ఫెక్షన్ల చికిత్స మరియు సంపూర్ణ కంటి ఆరోగ్యం కోసం డయాగ్నస్టిక్ సంప్రదింపులు."],
    ["Specialized in kidney health, diagnostic evaluation of renal function, management of protein in urine, electrolyte balance, and chronic kidney disease management.", "మూత్రపిండాల ఆరోగ్యం, కిడ్నీ పనితీరు పరీక్షలు, మూత్రంలో ప్రోటీన్ సమస్య, ఎలక్ట్రోలైట్ సమతుల్యత మరియు దీర్ఘకాలిక కిడ్నీ వ్యాధుల నిర్వహణలో ప్రత్యేక వైద్య సేవలు."],
    ["Cardiovascular health services focusing on heart evaluations, 12-lead ECG diagnostics, high blood pressure (hypertension) stabilization, and preventive cardiovascular health plans.", "గుండె పరీక్షలు, 12-లీడ్ ఈసీజీ నిర్ధారణ, అధిక రక్తపోటు (హైపర్‌టెన్షన్) నియంత్రణ మరియు ముందస్తు గుండె ఆరోగ్య ప్రణాళికలపై దృష్టి సారించే కార్డియాలజీ సేవలు."],
    ["Clinical evaluation and medical management of conditions of the nervous system, including chronic headaches, migraines, neuropathies, seizure disorders, and neuro-functional assessments.", "దీర్ఘకాలిక తలనొప్పులు, మైగ్రేన్, న్యూరోపతి, మూర్ఛ వ్యాధులు మరియు నాడీ వ్యవస్థ పనితీరు పరీక్షలతో కూడిన న్యూరాలజీ వైద్య సేవలు."],
    ["Clinical care for conditions of the male and female urinary tract systems and male reproductive organs, including urinary tract infections, kidney stone consultations, and prostate assessments.", "మూత్రనాళ ఇన్ఫెక్షన్లు, కిడ్నీలో రాళ్ల సంప్రదింపులు మరియు ప్రోస్టేట్ పరీక్షలతో సహా స్త్రీ, పురుష మూత్ర వ్యవస్థ సమస్యలకు సమగ్ర యూరాలజీ సంరక్షణ."],
    ["Compassionate and focused clinical healthcare tailored to the unique physiological and medical needs of elderly adults, managing multiple co-morbidities, mobility concerns, and preventative wellness.", "వయోవృద్ధుల ప్రత్యేక శారీరక మరియు వైద్య అవసరాలకు అనుగుణంగా బహుళ దీర్ఘకాలిక వ్యాధులు, చలనశీలత సమస్యలు మరియు ముందస్తు ఆరోగ్య రక్షణను అందించే దయగల జెరియాట్రిక్ సంరక్షణ."],
    ["Specialized management of endocrine conditions, diabetes mellitus, blood glucose monitoring, thyroid gland disorders, and metabolic counseling for long-term health stabilization.", "మధుమేహం (డయాబెటిస్), రక్తంలో చక్కెర నియంత్రణ, థైరాయిడ్ గ్రంథి సమస్యలు మరియు హార్మోన్ల రుగ్మతలకు ప్రత్యేక ఎండోక్రైనాలజీ వైద్య సేవలు."],
    ["Need Help Choosing the Right Department?", "సరైన వైద్య విభాగాన్ని ఎంచుకోవడంలో సహాయం కావాలా?"],
    ["Our general outpatient medical team is ready to assist you. Call our hospital reception or consult our general medicine doctors to guide your diagnostic and clinical pathway.", "మీకు సహాయం చేయడానికి మా జనరల్ ఔట్‌పేషెంట్ వైద్య బృందం సిద్ధంగా ఉంది. సరైన పరీక్షలు మరియు చికిత్స మార్గదర్శకత్వం కోసం మా ఆసుపత్రి రిసెప్షన్‌కు కాల్ చేయండి లేదా జనరల్ మెడిసిన్ వైద్యులను సంప్రదించండి."],
    ["General Medicine & Surgery", "జనరల్ మెడిసిన్ & సర్జరీ"],
    ["ENT & Ophthalmology", "ఈఎన్‌టీ & కంటి వైద్య విభాగం"],
    ["Geriatrics & Endocrinology", "జెరియాట్రిక్స్ & ఎండోక్రైనాలజీ"],
    ["Hospital Image Gallery", "ఆసుపత్రి చిత్రాల గ్యాలరీ"],
    ["Explore photographs of our hospital infrastructure, inpatient rooms, intensive care unit, surgical theatre, diagnostic facilities, and emergency services. Click any image to view in enlarged mode.", "మా ఆసుపత్రి మౌలిక సదుపాయాలు, ఇన్‌పేషెంట్ గదులు, ఐసీయూ, ఆపరేషన్ థియేటర్, డయాగ్నస్టిక్ విభాగాలు మరియు అత్యవసర సేవల చిత్రాలను వీక్షించండి. పెద్దదిగా చూడటానికి ఏదైనా చిత్రంపై క్లిక్ చేయండి."],
    ["Diagnostics & Lab", "డయాగ్నస్టిక్స్ & ల్యాబ్"],
    ["Reception & Waiting Lounge", "రిసెప్షన్ & వెయిటింగ్ లాంజ్"],
    ["Outpatient Consultation Room", "ఔట్‌పేషెంట్ కన్సల్టేషన్ గది"],
    ["Ultrasound Unit", "అల్ట్రాసౌండ్ స్కానింగ్ యూనిట్"],
    ["Images displayed represent clinical facilities, room categories, and equipment corresponding to GJS Multi Specialty Hospital's verified infrastructure. Prior to public production launch, facility photographs may be replaced with confirmed on-site photography as outlined in the Image Asset Manifest.", "ఇక్కడ ప్రదర్శించబడిన చిత్రాలు జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్ యొక్క ఆమోదించబడిన క్లినికల్ సదుపాయాలు, గదుల విభాగాలు మరియు వైద్య పరికరాలను సూచిస్తాయి."],
    ["Appointment & Consultation Enquiry", "అపాయింట్‌మెంట్ & సంప్రదింపుల విచారణ"],
    ["Submit your enquiry below. Our medical team will review your details and contact you promptly. For immediate emergency care or same-day appointments, please call directly.", "మీ విచారణను క్రింద సమర్పించండి. మా వైద్య బృందం మీ వివరాలను పరిశీలించి త్వరలోనే మిమ్మల్ని సంప్రదిస్తుంది. తక్షణ అత్యవసర సంరక్షణ లేదా అదే రోజు అపాయింట్‌మెంట్‌ల కోసం దయచేసి నేరుగా కాల్ చేయండి."],
    ["Share Your Patient Feedback", "మీ అభిప్రాయాన్ని పంచుకోండి"],
    ["Your opinion and experience matter to us. Help us continuously improve our healthcare services.", "మీ అభిప్రాయం మరియు అనుభవం మాకు ఎంతో విలువైనవి. మా వైద్య సేవలను నిరంతరం మెరుగుపరచడంలో సహాయపడండి."],
    // Help & FAQ Page
    ["Patient Help & FAQs", "రోగుల సహాయం & తరచుగా అడిగే ప్రశ్నలు"],
    ["Patient Guidance", "రోగుల మార్గదర్శకత్వం"],
    ["Patient Help & Information", "రోగుల సహాయం & సమాచారం"],
    ["Find practical answers about hospital admissions, emergency response, diagnostic investigations, pharmacy availability, and how to contact GJS Multi Specialty Hospital.", "ఆసుపత్రి అడ్మిషన్లు, అత్యవసర సేవలు, రోగ నిర్ధారణ పరీక్షలు, ఫార్మసీ లభ్యత మరియు జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్‌ను ఎలా సంప్రదించాలో ఆచరణాత్మక సమాధానాలు ఇక్కడ చూడండి."],
    ["Important Medical Notice:", "ముఖ్యమైన వైద్య గమనిక:"],
    ["The information provided on this page is for general patient guidance and orientation. It is not a substitute for professional medical diagnosis or immediate emergency care. If you are experiencing a life-threatening medical emergency, call", "ఈ పేజీలో అందించిన సమాచారం సాధారణ రోగుల అవగాహన కోసం మాత్రమే. ఇది వృత్తిపరమైన వైద్య నిర్ధారణకు లేదా తక్షణ అత్యవసర చికిత్సకు ప్రత్యామ్నాయం కాదు. మీరు ప్రాణాంతక అత్యవసర వైద్య పరిస్థితిని ఎదుర్కొంటుంటే, వెంటనే"],
    ["immediately or visit our 24/7 Emergency Department in Madhurawada.", "నంబర్‌కు కాల్ చేయండి లేదా మధురవాడలోని మా 24/7 అత్యవసర విభాగాన్ని సందర్శించండి."],
    ["Common Inquiries", "సాధారణ విచారణలు"],
    ["Frequently Asked Questions", "తరచుగా అడిగే ప్రశ్నలు"],
    ["Verified answers regarding hospital procedures, departments, inpatient facilities, and contact methods.", "ఆసుపత్రి విధానాలు, విభాగాలు, ఇన్‌పేషెంట్ సదుపాయాలు మరియు సంప్రదింపు పద్ధతులకు సంబంధించిన ధృవీకరించబడిన సమాధానాలు."],
    ["How can I access emergency care and ambulance services?", "అత్యవసర వైద్య సేవలు మరియు అంబులెన్స్ సేవలను నేను ఎలా పొందగలను?"],
    ["GJS Multi Specialty Hospital operates a", "జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్"],
    ["24/7 emergency department", "24/7 అత్యవసర విభాగాన్ని"],
    ["and a", "మరియు"],
    ["24-hour ambulance service", "24 గంటల అంబులెన్స్ సేవను"],
    [". In any acute medical emergency or trauma situation, please call our direct hotline at", "నిర్వహిస్తోంది. ఏదైనా అత్యవసర వైద్య పరిస్థితి లేదా ప్రమాద సమయంలో, దయచేసి మా నేరుగా హెల్ప్‌లైన్ నంబర్"],
    [". Our emergency bay is equipped for immediate triage, resuscitation, and seamless transfer into our Intensive Care Unit (ICU) or advanced operation theatre if needed.", "కు కాల్ చేయండి. మా అత్యవసర విభాగం తక్షణ చికిత్సకు మరియు అవసరమైతే ఐసీయూ లేదా ఆధునిక ఆపరేషన్ థియేటర్‌కు వేగంగా తరలించడానికి పూర్తి సదుపాయాలతో ఉంది."],
    ["Where is GJS Multi Specialty Hospital located in Visakhapatnam?", "విశాఖపట్నంలో జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్ ఎక్కడ ఉంది?"],
    ["Our exact address is:", "మా ఖచ్చితమైన చిరునామా:"],
    ["The hospital is conveniently situated in Madhurawada, opposite ICICI Bank in Mithilapuri VUDA Colony, easily accessible by public and private transport. You can also view", "ఆసుపత్రి మధురవాడలోని మిథిలాపురి వుడా కాలనీలో ఐసీఐసీఐ బ్యాంక్ ఎదురుగా ఉంది, ప్రభుత్వ మరియు ప్రైవేట్ వాహనాల ద్వారా సులభంగా చేరుకోవచ్చు. మీరు"],
    ["Google Maps Directions", "గూగుల్ మ్యాప్స్ మార్గాన్ని"],
    ["What inpatient accommodations and room categories are available?", "ఎలాంటి ఇన్‌పేషెంట్ వసతులు మరియు గదుల విభాగాలు అందుబాటులో ఉన్నాయి?"],
    ["GJS Hospital provides a total capacity of", "జీజేఎస్ ఆసుపత్రి వివిధ రోగుల అవసరాలకు అనుగుణంగా మొత్తం"],
    ["50 inpatient beds", "50 ఇన్‌పేషెంట్ పడకల"],
    ["structured across multiple categories to accommodate diverse patient needs:", "సామర్థ్యాన్ని వివిధ విభాగాలలో అందిస్తోంది:"],
    ["Premium private patient suite with dedicated attendant seating and en-suite amenities.", "సహాయకుల కూర్చునే సదుపాయం మరియు అటాచ్డ్ వసతులతో కూడిన ప్రీమియం ప్రైవేట్ పేషెంట్ సూట్."],
    ["Individual private rooms for focused recovery and quiet patient care.", "ప్రశాంతమైన వాతావరణంలో త్వరగా కోలుకోవడానికి ప్రత్యేక ప్రైవేట్ సింగిల్ గదులు."],
    ["Clean, well-ventilated shared ward beds with privacy partitions and nurse oversight.", "ప్రైవసీ కర్టెన్లు మరియు నర్సుల పర్యవేక్షణతో కూడిన పరిశుభ్రమైన, గాలి వెలుతురు గల జనరల్ వార్డు పడకలు."],
    ["Semi-private twin sharing rooms.", "సెమీ-ప్రైవేట్ ట్విన్ షేరింగ్ గదులు."],
    ["Intensive Care Unit (ICU):", "ఇంటెన్సివ్ కేర్ యూనిట్ (ఐసీయూ):"],
    ["Continuous vital parameter monitoring and critical life support.", "నిరంతర ఆరోగ్య పర్యవేక్షణ మరియు క్రిటికల్ లైఫ్ సపోర్ట్."],
    ["How can I submit an appointment or admission enquiry?", "అపాయింట్‌మెంట్ లేదా అడ్మిషన్ విచారణను నేను ఎలా సమర్పించగలను?"],
    ["You can enquire for an outpatient consultation or planned admission through multiple direct channels:", "మీరు క్రింది మార్గాల ద్వారా ఓపీడీ కన్సల్టేషన్ లేదా అడ్మిషన్ కోసం విచారించవచ్చు:"],
    ["Direct Telephone:", "నేరుగా ఫోన్ ద్వారా:"],
    ["Call", "తక్షణ నిర్ధారణ కోసం"],
    ["for instantaneous confirmation.", "నంబర్‌కు కాల్ చేయండి."],
    ["Write to", "ఈమెయిల్ పంపండి:"],
    ["Online Form:", "ఆన్‌లైన్ ఫారమ్:"],
    ["Fill out the client enquiry form on our", "మా"],
    ["Contact Us page", "మమ్మల్ని సంప్రదించండి పేజీ"],
    ["or Homepage.", "లేదా హోమ్‌పేజీలోని విచారణ ఫారమ్‌ను నింపండి."],
    ["Which medical specialities are available at GJS Multi Specialty Hospital?", "జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో ఏయే ప్రత్యేక వైద్య విభాగాలు అందుబాటులో ఉన్నాయి?"],
    ["We offer clinical services across", "మేము క్రింది"],
    ["verified medical specialities", "ఆమోదించబడిన ప్రత్యేక వైద్య విభాగాలలో సేవలను అందిస్తున్నాము"],
    ["Are diagnostic tests, ultrasound, and pharmacy open 24/7?", "ల్యాబ్ పరీక్షలు, అల్ట్రాసౌండ్ మరియు ఫార్మసీ 24/7 అందుబాటులో ఉంటాయా?"],
    ["Yes, our", "అవును, అత్యవసర మందులు మరియు ప్రిస్క్రిప్షన్ల కోసం మా"],
    ["in-house pharmacy", "ఇన్-హౌస్ ఫార్మసీ"],
    ["operates", "పనిచేస్తుంది:"],
    ["for emergency drugs and prescriptions. In-house diagnostic services including", "అలాగే తక్షణ వైద్య పరీక్షలు మరియు ఇన్‌పేషెంట్ సంరక్షణ కోసం"],
    ["Laboratory pathology", "ల్యాబొరేటరీ పాథాలజీ"],
    ["12-lead ECG", "12-లీడ్ ఈసీజీ"],
    [", and", ", మరియు"],
    ["diagnostic ultrasound", "డయాగ్నస్టిక్ అల్ట్రాసౌండ్"],
    ["are available to support immediate clinical evaluations and inpatient medical care.", "సదుపాయాలు ఆసుపత్రిలోనే అందుబాటులో ఉన్నాయి."],
    ["Does the hospital offer child and adult vaccination?", "ఆసుపత్రిలో పిల్లలు మరియు పెద్దలకు టీకాలు (వ్యాక్సినేషన్) వేస్తారా?"],
    ["Yes, GJS Hospital provides", "అవును, జీజేఎస్ ఆసుపత్రి ప్రామాణిక వైద్య షెడ్యూల్ ప్రకారం"],
    ["child and adult vaccination services", "పిల్లలు మరియు పెద్దలకు టీకా సేవలను"],
    ["adhering to standardized clinical immunization schedules. Contact our desk at 7981225781 to enquire about vaccine availability and timing.", "అందిస్తుంది. టీకాల లభ్యత మరియు సమయాల కోసం 7981225781 నంబర్‌కు కాల్ చేసి సంప్రదించండి."],
    ["Immediate Response", "తక్షణ స్పందన"],
    ["Emergency & Ambulance", "అత్యవసర విభాగం & అంబులెన్స్"],
    ["For trauma, cardiac emergencies, critical symptoms, or ambulance dispatch, call immediately.", "ప్రమాదాలు, గుండె అత్యవసర పరిస్థితులు, తీవ్రమైన లక్షణాలు లేదా అంబులెన్స్ కోసం వెంటనే కాల్ చేయండి."],
    ["Hospital Help Desk", "ఆసుపత్రి హెల్ప్ డెస్క్"],
    ["General Telephone", "సాధారణ టెలిఫోన్"],
    ["View Contact Page & Map", "సంప్రదింపు పేజీ & మ్యాప్ చూడండి"],
    ["Explore Other Sections", "ఇతర విభాగాలను చూడండి"],
    ["Browse Hospital Facilities", "ఆసుపత్రి సదుపాయాలను చూడండి"],
    ["View Hospital Photo Gallery", "ఆసుపత్రి ఫొటో గ్యాలరీని చూడండి"],
    // Privacy, Terms & 404 Pages
    ["Hospital Policy", "ఆసుపత్రి విధానం"],
    ["Last Updated: October 2026", "చివరిగా నవీకరించబడింది: అక్టోబరు 2026"],
    ["1. Commitment to Patient Privacy", "1. రోగుల గోప్యత పట్ల నిబద్ధత"],
    ["GJS Multi Specialty Hospital, situated at MIG-223, Opp. ICICI Bank, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam, Andhra Pradesh, respects the confidentiality of personal and clinical information shared by patients, visitors, and website users.", "ఆంధ్రప్రదేశ్, విశాఖపట్నం, మధురవాడలోని మిథిలాపురి వుడా కాలనీ, ఐసీఐసీఐ బ్యాంక్ ఎదురుగా, MIG-223 వద్ద ఉన్న జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్ రోగులు, సందర్శకులు మరియు వెబ్‌సైట్ వినియోగదారుల వ్యక్తిగత మరియు వైద్య సమాచార గోప్యతను గౌరవిస్తుంది."],
    ["2. Information Collection", "2. సమాచార సేకరణ"],
    ["Information collected through our website enquiry forms is strictly limited to basic patient contact details (such as name, phone number, optional email address, requested medical department, and appointment preferences). We do not collect sensitive clinical records, financial credentials, or medical history through general online contact forms.", "మా వెబ్‌సైట్ విచారణ ఫారమ్‌ల ద్వారా సేకరించే సమాచారం కేవలం ప్రాథమిక సంప్రదింపు వివరాలకు (పేరు, ఫోన్ నంబర్, ఈమెయిల్, కావాల్సిన వైద్య విభాగం మరియు అపాయింట్‌మెంట్ ప్రాధాన్యతలు) మాత్రమే పరిమితం చేయబడింది. ఆన్‌లైన్ ఫారమ్‌ల ద్వారా సున్నితమైన వైద్య రికార్డులు లేదా ఆర్థిక వివరాలను మేము సేకరించము."],
    ["3. Use of Information", "3. సమాచార వినియోగం"],
    ["Contact information submitted through this website is utilized solely for responding to patient enquiries, scheduling consultations, coordinating inpatient admissions, and providing hospital location guidance.", "ఈ వెబ్‌సైట్ ద్వారా సమర్పించిన సంప్రదింపు సమాచారం కేవలం రోగుల విచారణలకు సమాధానం ఇవ్వడానికి, కన్సల్టేషన్లను షెడ్యూల్ చేయడానికి, ఇన్‌పేషెంట్ అడ్మిషన్లను సమన్వయం చేయడానికి మరియు ఆసుపత్రి మార్గదర్శకత్వం అందించడానికి మాత్రమే ఉపయోగించబడుతుంది."],
    ["4. Contact for Privacy Inquiries", "4. గోప్యతా విచారణల కోసం సంప్రదించండి"],
    ["If you have questions regarding data privacy or wish to update your records, please reach us directly:", "డేటా గోప్యత గురించి మీకు ఏవైనా సందేహాలు ఉంటే లేదా మీ వివరాలను అప్‌డేట్ చేయాలనుకుంటే, దయచేసి మమ్మల్ని నేరుగా సంప్రదించండి:"],
    ["Hospital Guidelines", "ఆసుపత్రి మార్గదర్శకాలు"],
    ["1. General Information Disclaimer", "1. సాధారణ సమాచార గమనిక"],
    ["The content displayed on the GJS Multi Specialty Hospital website is provided solely for educational and informational orientation. It does not constitute formal medical diagnosis, treatment recommendations, or clinical advice. Always consult a qualified medical practitioner for diagnosis and treatment of any health condition.", "జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్ వెబ్‌సైట్‌లో ప్రదర్శించబడిన సమాచారం కేవలం అవగాహన మరియు సమాచార ప్రయోజనాల కోసం మాత్రమే అందించబడింది. ఇది అధికారిక వైద్య నిర్ధారణ లేదా చికిత్స సలహా కాదు. ఏదైనా ఆరోగ్య సమస్య నిర్ధారణ మరియు చికిత్స కోసం ఎల్లప్పుడూ అర్హత కలిగిన వైద్యుడిని సంప్రదించండి."],
    ["2. Emergency Medical Situations", "2. అత్యవసర వైద్య పరిస్థితులు"],
    ["Do not rely on online enquiry forms for emergency situations. For urgent trauma, chest discomfort, acute respiratory distress, or severe illness, contact our emergency line at", "అత్యవసర పరిస్థితులలో ఆన్‌లైన్ విచారణ ఫారమ్‌లపై ఆధారపడకండి. ప్రమాదాలు, ఛాతీ నొప్పి, తీవ్రమైన శ్వాస ఇబ్బందులు లేదా తీవ్రమైన అనారోగ్యం ఉన్నప్పుడు వెంటనే మా అత్యవసర నంబర్"],
    ["or visit the hospital emergency department directly at Madhurawada.", "కు కాల్ చేయండి లేదా మధురవాడలోని ఆసుపత్రి అత్యవసర విభాగాన్ని నేరుగా సందర్శించండి."],
    ["GJS Multi Specialty Hospital, MIG-223, Opp. ICICI Bank, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam, Andhra Pradesh 530041. Phone: 7981225781. Email: gjshospitalvizag@gmail.com.", "జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్, MIG-223, ఐసీఐసీఐ బ్యాంక్ ఎదురుగా, మిథిలాపురి వుడా కాలనీ, మధురవాడ, విశాఖపట్నం, ఆంధ్రప్రదేశ్ 530041. ఫోన్: 7981225781. ఈమెయిల్: gjshospitalvizag@gmail.com."],
    ["The page you are looking for may have been moved, renamed, or is temporarily unavailable. Reach our hospital desk directly by phone at", "మీరు వెతుకుతున్న పేజీ మార్చబడి ఉండవచ్చు లేదా తాత్కాలికంగా అందుబాటులో లేకపోవచ్చు. మా ఆసుపత్రి డెస్క్‌ను నేరుగా ఫోన్ ద్వారా"],
    ["or email at", "వద్ద లేదా ఈమెయిల్ ద్వారా"],
    // Dynamic Modals & Feedback Form Strings
    ["Thank You!", "ధన్యవాదాలు!"],
    ["Appointment Enquiry Received", "అపాయింట్‌మెంట్ విచారణ స్వీకరించబడింది"],
    ["We have received your enquiry. Our reception desk at", "మీ విచారణ మాకు అందింది."],
    ["will review your details and call you shortly to assist with your appointment.", "లోని మా రిసెప్షన్ బృందం మీ వివరాలను పరిశీలించి, అపాయింట్‌మెంట్ కోసం త్వరలోనే మీకు కాల్ చేస్తుంది."],
    ["24/7 Hospital Desk:", "24/7 ఆసుపత్రి డెస్క్:"],
    ["Okay, Thank You", "సరే, ధన్యవాదాలు"],
    ["Submitting Enquiry...", "విచారణ సమర్పించబడుతోంది..."],
    ["How Was Your Experience With GJS Hospital?", "జీజేఎస్ ఆసుపత్రితో మీ అనుభవం ఎలా ఉంది?"],
    ["Your feedback helps us improve our care and services.", "మీ అభిప్రాయం మా వైద్య సేవలను మరింత మెరుగుపరచడంలో సహాయపడుతుంది."],
    ["Additional Comments (Optional)", "అదనపు సూచనలు / వ్యాఖ్యలు (ఐచ్ఛికం)"],
    ["Briefly describe the problem", "సమస్యను క్లుప్తంగా వివరించండి"],
    ["Please describe your experience and what we could improve.", "దయచేసి మీ అనుభవాన్ని మరియు మేము ఏమి మెరుగుపరచగలమో వివరించండి."],
    ["Share any suggestions or general comments about your visit...", "మీ ఆసుపత్రి సందర్శన గురించి ఏవైనా సలహాలు లేదా అభిప్రాయాలను పంచుకోండి..."],
    ["Choose how you would like to share your feedback. You can submit directly via Email (Web3Forms) to GJS Hospital, or prefill and review in WhatsApp.", "మీ అభిప్రాయాన్ని ఎలా పంపాలనుకుంటున్నారో ఎంచుకోండి. మీరు నేరుగా ఈమెయిల్ ద్వారా లేదా వాట్సాప్ ద్వారా జీజేఎస్ ఆసుపత్రికి పంపవచ్చు."],
    ["0 / 1,000 words", "0 / 1,000 పదాలు"],
    ["Type your message here...", "మీ సందేశాన్ని ఇక్కడ టైప్ చేయండి..."],
    ["Emergency?", "అత్యవసరమా?"],
    ["for immediate 24/7 care.", "తక్షణ 24/7 వైద్య సహాయం కోసం."],
    ["Final polish pairs", "తుది మెరుగుదలలు"],
    ["Get Google Maps Directions", "గూగుల్ మ్యాప్స్ దిశలను పొందండి"],
    ["Patient పూర్తి పేరు", "రోగి పూర్తి పేరు"],
    ["ఫోన్ నంబర్ (10 Digits)", "ఫోన్ నంబర్ (10 అంకెలు)"],
    ["Providing accessible, compassionate, and comprehensive medical care with 50-bed inpatient capacity, 24/7 emergency & ICU services, advanced laparoscopy operation theatre, and comprehensive clinical specialities.", "50 పడకల ఇన్‌పేషెంట్ సామర్థ్యం, 24/7 అత్యవసర & ఐసీయూ సేవలు, ఆధునిక లాపరోస్కోపీ ఆపరేషన్ థియేటర్ మరియు క్లినికల్ విభాగాలతో అందుబాటులో ఉండే, దయగల సమగ్ర వైద్య సంరక్షణను అందిస్తోంది."],
    ["Providing accessible, compassionate, and comprehensive medical care with 50-bed inpatient capacity, 24/7 emergency & ICU services, advanced laparoscopy operation theatre, and 15 clinical specialities.", "50 పడకల ఇన్‌పేషెంట్ సామర్థ్యం, 24/7 అత్యవసర & ఐసీయూ సేవలు, ఆధునిక లాపరోస్కోపీ ఆపరేషన్ థియేటర్ మరియు క్లినికల్ విభాగాలతో అందుబాటులో ఉండే, దయగల సమగ్ర వైద్య సంరక్షణను అందిస్తోంది."],
    ["Advanced OT with Laparoscopy", "లాపరోస్కోపీతో కూడిన అత్యాధునిక ఆపరేషన్ థియేటర్"],
    ["శస్త్రచికిత్స & నర్సింగ్ Care", "శస్త్రచికిత్స & నర్సింగ్ సంరక్షణ"],
    ["Sterile operating environment and professional nursing oversight for surgical and medical inpatients.", "శస్త్రచికిత్స మరియు వైద్య ఇన్‌పేషెంట్ల కోసం స్టెరైల్ ఆపరేషన్ వాతావరణం మరియు నిపుణులైన నర్సింగ్ పర్యవేక్షణ."],
    ["Sterile సర్జికల్ సూట్", "స్టెరైల్ సర్జికల్ సూట్"],
    ["Round-the-clock అనుభవజ్ఞులైన నర్సింగ్ సిబ్బంది", "24 గంటల అనుభవజ్ఞులైన నర్సింగ్ సిబ్బంది"],
    ["Trained nursing professionals stationed 24/7 across inpatient floors, ICU, and emergency, ensuring accurate medication delivery, timely vital checks, and empathetic bedside care.", "ఇన్‌పేషెంట్ ఫ్లోర్లు, ఐసీయూ మరియు అత్యవసర విభాగంలో 24 గంటలూ అందుబాటులో ఉండే శిక్షణ పొందిన నర్సింగ్ నిపుణులు, ఖచ్చితమైన మందుల నిర్వహణ మరియు దయగల పడక సంరక్షణను నిర్ధారిస్తారు."],
    ["Well-ventilated private single rooms equipped with individual patient monitoring capabilities, comfortable bedside furnishings, and dedicated nursing attention.", "వ్యక్తిగత రోగి పర్యవేక్షణ, సౌకర్యవంతమైన పడక వసతులు మరియు ప్రత్యేక నర్సింగ్ శ్రద్ధతో కూడిన పరిశుభ్రమైన ప్రైవేట్ సింగిల్ గదులు."],
    ["Clean, orderly general wards offering affordable inpatient care with privacy curtains between beds, continuous air circulation, and direct nurse connectivity.", "పడకల మధ్య కర్టెన్లు, నిరంతర గాలి వెలుతురు మరియు నర్సులతో ప్రత్యక్ష కనెక్టివిటీతో అందుబాటు ధరల్లో ఇన్‌పేషెంట్ చికిత్సను అందించే శుభ్రమైన జనరల్ వార్డులు."],
    ["Semi-private twin sharing wards that balance privacy and affordability, equipped with separate patient lockers and bedside nurse call bells.", "ప్రత్యేక పేషెంట్ లాకర్లు మరియు పడక వద్ద నర్సు కాల్ బెల్స్‌తో గోప్యత మరియు అందుబాటు ధరను సమతుల్యం చేసే సెమీ ప్రైవేట్ ట్విన్ షేరింగ్ వార్డులు."],
    ["(Privacy Policy)", "(గోప్యతా విధానం)"],
    ["(Terms of Use)", "(సేవా నిబంధనలు)"],
    ["Terms of Use", "సేవా నిబంధనలు"],
    // Last mile phrases for complete coverage across all pages
    ["GJS Multi Specialty Hospital is established to bring accessible, dependable medical care to the residents of Mithilapuri VUDA Colony, Madhurawada, and the greater Visakhapatnam region. Located conveniently opposite ICICI Bank, the hospital integrates multi-disciplinary medical specialities under one roof.", "జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్ మిథిలాపురి వుడా కాలనీ, మధురవాడ మరియు విశాఖపట్నం ప్రాంత వాసులకు అందుబాటులో ఉండే నమ్మకమైన వైద్య సేవలను అందించడానికి స్థాపించబడింది. ఐసీఐసీఐ బ్యాంక్ ఎదురుగా ఉన్న ఈ ఆసుపత్రి అనేక వైద్య విభాగాలను ఒకే పైకప్పు కింద అందిస్తోంది."],
    ["With 50 inpatient beds spanning private suites to general wards, round-the-clock emergency support, an Intensive Care Unit, advanced operation theatre with laparoscopy, and round-the-clock experienced nursing, our hospital ensures patient-centric care at every stage.", "ప్రైవేట్ సూట్‌ల నుండి జనరల్ వార్డుల వరకు 50 పడకల ఇన్‌పేషెంట్ వసతి, 24 గంటల అత్యవసర సేవలు, ఇంటెన్సివ్ కేర్ యూనిట్ (ICU), లాపరోస్కోపీతో కూడిన అత్యాధునిక ఆపరేషన్ థియేటర్ మరియు 24 గంటల అనుభవజ్ఞులైన నర్సింగ్‌తో మా ఆసుపత్రి ప్రతి దశలో రోగి-కేంద్రీకృత సంరక్షణను అందిస్తుంది."],
    ["50-Bed Inpatient Accommodation", "50 పడకల ఇన్‌పేషెంట్ వసతి"],
    ["50-Bed Inpatient", "50 పడకల ఇన్‌పేషెంట్"],
    ["Accommodation", "వసతి"],
    ["Staff", "సిబ్బంది"],
    ["In-House Lab, ECG & Ultrasound Scanning", "ఇన్-హౌస్ ల్యాబ్, ఈసీజీ & అల్ట్రాసౌండ్ స్కానింగ్"],
    ["In-House Lab, ECG & అల్ట్రాసౌండ్ స్కానింగ్", "ఇన్-హౌస్ ల్యాబ్, ఈసీజీ & అల్ట్రాసౌండ్ స్కానింగ్"],
    ["In-House Lab", "ఇన్-హౌస్ ల్యాబ్"],
    ["Read Full", "పూర్తిగా చదవండి"],
    ["Hospital Premises & Facilities", "ఆసుపత్రి ప్రాంగణం & సదుపాయాలు"],
    ["Hospital Premises & సదుపాయాలు", "ఆసుపత్రి ప్రాంగణం & సదుపాయాలు"],
    ["Hospital Premises", "ఆసుపత్రి ప్రాంగణం"],
    ["Premises", "ప్రాంగణం"],
    ["Open Full Gallery", "పూర్తి గ్యాలరీని చూడండి"],
    ["Open Full గ్యాలరీ", "పూర్తి గ్యాలరీని చూడండి"],
    ["Intensive Care Unit", "ఇంటెన్సివ్ కేర్ యూనిట్ (ICU)"],
    ["Surgical Suite", "సర్జికల్ సూట్"],
    ["సర్జికల్ (శస్త్రచికిత్స) Suite", "సర్జికల్ సూట్"],
    ["Operation Theatre", "ఆపరేషన్ థియేటర్"],
    ["For emergencies, consultations, or inpatient enquiries, reach out to our front desk or visit us directly at Madhurawada.", "అత్యవసర పరిస్థితులు, సంప్రదింపులు లేదా ఇన్‌పేషెంట్ విచారణల కోసం మా ఫ్రంట్ డెస్క్‌ను సంప్రదించండి లేదా నేరుగా మధురవాడలోని మా ఆసుపత్రిని సందర్శించండి."],
    ["Emergency, Ambulance & Inquiries", "అత్యవసర విభాగం, అంబులెన్స్ & విచారణలు"],
    ["అత్యవసర విభాగం, Ambulance & Inquiries", "అత్యవసర విభాగం, అంబులెన్స్ & విచారణలు"],
    ["Ambulance & Inquiries", "అంబులెన్స్ & విచారణలు"],
    ["Inquiries", "విచారణలు"],
    ["Front Desk & Patient Admissions", "ఫ్రంట్ డెస్క్ & రోగుల చేరికలు"],
    ["Patient Admissions", "రోగుల చేరికలు"],
    ["Direct Phone", "నేరుగా ఫోన్"],
    ["Emergency Desk", "అత్యవసర డెస్క్"],
    ["Front Desk Telephone", "ఫ్రంట్ డెస్క్ టెలిఫోన్"],
    ["Patient Inquiries", "రోగుల విచారణలు"],
    ["Direct Email Contact", "నేరుగా ఈమెయిల్ సంప్రదింపు"],
    ["Comfortable, hygienic accommodations designed for patient recovery and continuous medical monitoring.", "రోగులు త్వరగా కోలుకోవడానికి మరియు నిరంతర వైద్య పర్యవేక్షణ కోసం రూపొందించబడిన సౌకర్యవంతమైన, పరిశుభ్రమైన వసతులు."],
    ["Comprehensive 50-bed inpatient capacity accommodating acute admissions, planned medical treatments, and post-surgical recuperation under regular doctor rounds.", "రోజువారీ డాక్టర్ రౌండ్లతో అత్యవసర అడ్మిషన్లు, ప్రణాళికాబద్ధమైన వైద్య చికిత్సలు మరియు శస్త్రచికిత్స అనంతర సంరక్షణ కోసం సమగ్ర 50 పడకల ఇన్‌పేషెంట్ సామర్థ్యం."],
    ["Spacious private hospital suite accommodations with dedicated patient bed, companion seating area, en-suite washroom, and peaceful recovery surroundings.", "రోగి పడక, సహాయకుల కూర్చునే ప్రదేశం, అటాచ్డ్ వాష్‌రూమ్ మరియు ప్రశాంతమైన వాతావరణంతో కూడిన విశాలమైన ప్రైవేట్ హాస్పిటల్ సూట్ రూమ్‌లు."],
    ["Dedicated single-patient room providing privacy, personalized nursing attention, climate control, and tranquil recovery atmosphere.", "ఏకాంతం, వ్యక్తిగత నర్సింగ్ సంరక్షణ, ఏసీ మరియు ప్రశాంతమైన వాతావరణాన్ని అందించే ప్రత్యేక సింగిల్ పేషెంట్ గది."],
    ["Twin-sharing inpatient rooms balancing affordability, privacy, and clinical monitoring with dedicated companion facilities.", "సహాయకుల వసతులతో అందుబాటు ధర, ప్రైవసీ మరియు క్లినికల్ పర్యవేక్షణను సమతుల్యం చేసే ట్విన్-షేరింగ్ ఇన్‌పేషెంట్ గదులు."],
    ["Well-ventilated, infection-controlled multi-bed general wards offering cost-effective clinical care without compromising medical standards.", "వైద్య ప్రమాణాలలో రాజీ పడకుండా అందుబాటు ధరల్లో నాణ్యమైన చికిత్సను అందించే శుభ్రమైన, గాలి వెలుతురు గల జనరల్ వార్డులు."],
    ["Round-the-clock emergency medical response unit managed by qualified duty medical officers and experienced emergency nursing personnel.", "అర్హత కలిగిన డ్యూటీ వైద్యులు మరియు అనుభవజ్ఞులైన అత్యవసర నర్సింగ్ సిబ్బందిచే నిర్వహించబడే 24 గంటల అత్యవసర వైద్య ప్రతిస్పందన విభాగం."],
    ["Comprehensive intensive care facility featuring multi-parameter monitors, advanced mechanical ventilators, central pipeline oxygen, and bedside resuscitation equipment.", "మల్టీ-పారామీటర్ మానిటర్లు, ఆధునిక వెంటిలేటర్లు, సెంట్రల్ పైప్‌లైన్ ఆక్సిజన్ మరియు రిససిటేషన్ పరికరాలతో కూడిన సమగ్ర ఇంటెన్సివ్ కేర్ యూనిట్ (ICU)."],
    ["Modern sterile surgical facility equipped with laparoscopic endoscopy towers, electrocautery, anesthesia workstations, and recovery bays.", "లాపరోస్కోపిక్ ఎండోస్కోపీ టవర్లు, ఎలక్ట్రోకాటరీ, అనస్థీషియా వర్క్‌స్టేషన్‌లతో కూడిన ఆధునిక స్టెరైల్ శస్త్రచికిత్స విభాగం."],
    ["Fully stocked in-house pharmacy dispensing genuine prescription pharmaceuticals, surgical injectables, emergency medications, and post-discharge medicines.", "ప్రామాణిక ప్రిస్క్రిప్షన్ ఔషధాలు, శస్త్రచికిత్స ఇంజెక్షన్లు, అత్యవసర మందులను 24 గంటలూ అందించే ఇన్-హౌస్ ఫార్మసీ."],
    ["Advanced clinical laboratory providing routine and specialized investigations across hematology, biochemistry, clinical pathology, and infectious serology.", "హెమటాలజీ, బయోకెమిస్ట్రీ, క్లినికల్ పాథాలజీ మరియు సెరాలజీలో సాధారణ మరియు ప్రత్యేక పరీక్షలను అందించే ఆధునిక క్లినికల్ లేబొరేటరీ."],
    ["Digital 12-lead electrocardiography for fast, non-invasive detection of cardiac arrhythmias, ischemic heart changes, and acute myocardial infarction.", "గుండె అరిథ్మియాలు, రక్తప్రసరణ లోపాలు మరియు గుండెపోటును వేగంగా గుర్తించే డిజిటల్ 12-లీడ్ ఎలక్ట్రోకార్డియోగ్రఫీ (ECG)."],
    ["Real-time ultrasound diagnostic examinations covering abdominal organ evaluation, pelvic screening, obstetric monitoring, and vascular Doppler studies.", "పొత్తికడుపు అవయవాలు, పెల్విక్ స్క్రీనింగ్, గర్భధారణ పర్యవేక్షణ మరియు వాస్కులర్ డాప్లర్ అధ్యయనాల కోసం రియల్-టైమ్ అల్ట్రాసౌండ్ స్కానింగ్."],
    ["Round-the-clock professional nursing coverage ensuring diligent medication administration, vital signs tracking, wound dressing, and compassionate bedside care.", "మందులు వేయడం, శరీర ఉష్ణోగ్రత/బీపీ ట్రాకింగ్, గాయాలకు డ్రెస్సింగ్ మరియు దయగల పడక సంరక్షణను నిర్ధారించే 24 గంటల ప్రొఫెషనల్ నర్సింగ్ బృందం."],
    ["Dedicated 24-hour ambulance transport equipped with portable oxygen, stretcher facilities, and emergency medical kit for safe patient transfers.", "పోర్టబుల్ ఆక్సిజన్, స్ట్రెచర్ సౌకర్యాలు మరియు అత్యవసర వైద్య కిట్‌తో సురక్షితమైన రవాణాను అందించే 24 గంటల అంబులెన్స్ సేవ."],
    ["Complete vaccination program catering to newborns, toddlers, adolescents, adult booster schedules, and travel immunizations.", "నవజాత శిశువులు, పిల్లలు, కౌమారదశ మరియు పెద్దలకు అవసరమైన అన్ని రకాల టీకాలను అందించే సంపూర్ణ వ్యాక్సినేషన్ కార్యక్రమం."],
    ["Cardiovascular care, blood pressure management, preventive screenings, and diagnostic electrocardiography.", "గుండె సంరక్షణ, రక్తపోటు (బీపీ) నిర్వహణ, ముందస్తు స్క్రీనింగ్ మరియు డయాగ్నస్టిక్ ఎలక్ట్రోకార్డియోగ్రఫీ."],
    ["Broad-spectrum clinical evaluations, infectious fevers, lifestyle diseases, and adult medical disorders.", "జ్వరాలు, ఇన్ఫెక్షన్లు, జీవనశైలి వ్యాధులు మరియు పెద్దల వైద్య సమస్యలకు సమగ్ర క్లినికల్ చికిత్స."],
    ["Minimally invasive keyhole procedures and general surgeries in an advanced sterile theatre.", "ఆధునిక స్టెరైల్ థియేటర్‌లో చేసే కీహోల్ లాపరోస్కోపీ మరియు సాధారణ శస్త్రచికిత్సలు."],
    ["Pediatric consultations, newborn care, immunization tracking, and childhood developmental monitoring.", "పిల్లల సంప్రదింపులు, నవజాత శిశు సంరక్షణ, టీకా పర్యవేక్షణ మరియు ఎదుగుదల పరీక్షలు."],
    ["Orthopaedic consultations, fracture management, joint pain, spine health, and mobility care.", "ఆర్థోపెడిక్ సంప్రదింపులు, ఎముకల పగుళ్లు, కీళ్ల నొప్పులు, వెన్నెముక ఆరోగ్యం మరియు చలనశీలత సంరక్షణ."],
    ["Respiratory care, asthma, COPD, bronchitis, pulmonary infections, and chest health.", "శ్వాసకోశ సంరక్షణ, ఆస్తమా, COPD, బ్రాంకైటిస్, ఊపిరితిత్తుల ఇన్ఫెక్షన్లు మరియు ఛాతీ ఆరోగ్యం."],
    ["Diagnosis and treatment of ear, nose, throat, and sinus conditions, including tonsils and hearing.", "చెవి, ముక్కు, గొంతు మరియు సైనస్ సమస్యలు, టాన్సిల్స్ మరియు వినికిడి లోపాల నిర్ధారణ మరియు చికిత్స."],
    ["Visual acuity testing, refractive management, eye infections, cataract screenings, and ocular health.", "కంటి చూపు పరీక్షలు, కంటి ఇన్ఫెక్షన్లు, కంటిశుక్లం స్క్రీనింగ్ మరియు కంటి సంపూర్ణ ఆరోగ్యం."],
    ["Kidney function assessments, stone disease, acute and chronic renal disorders, and hypertension care.", "కిడ్నీ పనితీరు పరీక్షలు, రాళ్ల సమస్య, తీవ్రమైన మరియు దీర్ఘకాలిక మూత్రపిండ వ్యాధుల సంరక్షణ."],
    ["Comprehensive consultations for headache disorders, stroke, neuropathy, and neurodegenerative illnesses.", "తలనొప్పి సమస్యలు, పక్షవాతం, న్యూరోపతి మరియు నాడీ సంబంధిత వ్యాధులకు సమగ్ర సంప్రదింపులు."],
    ["Urinary tract infections, kidney/ureteric stones, prostate enlargement, and male urological wellness.", "మూత్రనాళ ఇన్ఫెక్షన్లు, కిడ్నీలో రాళ్ళు, ప్రోస్టేట్ సమస్యలు మరియు పురుషుల యూరాలజీ ఆరోగ్యం."],
    ["Digestive wellness, acid reflux, gastritis, liver and gallbladder disorders, and abdominal care.", "జీర్ణ ఆరోగ్యం, ఎసిడిటీ, గ్యాస్ట్రిటిస్, కాలేయం మరియు పిత్తాశయ సమస్యలు మరియు కడుపు సంరక్షణ."],
    ["Specialized multi-morbidity healthcare for elderly adults, polypharmacy review, and longevity wellness.", "వృద్ధుల కోసం ప్రత్యేక బహుళ-వ్యాధుల ఆరోగ్య సంరక్షణ, మందుల సమీక్ష మరియు వృద్ధాప్య సంరక్షణ."],
    ["Diagnosis and long-term control of diabetes mellitus, thyroid conditions, and metabolic health.", "మధుమేహం (డయాబెటిస్), థైరాయిడ్ సమస్యలు మరియు జీవక్రియ ఆరోగ్యం యొక్క నిర్ధారణ మరియు దీర్ఘకాలిక నియంత్రణ."],
    ["Search facilities...", "సదుపాయాలను వెతకండి..."],
    ["Search specialities...", "వైద్య విభాగాలను వెతకండి..."],
    ["Filter by Speciality", "విభాగం వారీగా ఫిల్టర్ చేయండి"],
    ["Filter by Facility", "సదుపాయం వారీగా ఫిల్టర్ చేయండి"],
    ["All Specialities", "అన్ని వైద్య విభాగాలు"],
    ["All Facilities", "అన్ని సదుపాయాలు"],
    // Cleanup pairs for composite titles and card snippets
    ["& Bladder Care", "& మూత్రాశయ సంరక్షణ"],
    ["Bladder Care", "మూత్రాశయ సంరక్షణ"],
    ["& Digestive Health", "& జీర్ణ వ్యవస్థ ఆరోగ్యం"],
    ["Digestive Health", "జీర్ణ వ్యవస్థ ఆరోగ్యం"],
    ["(Elderly Care)", "(వృద్ధుల సంరక్షణ)"],
    ["Elderly Care", "వృద్ధుల సంరక్షణ"],
    ["& Rooms", "& గదులు"],
    ["Rooms", "గదులు"],
    ["Explore All", "అన్నీ అన్వేషించండి"],
    ["View All", "అన్నీ చూడండి"],
    ["All", "అన్ని"],
    ["Nutrition &", "పోషకాహారం &"],
    ["Nutrition", "పోషకాహారం"],
    ["& News", "& వార్తలు"],
    ["News", "వార్తలు"],
    ["Dedicated Healthcare with Accessible, Reliable Clinical Services", "అందుబాటులో ఉండే విశ్వసనీయ వైద్య సేవలతో అంకితభావ ఆరోగ్య సంరక్షణ"],
    ["Dedicated Healthcare with Accessible, Reliable Clinical సేవలు", "అందుబాటులో ఉండే విశ్వసనీయ వైద్య సేవలతో అంకితభావ ఆరోగ్య సంరక్షణ"],
    ["Dedicated Healthcare", "అంకితభావ ఆరోగ్య సంరక్షణ"],
    ["Accessible, Reliable Clinical Services", "అందుబాటులో ఉండే విశ్వసనీయ క్లినికల్ సేవలు"],
    ["Diagnosis and care of musculoskeletal conditions, fractures, joint pain, spine health, and mobility rehabilitation.", "ఎముకలు, కండరాల సమస్యలు, ఫ్రాక్చర్లు, కీళ్ల నొప్పులు, వెన్నెముక ఆరోగ్యం మరియు మొబిలిటీ పునరావాస నిర్ధారణ మరియు సంరక్షణ."],
    ["Management of respiratory disorders, asthma, chronic bronchitis, allergies, pneumonia, and lung wellness.", "శ్వాసకోశ సమస్యలు, ఆస్తమా, బ్రాంకైటిస్, అలర్జీలు, న్యుమోనియా మరియు ఊపిరితిత్తుల ఆరోగ్య నిర్వహణ."],
    ["Kidney disease evaluations, proteinuria, fluid management, hypertension control, and renal consultations.", "మూత్రపిండ వ్యాధుల మూల్యాంకనం, ప్రోటీన్యూరియా, ద్రవ నిర్వహణ, రక్తపోటు నియంత్రణ మరియు కిడ్నీ సంప్రదింపులు."],
    ["Expert care for chronic headaches, neuropathy, vertigo, seizure disorders, and nervous system consultations.", "దీర్ఘకాలిక తలనొప్పి, న్యూరోపతి, వర్టిగో, మూర్ఛ వ్యాధి మరియు నాడీ వ్యవస్థ సంప్రదింపుల కోసం నిపుణుల సంరక్షణ."],
    ["Diagnosis of digestive disorders, acid reflux, peptic ulcers, liver wellness, and irritable bowel care.", "జీర్ణశయాంతర సమస్యలు, ఎసిడిటీ, అల్సర్లు, కాలేయ ఆరోగ్యం మరియు జీర్ణకోశ సమస్యల నిర్ధారణ."],
    ["Holistic healthcare for seniors addressing age-related multi-morbidity, mobility, and preventive longevity.", "వృద్ధాప్య సమస్యలు, చలనశీలత మరియు దీర్ఘాయువు కోసం సీనియర్ సిటిజన్లకు సమగ్ర ఆరోగ్య సంరక్షణ."],
    ["Specialized management of Type 1 & 2 diabetes, thyroid disorders, and metabolic health.", "టైప్ 1 & 2 డయాబెటిస్, థైరాయిడ్ సమస్యలు మరియు జీవక్రియ ఆరోగ్య ప్రత్యేక నిర్వహణ."],
    ["evaluation of sinusitis, hearing disorders, allergic rhinitis, throat infections, and tonsil ailments.", "సైనసిటిస్, వినికిడి లోపాలు, అలర్జిక్ రైనైటిస్, గొంతు ఇన్ఫెక్షన్లు మరియు టాన్సిల్స్ సమస్యల మూల్యాంకనం."],
    ["Comfortable, hygienic general and sharing inpatient wards maintained under strict infection-control protocols.", "కఠినమైన ఇన్‌ఫెక్షన్ నియంత్రణ నిబంధనలతో నిర్వహించబడే సౌకర్యవంతమైన, పరిశుభ్రమైన జనరల్ మరియు షేరింగ్ వార్డులు."],
    ["Round-the-clock emergency casualty and trauma management led by experienced medical officers.", "అనుభవజ్ఞులైన వైద్యుల నేతృత్వంలో 24 గంటల అత్యవసర ప్రమాద మరియు ట్రామా నిర్వహణ సేవలు."],
    ["Intensive care unit with multi-parameter cardiac monitoring, invasive/non-invasive ventilation, and central oxygen.", "మల్టీ-పారామీటర్ కార్డియాక్ మానిటరింగ్, వెంటిలేటర్లు మరియు సెంట్రల్ ఆక్సిజన్‌తో కూడిన ఇంటెన్సివ్ కేర్ యూనిట్ (ICU)."],
    ["High-grade sterile operation theatre with modern surgical lighting, anesthesia workstations, and laparoscopy.", "ఆధునిక శస్త్రచికిత్స లైటింగ్, అనస్థీషియా వర్క్‌స్టేషన్‌లు మరియు లాపరోస్కోపీతో కూడిన హై-గ్రేడ్ స్టెరైల్ ఆపరేషన్ థియేటర్."],
    ["Round-the-clock pharmacy stocked with authentic medications, emergency injections, and consumables.", "ప్రామాణిక మందులు, అత్యవసర ఇంజెక్షన్లు మరియు వైద్య సామగ్రితో కూడిన 24 గంటల ఫార్మసీ."],
    ["Pathology, clinical biochemistry, and diagnostic laboratory investigations with fast-track report generation.", "వేగవంతమైన రిపోర్టులతో పాథాలజీ, క్లినికల్ బయోకెమిస్ట్రీ మరియు డయాగ్నస్టిక్ లేబొరేటరీ పరీక్షలు."],
    ["Digital 12-lead electrocardiography (ECG) for rapid evaluation of chest pain, arrhythmia, and cardiac health.", "ఛాతీ నొప్పి, అరిథ్మియా మరియు గుండె ఆరోగ్యాన్ని వేగంగా అంచనా వేయడానికి డిజిటల్ 12-లీడ్ ఈసీజీ (ECG)."],
    ["High-resolution diagnostic ultrasound for abdominal, pelvic, vascular, and antenatal examinations.", "పొత్తికడుపు, పెల్విక్, రక్తనాళాలు మరియు గర్భధారణ పరీక్షల కోసం హై-రిజల్యూషన్ డయాగ్నస్టిక్ అల్ట్రాసౌండ్."],
    ["Experienced and compassionate round-the-clock nursing care ensuring close patient monitoring.", "రోగుల నిరంతర ఆరోగ్య పర్యవేక్షణను నిర్ధారించే అనుభవజ్ఞులైన, దయగల 24 గంటల నర్సింగ్ సంరక్షణ."],
    ["24-hour dedicated ambulance service equipped with oxygen support and emergency transit equipment.", "ఆక్సిజన్ సపోర్ట్ మరియు అత్యవసర రవాణా పరికరాలతో కూడిన 24 గంటల ప్రత్యేక అంబులెన్స్ సేవ."],
    ["Childhood and adult vaccination center offering routine, preventive, and travel immunizations.", "సాధారణ, నివారణ మరియు ప్రయాణ టీకాలను అందించే పిల్లలు మరియు పెద్దల వ్యాక్సినేషన్ కేంద్రం."],
    ["Heart Health", "గుండె ఆరోగ్యం"],
    ["Preventive Care", "నివారణ సంరక్షణ"],
    ["10 Early Warning Signs of Heart Disease", "గుండె జబ్బుల 10 ముందస్తు హెచ్చరిక సంకేతాలు"],
    ["How to Lower Your Blood Pressure Naturally", "సహజంగా మీ రక్తపోటును ఎలా తగ్గించుకోవాలి"],
    ["The Mediterranean Diet & Heart Health", "మధ్యధరా ఆహారం & గుండె ఆరోగ్యం"],
    // Final batch of comprehensive translations covering all cards, blogs and forms
    ["Multi-parameter cardiac monitoring, ventilators, central oxygen, and continuous critical care supervision.", "మల్టీ-పారామీటర్ కార్డియాక్ మానిటరింగ్, వెంటిలేటర్లు, సెంట్రల్ ఆక్సిజన్ మరియు నిరంతర క్రిటికల్ కేర్ పర్యవేక్షణ."],
    ["Spacious air-conditioned private suites designed with companion amenities for dignified, stress-free recovery.", "రోగులు ఒత్తిడి లేకుండా కోలుకోవడానికి సహాయకుల వసతులతో కూడిన విశాలమైన ఎయిర్ కండిషన్డ్ ప్రైవేట్ సూట్ రూమ్‌లు."],
    ["Round-the-clock dispensary providing verified medications, life-saving injectables, and surgical supplies.", "ప్రామాణిక మందులు, ప్రాణాలను రక్షించే ఇంజెక్షన్లు మరియు శస్త్రచికిత్స సామగ్రిని 24 గంటలూ అందించే ఫార్మసీ."],
    ["Full-spectrum pathology, clinical biochemistry, and microbiology delivering rapid, precise investigation reports.", "వేగవంతమైన, ఖచ్చితమైన రిపోర్టులను అందించే సంపూర్ణ పాథాలజీ, బయోకెమిస్ట్రీ మరియు మైక్రోబయాలజీ లేబొరేటరీ."],
    ["Multi-lead electrocardiogram diagnostics facilitating rapid bedside cardiac evaluation and rhythm monitoring.", "పడక వద్దే తక్షణ గుండె పరీక్ష మరియు రిథమ్ పర్యవేక్షణకు సహాయపడే మల్టీ-లీడ్ ఈసీజీ డయాగ్నస్టిక్స్."],
    ["High-resolution sonography for abdominal, pelvic, vascular, obstetrical, and superficial tissue imaging.", "పొత్తికడుపు, పెల్విక్, రక్తనాళాలు, ప్రసూతి మరియు కణజాలాల ఇమేజింగ్ కోసం హై-రిజల్యూషన్ సోనోగ్రఫీ (అల్ట్రాసౌండ్)."],
    ["Sterile surgical theatre equipped with modern laparoscopy stacks for minimally invasive and general surgeries.", "చిన్న గాట్లతో చేసే లాపరోస్కోపీ మరియు సాధారణ శస్త్రచికిత్సల కోసం ఆధునిక పరికరాలతో కూడిన స్టెరైల్ ఆపరేషన్ థియేటర్."],
    ["Emergency patient transit vehicle equipped with life-support equipment, oxygen, and emergency medical personnel.", "లైఫ్-సపోర్ట్ పరికరాలు, ఆక్సిజన్ మరియు అత్యవసర వైద్య సిబ్బందితో కూడిన రోగుల రవాణా అంబులెన్స్ వాహనం."],
    ["అత్యవసర విభాగం patient transit vehicle equipped with life-support equipment, oxygen, and emergency medical personnel.", "లైఫ్-సపోర్ట్ పరికరాలు, ఆక్సిజన్ మరియు అత్యవసర వైద్య సిబ్బందితో కూడిన రోగుల రవాణా అంబులెన్స్ వాహనం."],
    ["Complete immunization programs for infants, children, adults, and international travelers per medical guidelines.", "వైద్య మార్గదర్శకాల ప్రకారం శిశువులు, పిల్లలు మరియు పెద్దలకు సంపూర్ణ టీకా రోగనిరోధకత కార్యక్రమాలు."],
    ["View All Facilities Details", "అన్ని సదుపాయాల వివరాలను చూడండి"],
    ["View అన్ని సదుపాయాలు Details", "అన్ని సదుపాయాల వివరాలను చూడండి"],
    ["Multi-disciplinary medical care across diagnostic, surgical, and therapeutic specialities.", "రోగనిర్ధారణ, శస్త్రచికిత్స మరియు చికిత్సా విభాగాలలో బహుళ-విభాగ వైద్య సంరక్షణ."],
    ["Primary healthcare, diagnosis of acute and chronic illnesses, lifestyle disease control, and adult preventive care.", "ప్రాథమిక ఆరోగ్య సంరక్షణ, తీవ్రమైన మరియు దీర్ఘకాలిక వ్యాధుల నిర్ధారణ, జీవనశైలి వ్యాధుల నియంత్రణ మరియు నివారణ సంరక్షణ."],
    ["Minimally invasive keyhole procedures and general surgeries in an advanced sterile theatre for faster recovery.", "రోగులు వేగంగా కోలుకోవడానికి ఆధునిక స్టెరైల్ థియేటర్‌లో చేసే కీహోల్ లాపరోస్కోపీ మరియు సాధారణ శస్త్రచికిత్సలు."],
    ["Specialized medical care for newborns, infants, children, and adolescents, including development checks.", "నవజాత శిశువులు, పిల్లలు మరియు కౌమారదశ పిల్లల కోసం ప్రత్యేక వైద్య సంరక్షణ మరియు ఎదుగుదల పరీక్షలు."],
    ["ప్రత్యేక విభాగాలు medical care for newborns, infants, children, and adolescents, including development checks.", "నవజాత శిశువులు, పిల్లలు మరియు కౌమారదశ పిల్లల కోసం ప్రత్యేక వైద్య సంరక్షణ మరియు ఎదుగుదల పరీక్షలు."],
    ["Fracture fixation, trauma surgery, joint arthritis management, spine care, and mobility restoration therapies.", "ఎముకల పగుళ్లు, ట్రామా సర్జరీ, కీళ్ల నొప్పులు (ఆర్థరైటిస్), వెన్నెముక సంరక్షణ మరియు చలనశీలత పునరుద్ధరణ చికిత్సలు."],
    ["Women's health, routine and high-risk antenatal care, normal delivery, cesarean sections, and gynecological surgeries.", "మహిళల ఆరోగ్యం, సాధారణ మరియు హై-రిస్క్ గర్భధారణ సంరక్షణ, సాధారణ ప్రసవాలు, సిజేరియన్లు మరియు స్త్రీ జననేంద్రియ శస్త్రచికిత్సలు."],
    ["Respiratory care for asthma, chronic obstructive pulmonary disease (COPD), bronchitis, and lung infections.", "ఉబ్బసం (ఆస్తమా), COPD, బ్రాంకైటిస్ మరియు ఊపిరితిత్తుల ఇన్ఫెక్షన్ల కోసం శ్వాసకోశ సంరక్షణ."],
    ["Diagnosis and treatment of sinusitis, tonsillitis, ear discharge, hearing loss, and vocal cord disorders.", "సైనసిటిస్, టాన్సిల్స్, చెవి చీము, వినికిడి లోపం మరియు స్వరపేటిక సమస్యల నిర్ధారణ మరియు చికిత్స."],
    ["Vision evaluations, refractive error management, cataract screenings, conjunctivitis, and ocular trauma care.", "కంటి చూపు పరీక్షలు, కంటి అద్దాల పరీక్ష, కంటిశుక్లం (క్యాటరాక్ట్) స్క్రీనింగ్, కండ్లకలక మరియు కంటి గాయాల చికిత్స."],
    ["Management of kidney infections, renal stone disease, proteinuria, acute kidney injury, and chronic kidney care.", "కిడ్నీ ఇన్ఫెక్షన్లు, మూత్రపిండాల్లో రాళ్ళు, ప్రోటీన్యూరియా, కిడ్నీ గాయాలు మరియు దీర్ఘకాలిక మూత్రపిండ సంరక్షణ."],
    ["Cardiac risk stratification, hypertension control, post-cardiac event recovery, and diagnostic ECG evaluation.", "గుండె ప్రమాద అంచనా, రక్తపోటు (బీపీ) నియంత్రణ, గుండె జబ్బుల అనంతర కోలుకోవడం మరియు ఈసీజీ పరీక్షలు."],
    ["Treatment for headache disorders, stroke rehabilitation, seizures, neuropathic pain, and neurodegenerative illnesses.", "తలనొప్పి, పక్షవాతం పునరావాసం, ఫిట్స్ (మూర్ఛ), నరాల నొప్పులు మరియు నాడీ సంబంధిత వ్యాధులకు చికిత్స."],
    ["Urinary tract infections (UTI), kidney and ureteric stones, benign prostatic hyperplasia, and male urological conditions.", "మూత్రనాళ ఇన్ఫెక్షన్లు (UTI), మూత్రపిండాలు మరియు మూత్రనాళాల్లో రాళ్ళు, ప్రోస్టేట్ సమస్యలు మరియు యూరాలజీ పరిస్థితులు."],
    ["Acid-peptic disease, gastritis, viral hepatitis, fatty liver, gallbladder stones, and chronic indigestion management.", "ఎసిడిటీ, గ్యాస్ట్రిటిస్, హెపటైటిస్, ఫ్యాటీ లివర్, పిత్తాశయ రాళ్ళు మరియు దీర్ఘకాలిక అజీర్ణ సమస్యల నిర్వహణ."],
    ["Comprehensive multi-morbidity healthcare for elderly patients, polypharmacy review, and functional wellness.", "వృద్ధ రోగుల కోసం బహుళ-వ్యాధుల సమగ్ర వైద్య సంరక్షణ, మందుల సమీక్ష మరియు వృద్ధాప్య ఆరోగ్య సంరక్షణ."],
    ["Glycemic optimization for type 1 and type 2 diabetes, thyroid dysfunction, and endocrine metabolic management.", "టైప్ 1 మరియు టైప్ 2 మధుమేహం (డయాబెటిస్), థైరాయిడ్ లోపాలు మరియు ఎండోక్రైన్ జీవక్రియల సమగ్ర నిర్వహణ."],
    ["View All Specialities Details", "అన్ని వైద్య విభాగాల వివరాలను చూడండి"],
    ["View అన్ని ప్రత్యేక విభాగాలు Details", "అన్ని వైద్య విభాగాల వివరాలను చూడండి"],
    ["Expert Medical Team Behind Your Care", "మీ సంరక్షణ వెనుక ఉన్న నిపుణులైన వైద్య బృందం"],
    ["Led by senior physicians and seasoned surgeons dedicated to accurate diagnosis, personalized treatment, and holistic patient recovery.", "ఖచ్చితమైన రోగనిర్ధారణ, వ్యక్తిగత చికిత్స మరియు రోగులు త్వరగా కోలుకోవడానికి అంకితమైన సీనియర్ వైద్యుల బృందం."],
    ["Experienced Clinical Team", "అనుభవజ్ఞులైన క్లినికల్ బృందం"],
    ["Multidisciplinary Specialists & Surgeons", "బహుళ-విభాగ నిపుణులు & సర్జన్లు"],
    ["Round-the-Clock On-Call Support", "24 గంటల ఆన్-కాల్ నిపుణుల మద్దతు"],
    ["Schedule Doctor Consultation", "డాక్టర్ సంప్రదింపుల సమయాన్ని నమోదు చేసుకోండి"],
    ["Meet Doctor", "వైద్యులను కలవండి"],
    ["Consultant Physician & Geriatrician", "కన్సల్టెంట్ ఫిజీషియన్ & జెరియాట్రిషియన్"],
    ["Consultant Physician and Geriatrician", "కన్సల్టెంట్ ఫిజీషియన్ మరియు జెరియాట్రిషియన్"],
    ["MBBS, MD (General Medicine)", "ఎంబీబీఎస్, ఎండీ (జనరల్ మెడిసిన్)"],
    ["Fellowship in Geriatric Medicine", "ఫెలోషిప్ ఇన్ జెరియాట్రిక్ మెడిసిన్"],
    ["Dr. Abhilash Jain Bhansali is a dedicated Consultant Physician & Geriatrician offering evidence-based medical care for acute illnesses, multi-system disorders, chronic lifestyle conditions, and specialized health needs of elderly adults. He consults at GJS Multi Specialty Hospital, Madhurawada, Visakhapatnam.", "డాక్టర్ అభిలాష్ జైన్ భన్సాలీ ఒక అంకితభావంగల కన్సల్టెంట్ ఫిజీషియన్ మరియు జెరియాట్రిషియన్. ఆయన తీవ్రమైన అనారోగ్యాలు, దీర్ఘకాలిక జీవనశైలి వ్యాధులు మరియు వృద్ధుల ఆరోగ్య సమస్యలకు నిపుణులైన వైద్య సేవలను అందిస్తున్నారు."],
    ["In-House Clinical Specialties", "ఆసుపత్రిలోని క్లినికల్ విభాగాలు"],
    ["Multi-Disciplinary Expertise Under One Roof", "ఒకే చోట బహుళ-విభాగ నిపుణుల వైద్య సేవలు"],
    ["Browse Full Services", "పూర్తి సేవలను బ్రౌజ్ చేయండి"],
    ["Emergency Wing", "అత్యవసర విభాగం"],
    ["General Ward", "జనరల్ వార్డు"],
    ["Sharing Ward", "షేరింగ్ వార్డు"],
    ["Single Room", "సింగిల్ రూమ్"],
    ["Suite Room", "సూట్ రూమ్"],
    ["Operation Theatre (OT)", "ఆపరేషన్ థియేటర్ (OT)"],
    ["Pharmacy", "ఫార్మసీ"],
    ["Pathology Laboratory", "పాథాలజీ లేబొరేటరీ"],
    ["Electrocardiogram (ECG)", "ఎలక్ట్రోకార్డియోగ్రామ్ (ECG)"],
    ["Ultrasound Imaging", "అల్ట్రాసౌండ్ ఇమేజింగ్"],
    ["Experienced Nursing", "అనుభవజ్ఞులైన నర్సింగ్ సేవలు"],
    ["Ambulance Transit", "అంబులెన్స్ రవాణా సేవ"],
    ["Vaccination Center", "వ్యాక్సినేషన్ కేంద్రం"],
    ["Patient Care Environment", "రోగి సంరక్షణ వాతావరణం"],
    ["Infrastructure", "మౌలిక సదుపాయాలు"],
    ["Clinical Infrastructure", "క్లినికల్ మౌలిక సదుపాయాలు"],
    ["Hospital Overview", "ఆసుపత్రి అవలోకనం"],
    ["Frequently Asked Questions", "తరచుగా అడిగే ప్రశ్నలు"],
    ["Common patient inquiries regarding hospital admissions, emergency services, visiting hours, and clinical appointments.", "ఆసుపత్రి చేరికలు, అత్యవసర సేవలు, సందర్శన వేళలు మరియు అపాయింట్‌మెంట్‌ల గురించి తరచుగా అడిగే ప్రశ్నలు."],
    ["What are the hospital emergency hours?", "ఆసుపత్రి అత్యవసర సేవల వేళలు ఏమిటి?"],
    ["GJS Hospital operates 24 hours a day, 7 days a week for casualty and emergency trauma cases with round-the-clock doctors and nursing staff on duty.", "GJS ఆసుపత్రి రోజూ 24 గంటలు, వారంలో 7 రోజులు వైద్యులు మరియు నర్సింగ్ సిబ్బందితో అత్యవసర సేవలను అందిస్తుంది."],
    ["How can I book an outpatient consultation?", "నేను ఔట్ పేషెంట్ సంప్రదింపుల సమయాన్ని ఎలా బుక్ చేసుకోవచ్చు?"],
    ["You can book by calling our front desk at 7981225781, via our online enquiry form, or by sending a message on our official WhatsApp assistant.", "మీరు మా ఫ్రంట్ డెస్క్ 7981225781కు కాల్ చేయడం ద్వారా, ఆన్‌లైన్ విచారణ ఫారమ్ ద్వారా లేదా మా వాట్సాప్ అసిస్టెంట్ ద్వారా బుక్ చేసుకోవచ్చు."],
    ["Does the hospital have an in-house pharmacy and diagnostic lab?", "ఆసుపత్రిలో ఇన్-హౌస్ ఫార్మసీ మరియు ల్యాబ్ అందుబాటులో ఉన్నాయా?"],
    ["Yes, our full-spectrum pharmacy, diagnostic pathology laboratory, digital ECG, and ultrasound are available 24/7 on hospital premises.", "అవును, మా పూర్తి ఫార్మసీ, పాథాలజీ ల్యాబ్, ఈసీజీ మరియు అల్ట్రాసౌండ్ ఆసుపత్రి ప్రాంగణంలోనే 24/7 అందుబాటులో ఉన్నాయి."],
    ["What types of inpatient room accommodations are available?", "ఎలాంటి ఇన్‌పేషెంట్ గదుల వసతులు అందుబాటులో ఉన్నాయి?"],
    ["We offer executive suite rooms, private single recovery rooms, comfortable twin-sharing wards, and hygienic general inpatient wards across our 50-bed setup.", "మా 50 పడకల విభాగంలో ఎగ్జిక్యూటివ్ సూట్ గదులు, ప్రైవేట్ సింగిల్ గదులు, ట్విన్-షేరింగ్ మరియు శుభ్రమైన జనరల్ వార్డులు అందుబాటులో ఉన్నాయి."],
    ["Where is GJS Multi Specialty Hospital located?", "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్ ఎక్కడ ఉంది?"],
    ["The hospital is located at MIG-223, Opposite ICICI Bank, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam, Andhra Pradesh 530041.", "ఆసుపత్రి విశాఖపట్నం, మధురవాడ, మిథిలాపురి వుడా కాలనీ, ఐసీఐసీఐ బ్యాంక్ ఎదురుగా, MIG-223 నంబర్‌లో ఉంది."],
    ["Book Appointment / Enquiry", "అపాయింట్‌మెంట్ బుకింగ్ / విచారణ"],
    ["Emergency Call", "అత్యవసర కాల్"],
    ["Call Emergency", "అత్యవసర విభాగానికి కాల్ చేయండి"],
    ["Call Doctor", "వైద్యుడికి కాల్ చేయండి"],
    ["Front Desk", "ఫ్రంట్ డెస్క్"],
    ["Reception", "రిసెప్షన్"],
    ["Enquiry Desk", "విచారణ డెస్క్"],
    ["Get Directions", "దారి తెలుసుకోండి"],
    ["View on Google Maps", "గూగుల్ మ్యాప్స్‌లో చూడండి"],
    ["Direct Contact", "నేరుగా సంప్రదించండి"],
    ["Help & Information", "సహాయం & సమాచారం"],
    ["Patient Support", "రోగుల సహాయ కేంద్రం"],
    ["Medical Care", "వైద్య సంరక్షణ"],
    ["Specialities & Treatments", "వైద్య విభాగాలు & చికిత్సలు"],
    ["Inpatient Care", "ఇన్‌పేషెంట్ సంరక్షణ"],
    ["Outpatient Care", "ఔట్ పేషెంట్ సంరక్షణ"],
    ["Emergency Care", "అత్యవసర సంరక్షణ"],
    ["Diagnostic Care", "డయాగ్నస్టిక్ సంరక్షణ"],
    ["Surgical Care", "శస్త్రచికిత్స సంరక్షణ"],
    ["Quality Healthcare, Close to Home", "నమ్మకమైన వైద్య సేవలు, మీ చెంతనే"],
    ["Trusted Healthcare, Close to Home", "నమ్మకమైన వైద్య సేవలు, మీ చెంతనే"],
    ["Trusted Healthcare", "నమ్మకమైన వైద్య సేవలు"],
    ["Close to Home", "మీ చెంతనే"],
    ["Close to Home.", "మీ చెంతనే."],
    ["Advanced multispeciality care, experienced doctors and compassionate treatment — all under one roof.", "అత్యాధునిక మల్టీస్పెషాలిటీ వైద్యం, అనుభవజ్ఞులైన వైద్యులు మరియు ఆత్మీయ చికిత్స — అన్నీ ఒకే చోట."],
    ["CardioCare Blog", "కార్డియో కేర్ బ్లాగ్"],
    ["Latest Health News", "తాజా ఆరోగ్య వార్తలు"],
    ["Heart Health Tips", "గుండె ఆరోగ్య చిట్కాలు"],
    ["Diet & Nutrition", "ఆహారం & పోషకాహారం"],
    ["Fitness & Exercise", "ఫిట్‌నెస్ & వ్యాయామం"],
    ["Mental Health & Stress", "మానసిక ఆరోగ్యం & ఒత్తిడి"],
    ["Patient Stories", "రోగుల విజయగాథలు"],
    ["Medical Insights", "వైద్య పరిశోధనలు"],
    ["Cardiology Guides", "కార్డియాలజీ మార్గదర్శకాలు"],
    ["How Much Exercise Does Your Heart Really Need?", "మీ గుండెకు ఎంత వ్యాయామం నిజంగా అవసరం?"],
    ["The Hidden Link Between Stress and Heart Disease", "ఒత్తిడి మరియు గుండె జబ్బుల మధ్య దాగి ఉన్న సంబంధం"],
    ["Chronic stress doesn't just feel bad — it physically damages your heart. Learn how to break the cycle with science-backed relaxation techniques.", "దీర్ఘకాలిక ఒత్తిడి గుండెకు శారీరకంగా హాని చేస్తుంది. సైన్స్ ఆధారిత విశ్రాంతి పద్ధతులతో ఆ చక్రాన్ని ఎలా ఆపాలో తెలుసుకోండి."],
    ["Exploring decades of research on how the Mediterranean eating pattern protects against cardiovascular disease and promotes longevity.", "మధ్యధరా ఆహారపు అలవాట్లు గుండె జబ్బుల నుండి ఎలా రక్షిస్తాయో మరియు దీర్ఘాయువును ఎలా ప్రోత్సహిస్తాయో వివరిస్తుంది."],
    ["March 22, 2026", "మార్చి 22, 2026"],
    ["March 5, 2026", "మార్చి 5, 2026"],
    ["April 10, 2026", "ఏప్రిల్ 10, 2026"],
    ["April 28, 2026", "ఏప్రిల్ 28, 2026"],
    ["May 15, 2026", "మే 15, 2026"],
    ["March", "మార్చి"],
    ["April", "ఏప్రిల్"],
    ["May", "మే"],
    ["June", "జూన్"],
    ["July", "జూలై"],
    ["August", "ఆగస్టు"],
    ["September", "సెప్టెంబరు"],
    ["October", "అక్టోబరు"],
    ["November", "నవంబరు"],
    ["December", "డిసెంబరు"],
    ["January", "జనవరి"],
    ["February", "ఫిబ్రవరి"],
    ["Read Full Article", "పూర్తి కథనాన్ని చదవండి"],
    ["Share This Article", "ఈ కథనాన్ని షేర్ చేయండి"],
    ["Related Articles", "సంబంధిత కథనాలు"],
    ["Leave a Reply", "స్పందనను తెలియజేయండి"],
    ["Comment", "వ్యాఖ్యానించండి"],
    ["Comments", "వ్యాఖ్యలు"],
    ["Post Comment", "వ్యాఖ్యను పోస్ట్ చేయండి"],
    ["Newsletter", "సమాచార పత్రిక"],
    ["Stay Updated", "తాజా సమాచారాన్ని పొందండి"],
    ["Get the latest health updates directly to your inbox.", "తాజా ఆరోగ్య సమాచారాన్ని నేరుగా మీ ఇన్‌బాక్స్‌లో పొందండి."],
    ["Enter your email", "మీ ఈమెయిల్‌ను నమోదు చేయండి"],
    ["Enter your mobile number", "మీ మొబైల్ నంబర్‌ను నమోదు చేయండి"],
    ["Choose rating", "రేటింగ్‌ను ఎంచుకోండి"],
    ["Choose how you would like to share your feedback", "మీ అభిప్రాయాన్ని ఎలా పంచుకోవాలనుకుంటున్నారో ఎంచుకోండి"],
    ["Email feedback directly to GJS Hospital", "నేరుగా GJS ఆసుపత్రికి ఈమెయిల్ ద్వారా పంపండి"],
    ["Prefill and review feedback in WhatsApp", "వాట్సాప్‌లో సమీక్షించి పంపండి"],
    ["Star Rating", "స్టార్ రేటింగ్"],
    ["Very Poor", "చాలా అసంతృప్తిగా ఉంది"],
    ["Poor", "అసంతృప్తికరం"],
    ["Average", "పర్వాలేదు"],
    ["Good", "బాగుంది"],
    ["Excellent", "అత్యద్భుతం"],
    ["Rate Us", "మాకు రేటింగ్ ఇవ్వండి"],
    ["Submit Review", "సమీక్షను సమర్పించండి"],
    ["Patient Name", "రోగి పేరు"],
    ["Attendant Name", "సహాయకుడి పేరు"],
    ["Visit Date", "సందర్శించిన తేదీ"],
    ["Department Visited", "సందర్శించిన విభాగం"],
    ["Doctor Consulted", "సంప్రదించిన వైద్యులు"],
    ["How was your treatment?", "మీ చికిత్స ఎలా ఉంది?"],
    ["Staff behavior and courtesy", "సిబ్బంది ప్రవర్తన మరియు మర్యాద"],
    ["Cleanliness and hygiene", "పరిశుభ్రత మరియు పరిశుద్ధత"],
    ["Wait time before consultation", "సంప్రదింపులకు ముందు నిరీక్షణ సమయం"],
    ["Billing transparency", "బిల్లింగ్ పారదర్శకత"],
    ["Overall satisfaction", "మొత్తం సంతృప్తి"],
    ["Thank you for your valuable feedback!", "మీ విలువైన అభిప్రాయానికి ధన్యవాదాలు!"],
    // Comprehensive new translations for all remaining English words
    ["About", "మా గురించి"],
    ["Explore", "అన్వేషించండి"],
    ["Explore Details", "వివరాలు చూడండి"],
    ["View Details", "వివరాలు చూడండి"],
    ["Read More", "మరింత చదవండి"],
    ["Read Article", "కథనం చదవండి"],
    ["Welcome to", "స్వాగతం"],
    ["View Map →", "మ్యాప్ చూడండి →"],
    ["View Location & Map →", "స్థానం & మ్యాప్ చూడండి →"],
    ["Visual Tour", "దృశ్య సందర్శన"],
    ["Hospital Image Notice:", "ఆసుపత్రి ఫోటోల గమనిక:"],
    ["Hospital Image గ్యాలరీ", "ఆసుపత్రి ఫోటో గ్యాలరీ"],
    ["Open Full గ్యాలరీ", "పూర్తి గ్యాలరీని తెరవండి"],
    ["Hospital & Reception", "ఆసుపత్రి & రిసెప్షన్"],
    ["Hospital Exterior Facade", "ఆసుపత్రి బాహ్య దృశ్యం"],
    ["Hospital Facility", "ఆసుపత్రి సదుపాయం"],
    ["Capacity: 50 పడకలు", "సామర్థ్యం: 50 పడకలు"],
    ["Clinical Facility", "క్లినికల్ సదుపాయం"],
    ["Clinical డయాగ్నస్టిక్స్", "క్లినికల్ డయాగ్నస్టిక్స్"],
    ["Clinical Pathology Lab", "క్లినికల్ పాథాలజీ ల్యాబ్"],
    ["Available In-House", "ఆసుపత్రిలోనే అందుబాటులో ఉంది"],
    ["Check Availability", "లభ్యతను తనిఖీ చేయండి"],
    ["24-Hour Counter", "24 గంటల కౌంటర్"],
    ["24-Hour Transport", "24 గంటల రవాణా సేవ"],
    ["24/7 Dedicated", "24/7 అంకితభావ సేవ"],
    ["24/7 Emergency Wing", "24/7 అత్యవసర విభాగం"],
    ["24/7 Nursing Care", "24/7 నర్సింగ్ సంరక్షణ"],
    ["24/7 Telephone", "24/7 టెలిఫోన్ సేవ"],
    ["Round-the-clock Nursing", "24 గంటల నర్సింగ్ సేవ"],
    ["Private Suite", "ప్రైవేట్ సూట్ రూమ్"],
    ["Private Inpatient", "ప్రైవేట్ ఇన్‌పేషెంట్ గది"],
    ["Semi-Private", "సెమీ ప్రైవేట్ (ట్విన్ షేరింగ్)"],
    ["Community Inpatient", "జనరల్ ఇన్‌పేషెంట్ వార్డు"],
    ["Inpatient Rooms", "ఇన్‌పేషెంట్ గదులు"],
    ["50-Bed Inpatient Setup", "50 పడకల ఇన్‌పేషెంట్ విభాగం"],
    ["Patient Email", "రోగి ఈమెయిల్"],
    ["(Optional)", "(ఐచ్ఛికం)"],
    ["Patient పూర్తి పేరు", "రోగి పూర్తి పేరు"],
    ["Overall Experience", "మొత్తం అనుభవం"],
    ["Select a rating", "రేటింగ్‌ను ఎంచుకోండి"],
    ["What went wrong?", "సమస్య ఏమిటి?"],
    ["Problem Title", "సమస్య శీర్షిక"],
    ["Problem Description", "సమస్య వివరణ"],
    ["0 / 1,000 words", "0 / 1,000 పదాలు"],
    ["words", "పదాలు"],
    ["Additional Comments (Optional)", "అదనపు వ్యాఖ్యలు (ఐచ్ఛికం)"],
    ["Submit via Email", "ఈమెయిల్ ద్వారా సమర్పించండి"],
    ["Submit via WhatsApp", "వాట్సాప్ ద్వారా పంపండి"],
    ["Suite & సింగిల్ రూమ్‌లు", "సూట్ & సింగిల్ రూమ్‌లు"],
    ["General & షేరింగ్ వార్డులు", "జనరల్ & షేరింగ్ వార్డులు"],
    ["OT & Nursing", "ఆపరేషన్ థియేటర్ & నర్సింగ్"],
    ["Operation Theatre with Laparoscopy", "లాపరోస్కోపీతో కూడిన ఆపరేషన్ థియేటర్"],
    ["24/7 ఫార్మసీ (మందుల దుకాణం) & Laboratory", "24/7 ఫార్మసీ & లేబొరేటరీ"],
    ["Laboratory", "లేబొరేటరీ"],
    ["Call Desk: 7981225781", "కాల్ డెస్క్: 7981225781"],
    ["Call Ambulance: 7981225781", "అంబులెన్స్ కాల్: 7981225781"],
    ["Call 7981225781", "కాల్ చేయండి: 7981225781"],
    ["Enquire Admission", "అడ్మిషన్ కోసం విచారించండి"],
    ["Enquire Lab Tests", "ల్యాబ్ పరీక్షల కోసం విచారించండి"],
    ["Enquire Room", "గది కోసం విచారించండి"],
    ["Enquire Schedule", "సమయాల కోసం విచారించండి"],
    ["Enquire Sonography", "సోనోగ్రఫీ కోసం విచారించండి"],
    ["Enquire", "విచారించండి"],
    ["Know More", "మరింత తెలుసుకోండి"],
    ["15 Core ప్రత్యేక వైద్య విభాగాలు", "ప్రత్యేక వైద్య విభాగాలు"],
    ["Comprehensive Medical Specialities", "సమగ్ర ప్రత్యేక వైద్య విభాగాలు"],
    ["Round-the-Clock అంబులెన్స్ సేవ", "24 గంటల అంబులెన్స్ సేవ"],
    ["Appointment విచారణ", "అపాయింట్‌మెంట్ విచారణ"],
    ["ఫోన్ నంబర్ (10 Digits)", "ఫోన్ నంబర్ (10 అంకెలు)"],
    ["జనరల్ మెడిసిన్ & Surgery", "జనరల్ మెడిసిన్ & సర్జరీ"],
    ["డయాగ్నస్టిక్స్ & Lab", "డయాగ్నస్టిక్స్ & ల్యాబ్"],
    ["శ్వాసకోశ ఆరోగ్యం Care", "శ్వాసకోశ ఆరోగ్య సంరక్షణ"],
    ["Brain & Nerves", "మెదడు & నరాలు"],
    ["Kidney Care", "కిడ్నీ సంరక్షణ"],
    ["Urinary Health", "మూత్రపిండ & మూత్రాశయ ఆరోగ్యం"],
    ["Eye Health", "కంటి ఆరోగ్యం"],
    ["Ear, Nose, Throat", "చెవి, ముక్కు, గొంతు (ENT)"],
    ["Metabolic Care", "జీవక్రియ & మధుమేహ సంరక్షణ"],
    ["Senior Care", "వృద్ధాప్య సంరక్షణ (జెరియాట్రిక్స్)"],
    ["Serving the Community", "సమాజానికి నిరంతర సేవ"],
    ["Support & Services", "సహాయం & సేవలు"],
    ["Take Action Today", "ఈరోజే సంప్రదించండి"],
    ["Medical Sonography", "మెడికల్ సోనోగ్రఫీ"],
    ["ECG Unit", "ఈసీజీ విభాగం"],
    ["ECG (Electrocardiogram)", "ఈసీజీ (ఎలక్ట్రో కార్డియోగ్రామ్)"],
    ["Individual Care", "వ్యక్తిగత ప్రత్యేక సంరక్షణ"],
    ["Immunization", "వ్యాక్సినేషన్ & రోగనిరోధకత"],
    ["Vaccination Services", "టీకా (వ్యాక్సినేషన్) సేవలు"],
    ["Ward Information", "వార్డు సమాచారం"],
    ["Our Location", "మా ఆసుపత్రి చిరునామా"],
    ["Email Contact", "ఈమెయిల్ సంప్రదింపు"],
    ["Emergency Only", "అత్యవసర పరిస్థితులకు మాత్రమే"],
    ["Currently Open", "ప్రస్తుతం తెరిచి ఉంది"],
    ["Open 24/7", "24/7 తెరిచి ఉంటుంది"],
    ["Categories", "విభాగాలు"],
    ["Tags", "ట్యాగ్‌లు"],
    ["Recent Posts", "ఇటీవలి కథనాలు"],
    ["Featured", "ప్రత్యేక కథనం"],
    ["View All", "అన్నీ చూడండి"],
    ["Choose how you would like to share your feedback. You can submit directly via Email (Web3Forms) to GJS Hospital, or prefill and review in WhatsApp.", "మీ అభిప్రాయాన్ని ఎలా పంచుకోవాలనుకుంటున్నారో ఎంచుకోండి. మీరు నేరుగా GJS హాస్పిటల్‌కు ఈమెయిల్ ద్వారా సమర్పించవచ్చు లేదా వాట్సాప్‌లో సమీక్షించి పంపవచ్చు."],
    ["MIG-223, Opp. ICICI Bank, Mithilapuri VUDA Colony", "MIG-223, ఐసీఐసీఐ బ్యాంక్ ఎదురుగా, మిథిలాపురి వుడా కాలనీ"],
    ["Madhurawada, Vizag", "మధురవాడ, వైజాగ్"],
    ["Madhurawada, Visakhapatnam", "మధురవాడ, విశాఖపట్నం"],
    ["Round-the-Clock", "24 గంటల"],
    ["15 Core", "ప్రధాన"],
    [", located in Madhurawada, Visakhapatnam. Offering 50-bed inpatient care, round-the-clock emergency services, an advanced ఇంటెన్సివ్ కేర్ యూనిట్ (ICU), laparoscopic surgery theatre, in-house diagnostics, and comprehensive treatment across medical specialities.", ", విశాఖపట్నం, మధురవాడలో ఉంది. 50 పడకల ఇన్‌పేషెంట్ సంరక్షణ, 24 గంటల అత్యవసర సేవలు, అత్యాధునిక ఇంటెన్సివ్ కేర్ యూనిట్ (ICU), లాపరోస్కోపిక్ సర్జరీ థియేటర్, ఇన్-హౌస్ డయాగ్నస్టిక్స్ మరియు వైద్య విభాగాలలో సమగ్ర చికిత్సను అందిస్తోంది."],
    [", located in Madhurawada, Visakhapatnam. Offering 50-bed inpatient care, round-the-clock emergency services, an advanced Intensive Care Unit (ICU), laparoscopic surgery theatre, in-house diagnostics, and comprehensive treatment across medical specialities.", ", విశాఖపట్నం, మధురవాడలో ఉంది. 50 పడకల ఇన్‌పేషెంట్ సంరక్షణ, 24 గంటల అత్యవసర సేవలు, అత్యాధునిక ఇంటెన్సివ్ కేర్ యూనిట్ (ICU), లాపరోస్కోపిక్ సర్జరీ థియేటర్, ఇన్-హౌస్ డయాగ్నస్టిక్స్ మరియు వైద్య విభాగాలలో సమగ్ర చికిత్సను అందిస్తోంది."],
    [", located in Madhurawada, Visakhapatnam. Offering 50-bed inpatient care, round-the-clock emergency services, an advanced ఇంటెన్సివ్ కేర్ యూనిట్ (ICU), laparoscopic surgery theatre, in-house diagnostics, and comprehensive treatment across 15 medical specialities.", ", విశాఖపట్నం, మధురవాడలో ఉంది. 50 పడకల ఇన్‌పేషెంట్ సంరక్షణ, 24 గంటల అత్యవసర సేవలు, అత్యాధునిక ఇంటెన్సివ్ కేర్ యూనిట్ (ICU), లాపరోస్కోపిక్ సర్జరీ థియేటర్, ఇన్-హౌస్ డయాగ్నస్టిక్స్ మరియు 15 వైద్య విభాగాలలో సమగ్ర చికిత్సను అందిస్తోంది."],
    [", located in Madhurawada, Visakhapatnam. Offering 50-bed inpatient care, round-the-clock emergency services, an advanced Intensive Care Unit (ICU), laparoscopic surgery theatre, in-house diagnostics, and comprehensive treatment across 15 medical specialities.", ", విశాఖపట్నం, మధురవాడలో ఉంది. 50 పడకల ఇన్‌పేషెంట్ సంరక్షణ, 24 గంటల అత్యవసర సేవలు, అత్యాధునిక ఇంటెన్సివ్ కేర్ యూనిట్ (ICU), లాపరోస్కోపిక్ సర్జరీ థియేటర్, ఇన్-హౌస్ డయాగ్నస్టిక్స్ మరియు 15 వైద్య విభాగాలలో సమగ్ర చికిత్సను అందిస్తోంది."],
    ["Comprehensive inpatient accommodation spanning suite rooms, single rooms, general wards, and sharing wards under attentive 24/7 care.", "శ్రద్ధగల 24/7 వైద్య సంరక్షణలో సూట్ గదులు, సింగిల్ గదులు, జనరల్ వార్డులు మరియు షేరింగ్ వార్డులతో కూడిన సమగ్ర ఇన్‌పేషెంట్ వసతి."],
    ["Continuous casualty and trauma intervention backed by dedicated critical care specialists and emergency response equipment.", "అంకితభావంతో పనిచేసే క్రిటికల్ కేర్ నిపుణులు మరియు అత్యవసర పరికరాలతో నిరంతర ప్రమాద మరియు ట్రామా అత్యవసర వైద్య సంరక్షణ."],
    ["A high-grade sterile operation theatre equipped with modern anesthesia workstations, surgical illumination, and high-definition laparoscopy equipment for minimally invasive keyhole procedures.", "చిన్న గాట్లతో చేసే శస్త్రచికిత్సల కోసం ఆధునిక అనస్థీషియా వర్క్‌స్టేషన్‌లు, శస్త్రచికిత్స లైట్లు మరియు హై-డెఫినిషన్ లాపరోస్కోపీ పరికరాలతో కూడిన అధిక-నాణ్యత స్టెరైల్ ఆపరేషన్ థియేటర్."],
    ["An on-site hospital pharmacy dispensing genuine medicines, surgical consumables, emergency drugs, and outpatient prescriptions around the clock.", "అన్ని రకాల ప్రామాణిక ఔషధాలు, శస్త్రచికిత్స సామగ్రి, అత్యవసర మందులు మరియు ఔట్ పేషెంట్ ప్రిస్క్రిప్షన్‌లను 24 గంటలూ అందించే ఆసుపత్రి ఫార్మసీ."],
    ["A comprehensive diagnostic laboratory delivering rapid clinical biochemistry, hematology, clinical pathology, and microbiology investigations with stringent quality control.", "ఖచ్చితమైన నాణ్యతా నియంత్రణతో వేగవంతమైన క్లినికల్ బయోకెమిస్ట్రీ, హెమటాలజీ, పాథాలజీ మరియు మైక్రోబయాలజీ పరీక్షలను అందించే సమగ్ర డయాగ్నస్టిక్ లేబొరేటరీ."],
    ["12-lead Electrocardiography recording electrical heart activity to evaluate chest discomfort, detect arrhythmias, and support emergency cardiac assessments.", "ఛాతీలో అసౌకర్యాన్ని అంచనా వేయడానికి, గుండె అరిథ్మియాలను గుర్తించడానికి మరియు అత్యవసర గుండె పరీక్షలకు తోడ్పడే 12-లీడ్ ఎలక్ట్రోకార్డియోగ్రఫీ (ECG)."],
    ["High-resolution ultrasound imaging supporting abdominal, pelvic, obstetric, vascular, and small-part diagnostic evaluations under certified radiologist supervision.", "సర్టిఫైడ్ రేడియాలజిస్ట్ పర్యవేక్షణలో పొత్తికడుపు, పెల్విక్, ప్రసూతి మరియు రక్తనాళాల రోగనిర్ధారణ పరీక్షలకు సహాయపడే హై-రిజల్యూషన్ అల్ట్రాసౌండ్ స్కానింగ్."],
    ["Dedicated pediatric and adult vaccination programs offering comprehensive immunization according to national health and pediatric guidelines.", "జాతీయ ఆరోగ్య మరియు పీడియాట్రిక్ మార్గదర్శకాల ప్రకారం పిల్లలు మరియు పెద్దలకు సంపూర్ణ టీకా రోగనిరోధకతను అందించే ప్రత్యేక వ్యాక్సినేషన్ సేవలు."],
    ["Clean, well-ventilated, hygienic general inpatient wards maintained to high clinical and infection-control standards.", "అత్యున్నత క్లినికల్ మరియు ఇన్‌ఫెక్షన్ నియంత్రణ ప్రమాణాలతో నిర్వహించబడే పరిశుభ్రమైన, మంచి గాలి వెలుతురు గల జనరల్ ఇన్‌పేషెంట్ వార్డులు."],
    ["Comfortable twin-sharing rooms providing an optimal balance of cost-efficiency, privacy, and clinical care.", "ఖర్చు ఆదా, ఏకాంతం మరియు నాణ్యమైన వైద్య సంరక్షణల మధ్య సరైన సమతుల్యతను అందించే సౌకర్యవంతమైన ట్విన్-షేరింగ్ గదులు."],
    ["Compassionate, qualified nursing professionals providing round-the-clock bedside assistance and patient monitoring.", "రోగులకు 24 గంటలూ పడక వద్ద సహాయం మరియు నిరంతర ఆరోగ్య పర్యవేక్షణను అందించే దయగల, అర్హత కలిగిన నర్సింగ్ సిబ్బంది."],
    ["Dedicated single recovery rooms ensuring quiet, focused patient healing with individualized nursing.", "వ్యక్తిగత నర్సింగ్ సంరక్షణతో రోగులు ప్రశాంతంగా కోలుకోవడానికి నిర్దేశించబడిన ప్రత్యేక సింగిల్ రికవరీ గదులు."],
    ["Spacious executive hospital suites featuring a private patient room, accompanying attendant lounge, dedicated attached washroom, climate control, television, and priority nursing.", "ప్రత్యేక రోగి గది, సహాయకుల లాంజ్, అటాచ్డ్ వాష్‌రూమ్, ఎయిర్ కండిషనింగ్, టీవీ మరియు ప్రాధాన్యత నర్సింగ్‌తో కూడిన విశాలమైన ఎగ్జిక్యూటివ్ హాస్పిటల్ సూట్ గదులు."],
    ["Around-the-clock emergency patient transport ambulance service equipped to respond swiftly and transfer emergency patients safely to GJS Hospital.", "అత్యవసర రోగులను వేగంగా మరియు సురక్షితంగా GJS ఆసుపత్రికి చేర్చడానికి సిద్ధంగా ఉన్న 24 గంటల అత్యవసర అంబులెన్స్ రవాణా సేవ."],
    ["A glimpse into the clinical environment, patient rooms, diagnostic units, and surgical suites at GJS Hospital.", "GJS ఆసుపత్రిలోని క్లినికల్ వాతావరణం, రోగుల గదులు, డయాగ్నస్టిక్ యూనిట్లు మరియు ఆపరేషన్ థియేటర్ల దృశ్యాలు."],
    ["Addresses digestive disorders of the gastrointestinal tract, stomach, liver, gallbladder, and pancreas, including chronic acidity, gastritis, and digestive health management.", "జీర్ణశయాంతర ప్రేగు, కడుపు, కాలేయం, పిత్తాశయం మరియు క్లోమము యొక్క జీర్ణ సమస్యలు, ఎసిడిటీ, గ్యాస్ట్రిటిస్ మరియు జీర్ణ ఆరోగ్య సమస్యలకు చికిత్స."],
    ["Diagnostic care for ear, nose, throat, and sinus conditions, including tonsillitis, sinusitis, hearing evaluations, and vocal disorders.", "టాన్సిలిటిస్, సైనసిటిస్, వినికిడి లోపాలు మరియు గొంతు సమస్యలతో సహా చెవి, ముక్కు, గొంతు మరియు సైనస్ సమస్యలకు రోగనిర్ధారణ సంరక్షణ."],
    ["Expert renal consultations covering acute kidney injury, chronic kidney disease (CKD), electrolyte imbalances, and nephrology management.", "తీవ్రమైన కిడ్నీ గాయం, దీర్ఘకాలిక మూత్రపిండ వ్యాధి (CKD) మరియు ఎలక్ట్రోలైట్ అసమతుల్యతలకు నిపుణులైన నెఫ్రాలజీ వైద్య సంప్రదింపులు."],
    ["Comprehensive neurological consultations covering stroke prevention, migraine, headache syndromes, peripheral neuropathies, and epilepsy management.", "పక్షవాతం నివారణ, మైగ్రేన్, తలనొప్పి, పెరిఫెరల్ న్యూరోపతి మరియు మూర్ఛ వ్యాధి నిర్వహణతో కూడిన సమగ్ర న్యూరాలజీ సంప్రదింపులు."],
    ["Cardiovascular consultations, hypertension management, diagnostic ECG investigations, and preventive heart care.", "కార్డియోవాస్కులర్ సంప్రదింపులు, రక్తపోటు (బీపీ) నిర్వహణ, డయాగ్నస్టిక్ ఈసీజీ పరీక్షలు మరియు ముందస్తు గుండె ఆరోగ్య సంరక్షణ."],
    ["Comprehensive inpatient accommodation spanning suite rooms, single rooms, general wards, and sharing wards under attentive 24/7 care.", "24/7 వైద్య సంరక్షణలో సూట్ గదులు, సింగిల్ గదులు, జనరల్ వార్డులు మరియు షేరింగ్ వార్డులతో కూడిన సమగ్ర ఇన్‌పేషెంట్ వసతి."],
    ["Compassionate, specialized healthcare for elderly patients addressing multimorbidity, frailty, memory concerns, and geriatric wellness.", "వృద్ధాప్య సమస్యలు, బలహీనత, జ్ఞాపకశక్తి లోపాలు మరియు వృద్ధుల సంపూర్ణ ఆరోగ్య సంరక్షణ కోసం ప్రత్యేక వైద్య సేవలు."],
    ["Compassionate newborn, infant, and pediatric healthcare covering developmental milestones, pediatric illnesses, and childhood wellness.", "పిల్లల శారీరక ఎదుగుదల, బాల్య అనారోగ్యాలు మరియు సంపూర్ణ పిల్లల ఆరోగ్య సంరక్షణతో కూడిన పీడియాట్రిక్ వైద్య సేవలు."],
    ["Care for urinary tract infections, kidney stones, prostate health, and urinary incontinence.", "మూత్రనాళ ఇన్ఫెక్షన్లు (UTI), కిడ్నీలో రాళ్ళు, ప్రోస్టేట్ ఆరోగ్యం మరియు మూత్ర సమస్యలకు నైపుణ్యంతో కూడిన యూరాలజీ చికిత్స."],
    ["Comprehensive women’s health, antenatal care, obstetric management, and treatment of gynecological conditions.", "మహిళల సంపూర్ణ ఆరోగ్యం, గర్భిణీ స్త్రీల సంరక్షణ, ప్రసవ నిర్వహణ మరియు స్త్రీ జననేంద్రియ సమస్యలకు ఆధునిక చికిత్స."],
    ["Comprehensive eye consultations, visual acuity checks, cataract screenings, eye trauma, and ocular health.", "కంటి చూపు పరీక్షలు, కంటిశుక్లం (క్యాటరాక్ట్) పరీక్షలు, కంటి గాయాలు మరియు కంటి సంపూర్ణ ఆరోగ్య సంరక్షణ."],
    ["Complete diagnostic evaluations and evidence-based treatment for diabetes, thyroid disorders, and metabolic health.", "డయాబెటిస్ (మధుమేహం), థైరాయిడ్ సమస్యలు మరియు జీవక్రియ లోపాల కోసం సంపూర్ణ రోగనిర్ధారణ పరీక్షలు మరియు ఆధునిక చికిత్స."],
    ["Care for asthma, chronic obstructive pulmonary disease (COPD), respiratory infections, and lung conditions.", "ఉబ్బసం (ఆస్తమా), బ్రాంకైటిస్, COPD, శ్వాసకోశ ఇన్ఫెక్షన్లు మరియు ఊపిరితిత్తుల వ్యాధులకు సమగ్ర పల్మోనాలజీ చికిత్స."],
    ["Broad clinical evaluations for acute fevers, infections, metabolic conditions, and multi-system medical disorders.", "తీవ్రమైన జ్వరాలు, వైరల్ ఇన్ఫెక్షన్లు, జీవక్రియ రుగ్మతలు మరియు సాధారణ ఆరోగ్య సమస్యలకు సమగ్ర జనరల్ మెడిసిన్ చికిత్స."],
    ["Advanced open and minimally invasive laparoscopic surgical procedures for appendicitis, gallstones, hernias, and abdominal conditions.", "అపెండిసైటిస్, పిత్తాశయ రాళ్ళు, హెర్నియా మరియు కడుపు సంబంధిత సమస్యల కోసం ఆధునిక ఓపెన్ మరియు కీహోల్ లాపరోస్కోపిక్ శస్త్రచికిత్సలు."],
    ["Bone, joint, spine, and musculoskeletal care covering fractures, arthritis, joint replacements, and sports injuries.", "ఎముకల పగుళ్లు, కీళ్ల నొప్పులు (ఆర్థరైటిస్), జాయింట్ రీప్లేస్‌మెంట్ మరియు క్రీడా గాయాలకు అధునాతన ఆర్థోపెడిక్ చికిత్స."],
    ["ICU Coordination", "ఐసీయూ సమన్వయం"],
    ["Critical Care", "క్రిటికల్ కేర్"],
    ["CardioCare", "కార్డియో కేర్"],
    ["Appointments", "అపాయింట్‌మెంట్‌లు"],
    ["Services", "సేవలు"],
    ["Departments", "విభాగాలు"],
    ["Department", "విభాగం"],
    ["Contact", "మమ్మల్ని సంప్రదించండి"],
    ["Sitemap", "సైట్‌మ్యాప్"],
    ["Diet", "ఆహార నియమాలు"],
    ["Exercise", "వ్యాయామం"],
    ["Stress", "ఒత్తిడి నిర్వహణ"],
    ["Cholesterol", "కొలెస్ట్రాల్"],
    ["Hypertension", "రక్తపోటు (బీపీ)"],
    ["Cardiovascular", "గుండె & రక్తనాళాలు"],
    ["Electrophysiology", "ఎలక్ట్రోఫిజియాలజీ"],
    ["Rehab", "పునరావాసం (రీహ్యాబ్)"],
    ["Research", "పరిశోధన"],
    ["Wellness", "సంపూర్ణ ఆరోగ్యం"],
    ["Healthy Living", "ఆరోగ్యకరమైన జీవనం"],
    ["Heart Specialists", "గుండె నిపుణులు"],
    ["Medical Services", "వైద్య సేవలు"],
    ["Quick Links", "త్వరిత లింకులు"],
    ["Follow Us:", "మమ్మల్ని ఫాలో అవ్వండి:"],
    ["Email", "ఈమెయిల్"],
    ["Phone", "ఫోన్"],
    ["Address", "చిరునామా"],
    ["Consultation", "సంప్రదింపులు"],
    ["Emergency", "అత్యవసర విభాగం"],
    ["General", "సాధారణం"],
    ["Cardiac Investigation", "గుండె పరీక్షలు"],
    ["Expert articles on cardiology, preventive care, healthy living, and the latest in heart health research — written by the CardioCare team.", "కార్డియాలజీ, నివారణ సంరక్షణ, ఆరోగ్యకరమైన జీవనం మరియు గుండె ఆరోగ్య పరిశోధనలపై నిపుణుల కథనాలు."],
    ["Learn the subtle symptoms that could indicate cardiovascular issues and when to seek immediate medical attention. From chest discomfort to unusual fatigue, know the signs that matter.", "గుండె సమస్యలను సూచించే సూక్ష్మ లక్షణాలు మరియు తక్షణ వైద్య సహాయం ఎప్పుడు పొందాలో తెలుసుకోండి. ఛాతీలో అసౌకర్యం నుండి అలసట వరకు ముఖ్యమైన సంకేతాలను తెలుసుకోండి."],
    ["Evidence-based lifestyle changes that can significantly reduce blood pressure without relying solely on medication. Simple steps, big impact.", "మందులపై మాత్రమే ఆధారపడకుండా రక్తపోటును గణనీయంగా తగ్గించగల జీవనశైలి మార్పులు. చిన్న మార్పులు, పెద్ద ప్రయోజనాలు."],
    ["Breaking down the AHA guidelines into practical, achievable routines for all fitness levels. Spoiler: you don't need to run marathons.", "అన్ని ఫిట్‌నెస్ స్థాయిల కోసం సులభమైన వ్యాయామ నియమాలు. ఆరోగ్యకరమైన గుండె కోసం మారథాన్‌లు పరిగెత్తాల్సిన అవసరం లేదు."],
    ["Cardiologist's Guide", "కార్డియాలజిస్ట్ మార్గదర్శి"],
    ["Insights & News", "సమాచారం & వార్తలు"],
    // Additional comprehensive translations
    ["Contact GJS Hospital", "GJS హాస్పిటల్‌ను సంప్రదించండి"],
    ["Reach Our Team", "మా బృందాన్ని సంప్రదించండి"],
    ["Direct Contact Details", "ప్రత్యక్ష సంప్రదింపు వివరాలు"],
    ["Reach out directly to GJS Multi Specialty Hospital administration and front desk.", "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్ పరిపాలన మరియు ఫ్రంట్ డెస్క్‌ను నేరుగా సంప్రదించండి."],
    ["Medical Emergency or Ambulance Needed?", "వైద్య అత్యవసర పరిస్థితి లేదా అంబులెన్స్ అవసరమా?"],
    ["Our emergency desk, trauma bay, and ICU are staffed 24 hours a day, 7 days a week.", "మా అత్యవసర విభాగం, ట్రామా బే మరియు ఐసియు 24 గంటలు, వారంలో 7 రోజులు అందుబాటులో ఉంటాయి."],
    ["Call Now: 7981225781", "ఇప్పుడే కాల్ చేయండి: 7981225781"],
    ["Emergency: 7981225781", "అత్యవసర విభాగం: 7981225781"],
    ["Hospital Coordinates", "ఆసుపత్రి చిరునామా వివరాలు"],
    ["Hospital Location", "ఆసుపత్రి స్థానం"],
    ["Hospital Telephone (24/7)", "ఆసుపత్రి టెలిఫోన్ (24/7)"],
    ["Available round-the-clock for emergencies and general inquiries", "అత్యవసర పరిస్థితులు మరియు సాధారణ విచారణల కోసం 24 గంటలూ అందుబాటులో ఉంటుంది"],
    ["Email Inquiries", "ఈమెయిల్ విచారణలు"],
    ["Official email for patient correspondence and records", "రోగుల ఉత్తరప్రత్యుత్తరాలు మరియు రికార్డుల కోసం అధికారిక ఈమెయిల్"],
    ["Open in Google Maps", "గూగుల్ మ్యాప్స్‌లో తెరవండి"],
    ["Share Your Experience", "మీ అనుభవాన్ని పంచుకోండి"],
    ["Your opinion matters to us. Help us improve our healthcare services.", "మీ అభిప్రాయం మాకు ఎంతో ముఖ్యం. మా వైద్య సేవలను మెరుగుపరచడంలో సహాయపడండి."],
    ["We are here to assist with emergency care, doctor consultations, inpatient admissions, and diagnostic appointments. Reach us 24/7 by phone, email, or visit our hospital premises.", "అత్యవసర సంరక్షణ, వైద్యుల సంప్రదింపులు, ఇన్‌పేషెంట్ చేరికలు మరియు రోగనిర్ధారణ అపాయింట్‌మెంట్‌లలో సహాయం చేయడానికి మేము సిద్ధంగా ఉన్నాము. ఫోన్, ఈమెయిల్ ద్వారా లేదా మా ఆసుపత్రి ప్రాంగణాన్ని సందర్శించి 24/7 మమ్మల్ని సంప్రదించండి."],
    ["Submit Patient Enquiry", "రోగి విచారణను సమర్పించండి"],
    ["Preferred Consultation Date", "ప్రాధాన్య సంప్రదింపు తేదీ"],
    ["Service Type", "సేవ రకం"],
    ["Brief Description of Symptoms / Inquiry", "లక్షణాలు / విచారణ యొక్క సంక్షిప్త వివరణ"],
    ["Please describe briefly (e.g. fever for 2 days, general consultation, routine checkup)...", "దయచేసి సంక్షిప్తంగా వివరించండి (ఉదా. 2 రోజులుగా జ్వరం, సాధారణ సంప్రదింపులు, సాధారణ తనిఖీ)..."],
    ["Outpatient Consultation", "ఔట్ పేషెంట్ సంప్రదింపులు"],
    ["Inpatient Admission Enquiry", "ఇన్‌పేషెంట్ చేరిక విచారణ"],
    ["Diagnostic Lab / ECG / Ultrasound", "డయాగ్నస్టిక్ ల్యాబ్ / ఈసీజీ / అల్ట్రాసౌండ్"],
    ["Child / Adult Vaccination", "పిల్లలు / పెద్దల వ్యాక్సినేషన్"],
    ["Appointment & Admission Enquiry", "అపాయింట్‌మెంట్ & చేరిక విచారణ"],
    ["Appointment &amp; Admission Enquiry", "అపాయింట్‌మెంట్ & చేరిక విచారణ"],
    ["Submit your enquiry below. For immediate same-day appointments or emergencies, please call directly.", "దిగువన మీ విచారణను సమర్పించండి. తక్షణ అదే రోజు అపాయింట్‌మెంట్‌లు లేదా అత్యవసర పరిస్థితుల కోసం, దయచేసి నేరుగా కాల్ చేయండి."],
    ["Full Name", "పూర్తి పేరు"],
    ["Full Name *", "పూర్తి పేరు *"],
    ["Your Name", "మీ పేరు"],
    ["Phone Number", "ఫోన్ నంబర్"],
    ["Phone Number *", "ఫోన్ నంబర్ *"],
    ["Phone *", "ఫోన్ *"],
    ["Email Address", "ఈమెయిల్ చిరునామా"],
    ["Email Address (Optional)", "ఈమెయిల్ చిరునామా (ఐచ్ఛికం)"],
    ["Your Email", "మీ ఈమెయిల్"],
    ["Enter 10-digit mobile number", "10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి"],
    ["Enter your full name", "మీ పూర్తి పేరును నమోదు చేయండి"],
    ["Select preferred date", "ప్రాధాన్య తేదీని ఎంచుకోండి"],
    ["How can we assist you?", "మేము మీకు ఎలా సహాయపడగలము?"],
    ["Select an option below and our team will be happy to help you.", "దిగువన ఒక ఎంపికను ఎంచుకోండి, మా బృందం మీకు సహాయం చేయడానికి సిద్ధంగా ఉంది."],
    ["WhatsApp Quick Enquiry", "వాట్సాప్ త్వరిత విచారణ"],
    ["Open WhatsApp Quick Enquiry Assistant", "వాట్సాప్ త్వరిత విచారణ అసిస్టెంట్‌ను తెరవండి"],
    ["Close WhatsApp enquiry popup", "వాట్సాప్ విచారణ పాప్‌అప్‌ను మూసివేయండి"],
    ["Or write a custom message to hospital staff:", "లేదా ఆసుపత్రి సిబ్బందికి అనుకూల సందేశాన్ని రాయండి:"],
    ["Type your medical query or question here...", "మీ వైద్య సందేహం లేదా ప్రశ్నను ఇక్కడ టైప్ చేయండి..."],
    ["Send on WhatsApp", "వాట్సాప్‌లో పంపండి"],
    ["Starting WhatsApp chat with GJS Hospital...", "GJS ఆసుపత్రితో వాట్సాప్ చాట్ ప్రారంభమవుతోంది..."],
    ["Explore GJS Multi Specialty Hospital", "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌ను అన్వేషించండి"],
    ["About Our Hospital", "మా ఆసుపత్రి గురించి"],
    ["Overview", "అవలోకనం"],
    ["Clinical Overview", "క్లినికల్ అవలోకనం"],
    ["Our Vision", "మా దార్శనికత"],
    ["Our Mission", "మా లక్ష్యం"],
    ["OUR VISION", "మా దార్శనికత"],
    ["OUR MISSION", "మా లక్ష్యం"],
    ["To deliver compassionate, quality healthcare through medical excellence and advanced technology, putting every patient's well-being first.", "ప్రతి రోగి సంక్షేమానికి ప్రథమ ప్రాధాన్యతనిస్తూ, వైద్య నైపుణ్యం మరియు అధునాతన సాంకేతిక పరిజ్ఞానం ద్వారా దయతో కూడిన నాణ్యమైన ఆరోగ్య సంరక్షణను అందించడం."],
    ["To make GJS Hospital Andhra Pradesh's leading healthcare destination through advanced medical technology, excellence across specialties and outstanding emergency care.", "అధునాతన వైద్య సాంకేతికత, వివిధ వైద్య విభాగాలలో అత్యుత్తమ సేవలు మరియు అద్భుతమైన అత్యవసర సంరక్షణ ద్వారా జి.జె.ఎస్ ఆసుపత్రిని ఆంధ్రప్రదేశ్ యొక్క ప్రముఖ ఆరోగ్య సంరక్షణ గమ్యస్థానంగా తీర్చిదిద్దడం."],
    ["Core Values", "ముఖ్య విలువలు"],
    ["Patient Care Philosophy", "రోగి సంరక్షణ విధానం"],
    ["Clinical Excellence", "క్లినికల్ ఎక్సలెన్స్"],
    ["Compassionate Care", "దయతో కూడిన సంరక్షణ"],
    ["Affordable Healthcare", "అందుబాటు ధరల్లో నాణ్యమైన వైద్యం"],
    ["Community Trust", "సమాజ విశ్వాసం"],
    ["NABH Guidelines Compliant", "NABH మార్గదర్శకాలకు అనుగుణంగా"],
    ["Infection Control Standards", "ఇన్‌ఫెక్షన్ నియంత్రణ ప్రమాణాలు"],
    ["What to Do in a Cardiac Emergency", "గుండె అత్యవసర పరిస్థితిలో ఏమి చేయాలి"],
    ["What to Do in an Emergency", "అత్యవసర పరిస్థితిలో ఏమి చేయాలి"],
    ["What to know before an emergency happens.", "అత్యవసర పరిస్థితి తలెత్తే ముందు తెలుసుకోవలసిన విషయాలు."],
    ["When every second counts, our dedicated cardiac emergency team is ready to respond.", "ప్రతి క్షణం అమూల్యమైనప్పుడు, మా అత్యవసర వైద్య బృందం స్పందించడానికి సిద్ధంగా ఉంటుంది."],
    ["When every second counts, our dedicated cardiac emergency team is ready to respond. Immediate care for chest pain, heart attacks, arrhythmias, and all acute cardiac events – 24 hours a day, 7 days a week.", "ప్రతి క్షణం అమూల్యమైనప్పుడు, మా అత్యవసర బృందం సిద్ధంగా ఉంటుంది. ఛాతీ నొప్పి, గుండెపోటు మరియు అన్ని తీవ్రమైన గుండె సమస్యలకు తక్షణ చికిత్స – 24 గంటలు, వారంలో 7 రోజులు."],
    ["Immediate care for chest pain, heart attacks, arrhythmias, and all acute cardiac events – 24 hours a day, 7 days a week.", "ఛాతీ నొప్పి, గుండెపోటు మరియు అత్యవసర సమస్యలకు తక్షణ సంరక్షణ – 24 గంటలు, 7 రోజులు."],
    ["When should I call the emergency line vs. 911?", "నేను అత్యవసర విభాగానికి ఎప్పుడు కాల్ చేయాలి?"],
    ["When to Seek Emergency Cardiac Care", "అత్యవసర గుండె సంరక్షణను ఎప్పుడు కోరాలి"],
    ["When to Seek Emergency Help", "అత్యవసర సహాయాన్ని ఎప్పుడు పొందాలి"],
    ["Chest Discomfort (Angina)", "ఛాతీలో అసౌకర్యం (యాంజినా)"],
    ["Uncomfortable pressure, squeezing, fullness, or pain in the center of the chest that lasts more than a few minutes or goes away and comes back.", "ఛాతీ మధ్యలో కొన్ని నిమిషాలకు పైగా ఉండే లేదా వచ్చి పోయే ఒత్తిడి, బిగుతు, మంట లేదా నొప్పి."],
    ["Shortness of Breath", "శ్వాస ఆడకపోవడం"],
    ["Pain in Arm, Jaw, or Back", "చేయి, దవడ లేదా వీపులో నొప్పి"],
    ["Pain That Spreads to the Arm, Jaw, or Back", "చేయి, దవడ లేదా వీపుకు వ్యాపించే నొప్పి"],
    ["Sudden Dizziness / Confusion", "అకస్మాత్తుగా మైకం / అయోమయం"],
    ["Dizziness or Lightheadedness", "మైకం లేదా తల తిరగడం"],
    ["Rapid / Irregular Heartbeat", "వేగవంతమైన / అస్తవ్యస్తమైన గుండెచప్పుడు"],
    ["Irregular Heartbeat", "క్రమరహిత గుండె కొట్టుకోవడం"],
    ["Unusual Fatigue", "అసాధారణ అలసట"],
    ["Swelling in the Legs, Ankles, or Feet", "కాళ్ళు, చీలమండలు లేదా పాదాలలో వాపు"],
    ["Persistent Cough or Wheezing", "నిరంతర దగ్గు లేదా పిల్లికూతలు"],
    ["Nausea, Indigestion, or Loss of Appetite", "వికారం, అజీర్ణం లేదా ఆకలి లేకపోవడం"],
    ["Snoring or Sleep Apnea", "గురక లేదా స్లీప్ అప్నియా"],
    ["Stay Calm and Rest", "ప్రశాంతంగా ఉండి విశ్రాంతి తీసుకోండి"],
    ["Sit or lie down. Loosen tight clothing. Try to stay as still and relaxed as possible while waiting for help.", "కూర్చోండి లేదా పడుకోండి. వదులుగా ఉండే బట్టలు వేసుకోండి. సహాయం వచ్చే వరకు వీలైనంత ప్రశాంతంగా ఉండండి."],
    ["Take Nitroglycerin If Prescribed", "వైద్యులు సూచించినట్లయితే నైట్రోగ్లిజరిన్ తీసుకోండి"],
    ["If you have been prescribed nitroglycerin for angina, take it as directed. Do not take anyone else's medication.", "మీకు యాంజినా కోసం నైట్రోగ్లిజరిన్ సూచించబడితే, చెప్పినట్లు తీసుకోండి. ఇతరుల మందులు వాడవద్దు."],
    ["If Unresponsive, Start CPR", "స్పందించకపోతే, CPR ప్రారంభించండి"],
    ["If the person is not breathing and has no pulse, begin hands‑only CPR: push hard and fast in the center of the chest until help arrives.", "వ్యక్తి శ్వాస తీసుకోకపోతే, ఛాతీ మధ్యలో గట్టిగా మరియు వేగంగా చేతులతో నొక్కండి."],
    ["Rapid Response", "త్వరిత స్పందన"],
    ["Rapid Triage", "త్వరిత ప్రాధాన్యత తనిఖీ"],
    ["Rapid Ambulance Coordination", "త్వరిత అంబులెన్స్ సమన్వయం"],
    ["We work directly with EMS to ensure you're transported to the nearest cardiac‑ready facility without delay.", "ఆలస్యం లేకుండా ఆసుపత్రికి చేరేలా మా అత్యవసర సిబ్బంది సమన్వయం చేస్తారు."],
    ["Response within minutes", "కొద్ది నిమిషాల్లోనే స్పందన"],
    ["Our Emergency Services", "మా అత్యవసర సేవలు"],
    ["Follow‑up After ER Visit", "అత్యవసర విభాగ సందర్శన తర్వాత ఫాలో-అప్"],
    ["What happens after I arrive at the ER?", "నేను అత్యవసర విభాగానికి చేరుకున్న తర్వాత ఏమి జరుగుతుంది?"],
    ["What information should I have ready when I call?", "నేను కాల్ చేసినప్పుడు ఏ సమాచారం సిద్ధంగా ఉంచుకోవాలి?"],
    ["You'll be triaged immediately. An ECG will be performed within 10 minutes of arrival. Depending on the findings, you may go to the cardiac catheterization lab, receive clot‑busting medication, or be admitted for observation. Our team will keep you and your family informed.", "మీరు వచ్చిన వెంటనే వైద్య పరీక్ష చేస్తారు. 10 నిమిషాల్లో ECG నిర్వహిస్తారు. ఫలితాలను బట్టి తక్షణ చికిత్స అందించబడుతుంది."],
    ["Try to know: your location, the symptoms you're experiencing, your age, any known heart conditions, and a list of your current medications. Even partial information is better than none.", "మీ స్థానం, లక్షణాలు, వయస్సు, ప్రస్తుత మందుల జాబితాను తెలియజేయండి. ఇది వేగవంతమైన సంరక్షణకు సహాయపడుతుంది."],
    ["Non‑Urgent Inquiry", "అత్యవసరం కాని విచారణ"],
    ["Not an emergency? Use this form and we'll respond within one business day.", "అత్యవసరం కాదా? ఈ ఫారమ్‌ను ఉపయోగించండి, మేము త్వరగా స్పందిస్తాము."],
    ["Please keep the emergency line clear for true emergencies. For non‑urgent inquiries, use the contact form below or call our main clinic line during business hours at +1 (212) 555-0123.", "దయచేసి అత్యవసర లైన్‌ను అత్యవసరాల కోసం మాత్రమే ఉంచండి. ఇతర విచారణల కోసం క్రింది ఫారమ్‌ను ఉపయోగించండి."],
    ["10 Early Warning Signs of Heart Disease You Shouldn't Ignore", "మీరు విస్మరించకూడని గుండె జబ్బుల 10 ముందస్తు హెచ్చరిక సంకేతాలు"],
    ["Heart disease remains the leading cause of death worldwide. Yet many of its earliest signs are subtle or even silent. Recognizing these warning signals can literally save your life — or the life of someone you love.", "ప్రపంచవ్యాప్తంగా మరణాలకు గుండె జబ్బులు ప్రధాన కారణంగా ఉన్నాయి. ప్రారంభ సంకేతాలను గుర్తించడం ద్వారా ప్రాణాలను రక్షించుకోవచ్చు."],
    ["How to Lower Your Blood Pressure Naturally", "సహజంగా మీ రక్తపోటును ఎలా తగ్గించుకోవాలి"],
    ["The Mediterranean Diet & Heart Health", "మధ్యధరా ఆహారం & గుండె ఆరోగ్యం"],
    ["The Mediterranean Diet & Heart Health: What the Science Says", "మధ్యధరా ఆహారం & గుండె ఆరోగ్యం: సైన్స్ ఏమి చెబుతోంది"],
    ["Recent Health Articles", "ఇటీవలి ఆరోగ్య కథనాలు"],
    ["Patient Resources", "రోగుల వనరులు"],
    ["Heart Health Newsletter", "గుండె ఆరోగ్య సమాచార పత్రిక"],
    ["Join 12,000+ subscribers", "12,000+ చందాదారులతో చేరండి"],
    ["Subscribe", "సబ్‌స్క్రయిబ్ చేయండి"],
    ["Your privacy is protected. Unsubscribe anytime. No spam.", "మీ గోప్యత రక్షించబడుతుంది. ఎటువంటి స్పామ్ ఉండదు."],
    ["Send Message", "సందేశం పంపండి"],
    ["Message sent. We'll respond within one business day.", "సందేశం పంపబడింది. మేము త్వరలో ప్రతిస్పందిస్తాము."],
    ["Terms of Service", "సేవా నిబంధనలు"],
    ["Privacy Policy", "గోప్యతా విధానం"],
    ["All rights reserved.", "సర్వ హక్కులు ప్రత్యేకించబడినవి."],
    ["Monday", "సోమవారం"],
    ["Tuesday", "మంగళవారం"],
    ["Wednesday", "బుధవారం"],
    ["Thursday", "గురువారం"],
    ["Friday", "శుక్రవారం"],
    ["Saturday", "శనివారం"],
    ["Sunday", "ఆదివారం"],
    ["Working Hours", "పనివేళలు"],
    ["Mon–Sat: 8AM – 8PM", "సోమ–శని: ఉదయం 8 – రాత్రి 8"],
    ["Emergency: 24/7", "అత్యవసర విభాగం: 24/7"],
    ["Round the Clock", "రోజంతా 24 గంటలు"],
    ["Error 404", "ఎర్రర్ 404"],
    ["Page Not Found", "పేజీ కనుగొనబడలేదు"],
    ["The page you are looking for does not exist or has been moved.", "మీరు వెతుకుతున్న పేజీ అందుబాటులో లేదు లేదా తరలించబడింది."],
    ["Back to Home", "తిరిగి హోమ్‌కు వెళ్లండి"],
    ["Return to Homepage", "హోమ్‌పేజీకి తిరిగి వెళ్లండి"],
    // Topbar & Navigation
    ["24/7 Emergency:", "24/7 అత్యవసర విభాగం:"],
    ["24/7 Emergency: 7981225781", "24/7 అత్యవసర సేవలు: 7981225781"],
    ["MIG-223, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam - 530041", "MIG-223, మిథిలాపురి వుడా కాలనీ, మధురవాడ, విశాఖపట్నం - 530041"],
    ["Home", "హోమ్"],
    ["About", "మా గురించి"],
    ["About Us", "మా గురించి"],
    ["About Hospital", "ఆసుపత్రి గురించి"],
    ["Facilities", "సదుపాయాలు"],
    ["15 Facilities", "సదుపాయాలు"],
    ["Hospital Facilities", "ఆసుపత్రి సదుపాయాలు"],
    ["Hospital Facilities & Services", "ఆసుపత్రి సదుపాయాలు & సేవలు"],
    ["Specialities", "ప్రత్యేక విభాగాలు"],
    ["15 Specialities", "ప్రత్యేక విభాగాలు"],
    ["Medical Specialities", "ప్రత్యేక వైద్య విభాగాలు"],
    ["Gallery", "గ్యాలరీ"],
    ["Photo Gallery", "ఫొటో గ్యాలరీ"],
    ["Blog", "బ్లాగ్"],
    ["Health Blog", "ఆరోగ్య బ్లాగ్"],
    ["Contact Us", "మమ్మల్ని సంప్రదించండి"],
    ["Contact & Directions", "సంప్రదించండి & మార్గం"],
    ["Contact & Location", "సంప్రదించండి & లొకేషన్"],
    ["Call Hospital", "హాస్పిటల్‌కు కాల్ చేయండి"],
    ["Call Hospital: 7981225781", "హాస్పిటల్ కాల్: 7981225781"],
    ["Book Appointment / Enquiry", "అపాయింట్‌మెంట్ బుకింగ్ / విచారణ"],
    ["Book Appointment", "అపాయింట్‌మెంట్ బుకింగ్"],
    ["Enquiry", "విచారణ"],

    // Hero Section
    ["Comprehensive Multi Specialty Healthcare", "సమగ్ర మల్టీ స్పెషాలిటీ ఆరోగ్య సంరక్షణ"],
    ["NABH Verified Care", "NABH ప్రమాణాలతో కూడిన సంరక్షణ"],
    ["Trusted Healthcare,", "నమ్మకమైన వైద్య సేవలు,"],
    ["Close to Home.", "మీ చెంతనే."],
    ["Trusted Healthcare, Close to Home.", "నమ్మకమైన వైద్య సేవలు, మీ చెంతనే."],
    ["Explore Specialities", "ప్రత్యేక విభాగాలను చూడండి"],
    ["50 Beds", "50 పడకలు"],
    ["Inpatient Capacity", "ఇన్‌పేషెంట్ సదుపాయం"],
    ["24/7", "24/7"],
    ["Emergency & ICU", "ఎమర్జెన్సీ & ఐసీయూ"],
    ["15 Depts", "విభాగాలు"],
    ["Multi-Speciality", "మల్టీ స్పెషాలిటీ"],
    ["Clinical Departments", "క్లినికల్ విభాగాలు"],
    ["24-Hr", "24 గంటలు"],
    ["Ambulance Service", "అంబులెన్స్ సేవ"],
    ["Welcome to GJS Multi Specialty Hospital, located in Madhurawada, Visakhapatnam. Offering 50-bed inpatient care, round-the-clock emergency services, an advanced Intensive Care Unit (ICU), laparoscopic surgery theatre, in-house diagnostics, and comprehensive treatment across medical specialities.", "విశాఖపట్నం, మధురవాడలోని GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌కు స్వాగతం. 50 పడకల ఇన్‌పేషెంట్ సంరక్షణ, 24 గంటల అత్యవసర సేవలు, అత్యాధునిక ఇంటెన్సివ్ కేర్ యూనిట్ (ICU), లాపరోస్కోపిక్ శస్త్రచికిత్స థియేటర్, ఇన్-హౌస్ ల్యాబ్ పరీక్షలు మరియు ప్రత్యేక వైద్య విభాగాల్లో సమగ్ర చికిత్సను అందిస్తున్నాము."],
    ["Welcome to GJS Multi Specialty Hospital, located in Madhurawada, Visakhapatnam. Offering 50-bed inpatient care, round-the-clock emergency services, an advanced Intensive Care Unit (ICU), laparoscopic surgery theatre, in-house diagnostics, and comprehensive treatment across 15 medical specialities.", "విశాఖపట్నం, మధురవాడలోని GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌కు స్వాగతం. 50 పడకల ఇన్‌పేషెంట్ సంరక్షణ, 24 గంటల అత్యవసర సేవలు, అత్యాధునిక ఇంటెన్సివ్ కేర్ యూనిట్ (ICU), లాపరోస్కోపిక్ శస్త్రచికిత్స థియేటర్, ఇన్-హౌస్ ల్యాబ్ పరీక్షలు మరియు ప్రత్యేక వైద్య విభాగాల్లో సమగ్ర చికిత్సను అందిస్తున్నాము."],

    // Marquee
    ["Emergency & Trauma Care", "అత్యవసర & ట్రామా కేర్"],
    ["50-Bed Inpatient Capacity", "50 పడకల ఇన్‌పేషెంట్ సదుపాయం"],
    ["Advanced Intensive Care Unit (ICU)", "అడ్వాన్స్‌డ్ ఇంటెన్సివ్ కేర్ యూనిట్ (ICU)"],
    ["Modular Laparoscopic OT", "మాడ్యులర్ లాపరోస్కోపిక్ OT"],
    ["Comprehensive In-House Diagnostics & Digital X-Ray", "సమగ్ర ఇన్-హౌస్ డయాగ్నస్టిక్స్ & డిజిటల్ ఎక్స్-రే"],
    ["24/7 Pharmacy & In-House Medicine Store", "24/7 ఫార్మసీ & ఇన్-హౌస్ మందుల దుకాణం"],
    ["Dedicated Critical Care Nursing Staff", "అంకితభావం గల క్రిటికల్ కేర్ నర్సింగ్ సిబ్బంది"],
    ["Mithilapuri VUDA Colony, Madhurawada, Vizag", "మిథిలాపురి వుడా కాలనీ, మధురవాడ, వైజాగ్"],

    // Doctor Section
    ["Medical Leadership", "వైద్య నాయకత్వం"],
    ["Doctor Profile", "డాక్టర్ ప్రొఫైల్"],
    ["Dr. Profile", "డాక్టర్ ప్రొఫైల్"],
    ["Dr. Abhilash Jain Bhansali", "డాక్టర్ అభిలాష్ జైన్ భన్సాలీ"],
    ["Consultant Physician and Geriatrician", "కన్సల్టెంట్ ఫిజీషియన్ & జెరియాట్రిషియన్"],
    ["Consultant Physician", "కన్సల్టెంట్ ఫిజీషియన్"],
    ["Specialist in Diabetes & Hormone Disease", "డయాబెటిస్ & హార్మోన్ వ్యాధుల నిపుణులు"],
    ["Specialist in Diabetes &amp; Hormone Disease", "డయాబెటిస్ & హార్మోన్ వ్యాధుల నిపుణులు"],
    ["Consultant Physician and Geriatrician • Specialist in Diabetes & Hormone Disease", "కన్సల్టెంట్ ఫిజీషియన్ & జెరియాట్రిషియన్ • మధుమేహం & హార్మోన్ల వ్యాధుల నిపుణులు"],
    ["Consultant Physician and Geriatrician &bull; Specialist in Diabetes &amp; Hormone Disease", "కన్సల్టెంట్ ఫిజీషియన్ & జెరియాట్రిషియన్ • మధుమేహం & హార్మోన్ల వ్యాధుల నిపుణులు"],
    ["Dr. Abhilash Jain Bhansali provides medical leadership at GJS Multi Specialty Hospital, guiding the clinical team in delivering compassionate and ethical healthcare to patients across Visakhapatnam.", "డాక్టర్ అభిలాష్ జైన్ భన్సాలీ GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో వైద్య నాయకత్వం వహిస్తూ, విశాఖపట్నంలోని రోగులకు నాణ్యమైన, నైతిక మరియు దయతో కూడిన వైద్య సేవలను అందించడంలో వైద్య బృందానికి మార్గదర్శకత్వం వహిస్తున్నారు."],
    ["Dr. Abhilash Jain Bhansali provides medical leadership and patient care at GJS Multi Specialty Hospital. Leading the hospital's dedicated clinical and nursing team, Dr. Bhansali ensures that patient consultations and hospital treatments adhere to high clinical standards and compassionate healthcare values.", "డాక్టర్ అభిలాష్ జైన్ భన్సాలీ GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో వైద్య నాయకత్వం మరియు రోగి సంరక్షణను అందిస్తున్నారు. ఆసుపత్రి యొక్క అంకితభావంగల వైద్య మరియు నర్సింగ్ బృందాన్ని నడిపిస్తూ, డాక్టర్ భన్సాలీ రోగి సంప్రదింపులు మరియు చికిత్సలు ఉన్నత ప్రమాణాలతో అందేలా చూస్తున్నారు."],
    ["Consultation Location", "కన్సల్టేషన్ స్థలం"],
    ["GJS Multi Specialty Hospital, Madhurawada", "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్, మధురవాడ"],
    ["Enquire Consultation", "కన్సల్టేషన్ కోసం విచారించండి"],

    // Facilities Section & Page
    ["Hospital Infrastructure", "ఆసుపత్రి మౌలిక సదుపాయాలు"],
    ["Facilities at a Glance", "మా ఆసుపత్రి సదుపాయాలు"],
    ["Explore our hospital facilities in an interactive rotating showcase with automatic shifting.", "మా ఆసుపత్రిలోని ఆధునిక సదుపాయాలను ఇంటరాక్టివ్ విధానంలో వీక్షించండి."],
    ["Explore all 15 medical facilities at GJS Multi Specialty Hospital, from 50-bed inpatient wards and 24/7 ICU to advanced laparoscopic surgery and continuous diagnostic support.", "విశాఖపట్నం, మధురవాడలోని GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో 50 పడకల ఇన్‌పేషెంట్ వార్డులు, 24/7 ఐసీయూ నుండి ఆధునిక లాపరోస్కోపిక్ సర్జరీ మరియు నిరంతర ల్యాబ్ సేవలతో కూడిన వైద్య సదుపాయాలను వీక్షించండి."],
    ["Explore medical facilities at GJS Multi Specialty Hospital, from 50-bed inpatient wards and 24/7 ICU to advanced laparoscopic surgery and continuous diagnostic support.", "విశాఖపట్నం, మధురవాడలోని GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో 50 పడకల ఇన్‌పేషెంట్ వార్డులు, 24/7 ఐసీయూ నుండి ఆధునిక లాపరోస్కోపిక్ సర్జరీ మరియు నిరంతర ల్యాబ్ సేవలతో కూడిన వైద్య సదుపాయాలను వీక్షించండి."],
    ["Verified Clinical Infrastructure", "ధృవీకరించబడిన వైద్య మౌలిక సదుపాయాలు"],
    ["Life Support", "జీవిత రక్షణ వ్యవస్థ (లైఫ్ సపోర్ట్)"],
    ["View All 15 Facilities", "సదుపాయాలను చూడండి"],
    ["View All Facilities", "సదుపాయాలను చూడండి"],
    ["Explore All 15 Facilities", "సదుపాయాలను అన్వేషించండి"],
    ["Explore All Facilities", "సదుపాయాలను అన్వేషించండి"],
    ["Explore Facilities", "సదుపాయాలను అన్వేషించండి"],
    ["Browse 15 Specialities", "ప్రత్యేక విభాగాలను బ్రౌజ్ చేయండి"],
    ["Browse Specialities", "ప్రత్యేక విభాగాలను బ్రౌజ్ చేయండి"],
    ["All Facilities", "అన్ని సదుపాయాలు"],
    ["Emergency & Critical Care", "అత్యవసర & క్రిటికల్ కేర్"],
    ["Round-the-clock emergency medical attention and advanced monitoring for critical health situations.", "తీవ్రమైన ఆరోగ్య సమస్యలకు 24 గంటలూ అందుబాటులో ఉండే అత్యవసర వైద్య సంరక్షణ మరియు ఆధునిక పర్యవేక్షణ."],
    ["Inpatient & Rooms", "ఇన్‌పేషెంట్ & గదులు"],
    ["Inpatient Care", "ఇన్‌పేషెంట్ సంరక్షణ"],
    ["Comfortable recovery accommodation across general wards, sharing wards, single rooms, and executive suite rooms.", "జనరల్ వార్డులు, షేరింగ్ వార్డులు, సింగిల్ రూమ్‌లు మరియు ఎగ్జిక్యూటివ్ సూట్ రూమ్‌లతో కూడిన సౌకర్యవంతమైన రికవరీ వసతులు."],
    ["Surgical & Nursing", "శస్త్రచికిత్స & నర్సింగ్"],
    ["Advanced modular operation theatre with laparoscopy and dedicated round-the-clock clinical nursing.", "లాపరోస్కోపీతో కూడిన అత్యాధునిక మాడ్యులర్ ఆపరేషన్ థియేటర్ మరియు 24 గంటల అంకితభావం గల నర్సింగ్ సంరక్షణ."],
    ["Diagnostics, Pharmacy & Vaccines", "డయాగ్నస్టిక్స్, ఫార్మసీ & టీకాలు"],
    ["Diagnostics & Support", "డయాగ్నస్టిక్స్ & సపోర్ట్"],
    ["Diagnostics", "డయాగ్నస్టిక్స్"],
    ["Clinical laboratory, diagnostic ECG, ultrasound sonography, 24-hour pharmacy, and immunization care.", "క్లినికల్ ల్యాబ్, డయాగ్నస్టిక్ ఈసీజీ, అల్ట్రాసౌండ్ స్కానింగ్, 24 గంటల ఫార్మసీ మరియు టీకా సంరక్షణ సదుపాయాలు."],

    // 15 Facilities Titles & Descriptions
    ["50-Bed Inpatient Services", "50 పడకల ఇన్‌పేషెంట్ సేవలు"],
    ["50-bed inpatient services", "50 పడకల ఇన్‌పేషెంట్ సేవలు"],
    ["Comprehensive inpatient care across suite, single, sharing, and general wards.", "సూట్ రూమ్‌లు, సింగిల్ రూమ్‌లు, షేరింగ్ మరియు జనరల్ వార్డులతో కూడిన సమగ్ర ఇన్‌పేషెంట్ సేవలు."],
    ["24/7 Emergency Services", "24/7 అత్యవసర సేవలు"],
    ["24/7 emergency services", "24/7 అత్యవసర సేవలు"],
    ["Immediate triage, stabilization, and medical management for acute medical emergencies, trauma, and urgent clinical conditions, operational 24 hours a day.", "తీవ్రమైన ప్రమాదాలు, ట్రామా మరియు అత్యవసర వైద్య పరిస్థితులలో తక్షణ చికిత్స అందించే 24 గంటల నిరంతర సేవ."],
    ["Intensive Care Unit (ICU)", "ఇంటెన్సివ్ కేర్ యూనిట్ (ICU)"],
    ["A fully monitored Intensive Care Unit featuring multi-parameter monitors, life-support respiratory systems, and 1:1 dedicated nursing protocols for critically ill patients.", "మల్టీ-పారామీటర్ మానిటర్లు, రెస్పిరేటరీ లైఫ్ సపోర్ట్ సిస్టమ్స్ మరియు 1:1 ప్రత్యేక నర్సింగ్‌తో కూడిన పూర్తి పర్యవేక్షణ గల ఐసీయూ."],
    ["Executive Suite Rooms", "ఎగ్జిక్యూటివ్ సూట్ రూమ్‌లు"],
    ["Suite Rooms", "సూట్ రూమ్‌లు"],
    ["Suite rooms", "సూట్ రూమ్‌లు"],
    ["Premium private patient accommodation with dedicated attendant amenities, attached bathroom, air conditioning, and enhanced privacy.", "రోగి మరియు సహాయకుడి కోసం ప్రత్యేక వసతులు, అటాచ్డ్ బాత్రూమ్, ఏసీ మరియు పూర్తి గోప్యతతో కూడిన ప్రీమియం ప్రైవేట్ గదులు."],
    ["Single Private Rooms", "సింగిల్ ప్రైవేట్ రూమ్‌లు"],
    ["Single Rooms", "సింగిల్ రూమ్‌లు"],
    ["Single rooms", "సింగిల్ రూమ్‌లు"],
    ["Private, comfortable recovery rooms designed for infection control, quiet rest, individual nursing attention, and dedicated visitor space.", "శాంతియుత రికవరీ, ఇన్‌ఫెక్షన్ నియంత్రణ మరియు ప్రత్యేక నర్సింగ్ పర్యవేక్షణతో కూడిన వ్యక్తిగత ప్రైవేట్ గదులు."],
    ["General Wards", "జనరల్ వార్డులు"],
    ["General wards", "జనరల్ వార్డులు"],
    ["Well-ventilated, hygienic shared wards maintained to strict infection-control standards, offering cost-effective inpatient care.", "సరసమైన ఖర్చులో పరిశుభ్రమైన వాతావరణం మరియు కఠినమైన ఇన్‌ఫెక్షన్ నియంత్రణ ప్రమాణాలతో కూడిన సాధారణ వార్డులు."],
    ["Sharing Wards", "షేరింగ్ వార్డులు"],
    ["Sharing wards", "షేరింగ్ వార్డులు"],
    ["Twin-sharing semi-private accommodation designed for balanced affordability and personal comfort during recovery.", "సరసమైన బడ్జెట్ మరియు వ్యక్తిగత సౌకర్యాలతో కూడిన ట్విన్-షేరింగ్ సెమీ-ప్రైవేట్ గదులు."],
    ["24/7 In-House Pharmacy", "24/7 ఇన్-హౌస్ ఫార్మసీ"],
    ["24/7 Pharmacy", "24/7 ఫార్మసీ (మందుల దుకాణం)"],
    ["Fully stocked round-the-clock hospital pharmacy providing immediate access to critical medications, emergency drugs, and prescribed surgical consumables.", "అన్ని రకాల అత్యవసర మందులు మరియు సర్జికల్ సామాగ్రిని తక్షణమే అందించే 24 గంటల ఇన్-హౌస్ ఫార్మసీ."],
    ["Clinical Laboratory Services", "క్లినికల్ ల్యాబ్ సేవలు"],
    ["Laboratory Services", "ల్యాబ్ & డయాగ్నస్టిక్ సేవలు"],
    ["In-house clinical pathology, biochemistry, haematology, and microbiological diagnostic tests supporting prompt medical decisions.", "త్వరిత రోగ నిర్ధారణ కోసం పాథాలజీ, బయోకెమిస్ట్రీ, హెమటాలజీ మరియు మైక్రోబయాలజీ పరీక్షలను అందించే ఇన్-హౌస్ ల్యాబ్."],
    ["Diagnostic ECG", "డయాగ్నస్టిక్ ఈసీజీ (ECG)"],
    ["ECG Diagnostics", "ఈసీజీ (ECG) పరీక్షలు"],
    ["ECG", "ఈసీజీ (ECG)"],
    ["12-lead digital electrocardiography for rapid cardiac evaluation, rhythm disorder assessment, and pre-operative cardiac clearance.", "గుండె ఆరోగ్యాన్ని త్వరగా అంచనా వేయడానికి మరియు రిథమ్ లోపాలను గుర్తించడానికి 12-లీడ్ డిజిటల్ ఈసీజీ సదుపాయం."],
    ["Ultrasound Sonography", "అల్ట్రాసౌండ్ సోనోగ్రఫీ"],
    ["Ultrasound", "అల్ట్రాసౌండ్ స్కానింగ్"],
    ["High-resolution diagnostic ultrasound imaging for abdominal, pelvic, vascular, and soft-tissue clinical evaluations.", "పొత్తికడుపు, కటి మరియు రక్తనాళాల పరీక్షల కోసం హై-రిజల్యూషన్ డయాగ్నస్టిక్ అల్ట్రాసౌండ్ స్కానింగ్."],
    ["Operation Theatre & Laparoscopy", "ఆపరేషన్ థియేటర్ & లాపరోస్కోపీ"],
    ["Advanced Operation Theatre with Laparoscopy", "లాపరోస్కోపీతో కూడిన అత్యాధునిక ఆపరేషన్ థియేటర్"],
    ["Advanced operation theatre with laparoscopy", "లాపరోస్కోపీతో కూడిన అత్యాధునిక ఆపరేషన్ థియేటర్"],
    ["A modern sterile surgical suite equipped with advanced laparoscopic endoscopy equipment and sterile airflow systems for minimally invasive operations.", "కనిష్ట గాట్లతో శస్త్రచికిత్సలు చేయడానికి అత్యాధునిక లాపరోస్కోపిక్ ఎండోస్కోపీ పరికరాలు గల స్టెరైల్ ఆపరేషన్ థియేటర్."],
    ["Experienced Nursing Staff", "అనుభవజ్ఞులైన నర్సింగ్ సిబ్బంది"],
    ["Round-the-clock experienced nursing staff", "24 గంటలూ అందుబాటులో ఉండే అనుభవజ్ఞులైన నర్సింగ్ సిబ్బంది"],
    ["Qualified, compassionate nursing teams on duty 24/7 across ICU, emergency, inpatient rooms, and post-operative recovery areas.", "ఐసీయూ, ఎమర్జెన్సీ మరియు వార్డులలో రోగులకు దయతో కూడిన నిరంతర సంరక్షణ అందించే 24 గంటల అర్హతగల నర్సింగ్ బృందం."],
    ["24-Hour Ambulance", "24 గంటల అంబులెన్స్"],
    ["24-Hour Ambulance Services", "24 గంటల అంబులెన్స్ సేవలు"],
    ["24-hour ambulance services", "24 గంటల అంబులెన్స్ సేవలు"],
    ["Emergency patient transport ambulance equipped with basic life support systems and emergency medical kits, serving the Visakhapatnam region.", "విశాఖపట్నం పరిసర ప్రాంతాలలో అత్యవసర రోగి రవాణా కోసం ప్రాథమిక లైఫ్ సపోర్ట్ పరికరాలు కలిగిన అంబులెన్స్ సేవ."],
    ["Child & Adult Vaccination", "పిల్లలు & పెద్దల టీకాలు"],
    ["Child and Adult Vaccination", "పిల్లలు మరియు పెద్దల టీకాలు"],
    ["Complete immunization programmes for infants, growing children, travelers, and adults, including seasonal flu and tetanus prophylaxis.", "శిశువులు, పిల్లలు మరియు పెద్దలకు అవసరమైన అన్ని రకాల వ్యాక్సిన్లు మరియు సీజనల్ ఇమ్యునైజేషన్ సదుపాయం."],

    // Specialities Section & Page
    ["Clinical Excellence", "క్లినికల్ నైపుణ్యం"],
    ["Our Medical Specialities", "మా ప్రత్యేక వైద్య విభాగాలు"],
    ["Comprehensive medical care delivered by dedicated doctors across 15 clinical departments.", "ప్రత్యేక వైద్య విభాగాల్లో అనుభవజ్ఞులైన వైద్యుల ద్వారా అందించబడే సమగ్ర ఆరోగ్య సంరక్షణ."],
    ["Comprehensive medical care delivered by dedicated doctors across clinical departments.", "ప్రత్యేక వైద్య విభాగాల్లో అనుభవజ్ఞులైన వైద్యుల ద్వారా అందించబడే సమగ్ర ఆరోగ్య సంరక్షణ."],
    ["Explore our multidisciplinary departments at GJS Multi Specialty Hospital. We offer patient-focused outpatient consultations, diagnostic evaluations, and inpatient therapies.", "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌లోని వివిధ విభాగాలను అన్వేషించండి. మేము రోగి ప్రాధాన్యతతో కూడిన ఓపీడీ కన్సల్టేషన్లు, రోగ నిర్ధారణ పరీక్షలు మరియు ఇన్‌పేషెంట్ చికిత్సలను అందిస్తున్నాము."],
    ["Search speciality (e.g. Surgery, Pediatrics, Cardiology)...", "విభాగాన్ని శోధించండి (ఉదా. సర్జరీ, పీడియాట్రిక్స్, కార్డియాలజీ)..."],
    ["No matching medical specialities found.", "ఎలాంటి వైద్య విభాగాలు కనుగొనబడలేదు."],
    ["Please try searching with another keyword or call our desk directly at 7981225781.", "దయచేసి వేరే పదంతో శోధించండి లేదా మా ఆసుపత్రి డెస్క్ 7981225781 నంబర్‌కు కాల్ చేయండి."],
    ["View All 15 Specialities", "విభాగాలను చూడండి"],
    ["View All Specialities", "విభాగాలను చూడండి"],
    ["All Specialities", "అన్ని విభాగాలు"],
    ["Critical & Medicine", "క్రిటికల్ & మెడిసిన్"],
    ["Surgical", "సర్జికల్ (శస్త్రచికిత్స)"],
    ["Maternal & Child", "మహిళలు & పిల్లల సంరక్షణ"],
    ["Specialized", "ప్రత్యేక విభాగాలు"],
    ["Adult Health", "పెద్దల ఆరోగ్యం"],
    ["Surgical Care", "శస్త్రచికిత్స సంరక్షణ"],
    ["Women's Health", "మహిళల ఆరోగ్యం"],
    ["Child Health", "పిల్లల ఆరోగ్యం"],
    ["Bone & Joint", "ఎముకలు & కీళ్లు"],
    ["Respiratory", "శ్వాసకోశ ఆరోగ్యం"],
    ["ENT Care", "చెవి, ముక్కు, గొంతు సంరక్షణ"],
    ["Eye Care", "కంటి సంరక్షణ"],
    ["Kidney Health", "కిడ్నీ ఆరోగ్యం"],
    ["Heart Health", "గుండె ఆరోగ్యం"],
    ["Brain & Spine", "మెదడు & నరాల సంరక్షణ"],
    ["Urinary Care", "మూత్ర సంబంధిత సంరక్షణ"],
    ["Digestive Care", "జీర్ణకోశ సంరక్షణ"],
    ["Senior Health", "వృద్ధుల ఆరోగ్యం"],
    ["Hormone Care", "హార్మోన్ సంరక్షణ"],
    ["Contact Hospital", "ఆసుపత్రిని సంప్రదించండి"],

    // 15 Specialities Titles & Descriptions
    ["General Medicine", "జనరల్ మెడిసిన్"],
    ["Encompasses comprehensive diagnosis, non-surgical management, and prevention of acute and chronic adult illnesses, including fevers, seasonal infections, metabolic disorders, and chronic condition monitoring.", "తీవ్రమైన మరియు దీర్ఘకాలిక జ్వరాలు, సీజనల్ ఇన్ఫెక్షన్లు, మెటబాలిక్ లోపాలు మరియు సాధారణ అనారోగ్యాల నివారణ & శస్త్రచికిత్స రహిత చికిత్స."],
    ["General and Laparoscopic Surgery", "జనరల్ & లాపరోస్కోపిక్ సర్జరీ"],
    ["General & Laparoscopic Surgery", "జనరల్ & లాపరోస్కోపిక్ సర్జరీ"],
    ["Laparoscopic Surgery", "లాపరోస్కోపిక్ సర్జరీ"],
    ["Focuses on routine and minimally invasive laparoscopic (keyhole) procedures. Supported by an advanced sterile operation theatre for reduced postoperative discomfort and quicker patient recovery.", "కనిష్ట గాట్లతో చేసే లాపరోస్కోపిక్ (కీహోల్) మరియు సాధారణ శస్త్రచికిత్సలు. శస్త్రచికిత్స అనంతరం త్వరగా కోలుకునేలా ఆధునిక ఆపరేషన్ థియేటర్ సదుపాయం."],
    ["Gynaecology and Obstetrics", "స్త్రీల వైద్యం & ప్రసూతి విభాగం (గైనకాలజీ)"],
    ["Gynaecology & Obstetrics", "స్త్రీల వైద్యం & ప్రసూతి విభాగం"],
    ["Provides dedicated women's healthcare across all life stages, including antenatal care, safe institutional deliveries, fertility counseling, and management of gynecological conditions.", "గర్భధారణ పూర్వ సంరక్షణ, సురక్షిత ప్రసవాలు మరియు స్త్రీల గైనకాలజీ సమస్యల నిపుణుల సంరక్షణ."],
    ["Pediatrics", "పిల్లల వైద్య విభాగం (పీడియాట్రిక్స్)"],
    ["Paediatrics", "పీడియాట్రిక్స్ (పిల్లల వైద్యం)"],
    ["Pediatrics & Child Care", "పిల్లల వైద్యం & సంరక్షణ"],
    ["Comprehensive medical care for infants, children, and adolescents, including neonatal assessments, developmental milestone tracking, and routine pediatric immunizations.", "నవజాత శిశువుల పరీక్షలు, పెరుగుదల పర్యవేక్షణ మరియు పిల్లల సాధారణ అనారోగ్యాల సమగ్ర వైద్య చికిత్స."],
    ["Orthopaedics", "ఎముకలు & కీళ్ల విభాగం (ఆర్థోపెడిక్స్)"],
    ["Orthopaedics & Joint Care", "ఎముకలు & కీళ్ల సంరక్షణ"],
    ["Addresses musculoskeletal trauma, fractures, arthritis, joint pain, spine health, and post-injury rehabilitation with both conservative and surgical options.", "ఎముకల విరుపులు, కీళ్ల నొప్పులు, ఆర్థరైటిస్, వెన్నుపూస సమస్యలు మరియు శారీరక పునరావాస చికిత్సలు."],
    ["Pulmonology", "శ్వాసకోశ & ఊపిరితిత్తుల విభాగం (పల్మనాలజీ)"],
    ["Pulmonology & Chest Medicine", "శ్వాసకోశ & ఛాతీ వైద్యం"],
    ["Specialized clinical care for respiratory illnesses, including asthma, chronic bronchitis, COPD, pneumonia, allergic airway disorders, and sleep-related breathing difficulties.", "ఆస్తమా, బ్రోన్కైటిస్, న్యుమోనియా, శ్వాసకోశ అలెర్జీలు మరియు ఊపిరితిత్తుల ఇన్ఫెక్షన్ల సమగ్ర నివారణ."],
    ["ENT (Ear, Nose & Throat)", "చెవి, ముక్కు, గొంతు విభాగం (ENT)"],
    ["ENT", "ఈఎన్‌టీ (చెవి, ముక్కు, గొంతు)"],
    ["Diagnostic evaluation and treatment for hearing loss, sinus conditions, nasal polyps, tonsillitis, chronic ear infections, and upper respiratory allergies.", "వినికిడి లోపాలు, సైనస్, టాన్సిల్స్, చెవి ఇన్ఫెక్షన్లు మరియు గొంతు సమస్యల ఆధునిక చికిత్స."],
    ["Ophthalmology", "కంటి వైద్య విభాగం (ఆప్తాల్మాలజీ)"],
    ["Ophthalmology & Eye Care", "కంటి వైద్యం & సంరక్షణ"],
    ["Evaluation and management of common eye conditions, refractive errors, ocular surface infections, diabetic eye screenings, and vision health guidance.", "కంటి పరీక్షలు, చూపు లోపాలు, కంటి ఇన్ఫెక్షన్లు మరియు డయాబెటిక్ కంటి సమస్యల నిపుణుల మార్గదర్శకత్వం."],
    ["Nephrology", "కిడ్నీ సంబంధిత విభాగం (నెఫ్రాలజీ)"],
    ["Nephrology & Renal Care", "కిడ్నీ & రీనల్ కేర్"],
    ["Medical management of kidney diseases, acute renal conditions, hypertension-mediated renal complications, and clinical support for dialysis access.", "మూత్రపిండాల వ్యాధులు, బీపీ వల్ల వచ్చే కిడ్నీ సమస్యలు మరియు డయాలసిస్ సలహాలు."],
    ["Cardiology", "గుండె సంబంధిత విభాగం (కార్డియాలజీ)"],
    ["Cardiology & Heart Health", "గుండె వైద్యం & ఆరోగ్యం"],
    ["Cardiac consultations focusing on hypertension management, ischemic heart disease screening, ECG interpretation, arrhythmia care, and preventive cardiac wellness.", "రక్తపోటు (బీపీ) నియంత్రణ, గుండె జబ్బుల స్క్రీనింగ్, ఈసీజీ పరీక్షలు మరియు నివారణ గుండె సంరక్షణ."],
    ["Neurology", "నరాల సంబంధిత విభాగం (న్యూరాలజీ)"],
    ["Neurology & Nerve Health", "నరాల వైద్యం & ఆరోగ్యం"],
    ["Medical management of headaches, migraine disorders, seizure conditions, peripheral neuropathy, movement disorders, and post-stroke rehabilitation support.", "మైగ్రేన్ తలనొప్పి, ఫిట్స్, పక్షవాతం మరియు నరాల బలహీనతలకు ఆధునిక వైద్య చికిత్స."],
    ["Urology", "మూత్ర సంబంధిత విభాగం (యూరాలజీ)"],
    ["Urology & Kidney Stones", "యూరాలజీ & కిడ్నీ రాళ్లు"],
    ["Diagnosis and management of urinary tract infections, kidney stones, bladder conditions, and male reproductive health concerns.", "మూత్రనాళ ఇన్ఫెక్షన్లు, కిడ్నీలో రాళ్లు, మూత్రాశయ సమస్యలు మరియు పురుషుల ఆరోగ్య చికిత్సలు."],
    ["Gastroenterology", "గ్యాస్ట్రోఎంటరాలజీ (జీర్ణకోశ విభాగం)"],
    ["Gastroenterology & Liver", "గ్యాస్ట్రోఎంటరాలజీ & కాలేయం"],
    ["Care for digestive tract disorders, peptic ulcers, acid reflux, irritable bowel conditions, liver health, and diagnostic endoscopic evaluations.", "గ్యాస్, ఎసిడిటీ, అల్సర్లు, జీర్ణకోశ సమస్యలు, కాలేయ రుగ్మతలు మరియు ఎండోస్కోపీ సలహాలు."],
    ["Geriatrics", "వృద్ధుల సంరక్షణ విభాగం (జెరియాట్రిక్స్)"],
    ["Geriatrics & Elderly Care", "వృద్ధుల వైద్యం & విశేష సంరక్షణ"],
    ["Tailored comprehensive care addressing multi-morbidity, polypharmacy review, cognitive wellness, and mobility preservation in older adults.", "వృద్ధాప్య సమస్యలు, పలు వ్యాధుల సమతుల్య చికిత్స, మందుల సమీక్ష మరియు వృద్ధుల సంపూర్ణ ఆరోగ్య సంరక్షణ."],
    ["Endocrinology and Diabetes", "మధుమేహం & హార్మోన్ల విభాగం (ఎండోక్రైనాలజీ)"],
    ["Endocrinology & Diabetes", "మధుమేహం & హార్మోన్ల విభాగం"],
    ["Patient Help & FAQs", "రోగుల సహాయం & తరచుగా అడిగే ప్రశ్నలు"],
    ["General Medicine, Laparoscopic Surgery, Gynaecology & Obstetrics, Paediatrics, Nephrology, Cardiology, Neurology, Urology, ENT, Pulmonology, Orthopaedics, Ophthalmology, Gastroenterology, Geriatrics, and Endocrinology & Diabetes.", "జనరల్ మెడిసిన్, లాపరోస్కోపిక్ సర్జరీ, గైనకాలజీ & ప్రసూతి, పీడియాట్రిక్స్, నెఫ్రాలజీ, కార్డియాలజీ, న్యూరాలజీ, యూరాలజీ, ఈఎన్‌టీ, పల్మనాలజీ, ఆర్థోపెడిక్స్, ఆప్తాల్మాలజీ, గ్యాస్ట్రోఎంటరాలజీ, జెరియాట్రిక్స్, మరియు ఎండోక్రైనాలజీ & డయాబెటిస్."],
    ["Specialized clinical management of Type 1 and Type 2 diabetes, thyroid disorders, metabolic imbalances, and hormonal conditions.", "టైప్ 1 & టైప్ 2 మధుమేహం (షుగర్), థైరాయిడ్ సమస్యలు మరియు హార్మోన్ల అసమతుల్యతలకు నిపుణుల చికిత్స."],

    // Emergency Banner
    ["Need Urgent Medical Attention?", "అత్యవసర వైద్య సహాయం కావాలా?"],
    ["Our emergency room, critical care specialists, and 24/7 ambulance service are prepared to assist you round the clock.", "మా ఎమర్జెన్సీ విభాగం, క్రిటికల్ కేర్ నిపుణులు మరియు 24 గంటల అంబులెన్స్ సేవ రోగులకు తక్షణ సహాయం అందించడానికి నిరంతరం సిద్ధంగా ఉన్నాయి."],
    ["Call Emergency: 7981225781", "అత్యవసర కాల్: 7981225781"],
    ["Get Directions", "హాస్పిటల్ మార్గం (మ్యాప్)"],

    // Appointment / Enquiry Form
    ["Patient Consultation", "రోగుల సంప్రదింపులు"],
    ["Book an Appointment or Send an Enquiry", "అపాయింట్‌మెంట్ బుక్ చేసుకోండి లేదా విచారణ పంపండి"],
    ["Schedule a consultation with Dr. Abhilash Jain Bhansali or enquire about our specialities and hospital facilities.", "డాక్టర్ అభిలాష్ జైన్ భన్సాలీతో కన్సల్టేషన్ లేదా మా ఆసుపత్రి సేవల గురించి విచారించడానికి క్రింది వివరాలను పూరించండి."],
    ["Patient Name", "రోగి పేరు"],
    ["Full Name", "పూర్తి పేరు"],
    ["Phone Number", "ఫోన్ నంబర్"],
    ["Preferred Department", "కావాల్సిన వైద్య విభాగం"],
    ["Select Department", "విభాగాన్ని ఎంచుకోండి"],
    ["Appointment Date", "అపాయింట్‌మెంట్ తేదీ"],
    ["Message / Health Query", "సందేశం / ఆరోగ్య సమస్య వివరాలు"],
    ["Message / Query", "సందేశం / విచారణ"],
    ["Submit Appointment Enquiry", "అపాయింట్‌మెంట్ విచారణను సమర్పించండి"],
    ["Submit Enquiry", "విచారణను సమర్పించండి"],
    ["Please enter your full name", "దయచేసి మీ పూర్తి పేరు నమోదు చేయండి"],
    ["10-digit mobile number", "10 అంకెల మొబైల్ నంబర్"],
    ["Any specific symptoms or questions...", "మీ లక్షణాలు లేదా సందేహాలు ఇక్కడ వ్రాయండి..."],

    // Why Choose Section
    ["Why Choose GJS Hospital?", "GJS హాస్పిటల్‌ను ఎందుకు ఎంచుకోవాలి?"],
    ["Ethical, Patient-First Care", "నైతిక, రోగి ప్రాధాన్యత సంరక్షణ"],
    ["Transparent clinical communications with compassionate treatment plans tailored to each individual.", "ప్రతి రోగికి పారదర్శకమైన సమాచారంతో కూడిన దయార్ద్రపూర్వక వైద్య సంరక్షణ."],
    ["50-Bed Inpatient Care", "50 పడకల ఇన్‌పేషెంట్ సంరక్షణ"],
    ["Spacious, well-maintained inpatient infrastructure with suite, single, sharing, and general ward options.", "సూట్, సింగిల్, షేరింగ్ మరియు జనరల్ వార్డులతో కూడిన విశాలమైన, పరిశుభ్రమైన వసతులు."],
    ["Central Madhurawada Location", "మధురవాడ నడిబొడ్డున అనుకూలమైన ప్రదేశం"],
    ["Situated conveniently in Mithilapuri VUDA Colony for rapid access by families across Greater Visakhapatnam.", "మహా విశాఖపట్నం పరిధిలోని కుటుంబాలందరికీ అందుబాటులో ఉండేలా మిథిలాపురి వుడా కాలనీలో ఉంది."],
    ["Modern OT & ICU", "ఆధునిక ఆపరేషన్ థియేటర్ & ఐసీయూ"],
    ["Fully equipped modular laparoscopic theatre and monitored intensive care unit for critical interventions.", "అత్యవసర చికిత్సల కోసం పూర్తి స్థాయి సౌకర్యాలు గల మాడ్యులర్ లాపరోస్కోపిక్ OT మరియు ఐసీయూ."],

    // FAQ Section
    ["Frequently Asked Questions", "తరచుగా అడిగే ప్రశ్నలు"],
    ["Answers to common patient inquiries regarding admissions, consultations, and emergency services.", "అడ్మిషన్లు, సంప్రదింపులు మరియు అత్యవసర సేవల గురించి సాధారణ సందేహాలకు సమాధానాలు."],
    ["What are the hospital consultation hours?", "ఆసుపత్రిలో సంప్రదింపుల (కన్సల్టేషన్) సమయాలు ఏమిటి?"],
    ["OPD consultations generally run from 9:00 AM to 8:00 PM Monday through Saturday. Emergency services, inpatient care, ICU, and pharmacy operate 24 hours a day, 7 days a week.", "ఓపీడీ కన్సల్టేషన్లు సోమవారం నుండి శనివారం వరకు ఉదయం 9:00 నుండి రాత్రి 8:00 వరకు ఉంటాయి. అత్యవసర సేవలు, ఇన్‌పేషెంట్ కేర్, ఐసీయూ మరియు ఫార్మసీ 24 గంటలూ నిరంతరం పనిచేస్తాయి."],
    ["How do I reach GJS Multi Specialty Hospital?", "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌ను ఎలా చేరుకోవాలి?"],
    ["The hospital is located at MIG-223, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam, Andhra Pradesh 530041, with easy road connectivity and parking.", "ఆసుపత్రి వైజాగ్, మధురవాడలోని మిథిలాపురి వుడా కాలనీ, MIG-223 వద్ద అనుకూలమైన రోడ్డు మార్గంలో సులభంగా చేరుకునేలా ఉంది."],
    ["Does the hospital have 24/7 emergency and ICU facilities?", "ఆసుపత్రిలో 24/7 ఎమర్జెన్సీ మరియు ఐసీయూ సదుపాయాలు ఉన్నాయా?"],
    ["Yes. Our emergency department, intensive care unit, 24-hour pharmacy, and basic life support ambulance service operate round the clock every day.", "అవును. మా ఎమర్జెన్సీ విభాగం, ఐసీయూ, 24 గంటల ఫార్మసీ మరియు అంబులెన్స్ సేవలు వారంలో 7 రోజులు నిరంతరం అందుబాటులో ఉంటాయి."],
    ["Can I book a consultation with Dr. Abhilash Jain Bhansali in advance?", "డాక్టర్ అభిలాష్ జైన్ భన్సాలీతో కన్సల్టేషన్‌ను ముందుగా బుక్ చేసుకోవచ్చా?"],
    ["Yes. You can submit an enquiry through our online booking form or call our hospital directly at 7981225781 to confirm doctor availability.", "అవును. మీరు మా ఆన్‌లైన్ ఫారమ్ ద్వారా లేదా నేరుగా 7981225781 నంబర్‌కు కాల్ చేసి డాక్టర్ సమయాన్ని ముందుగానే రిజర్వ్ చేసుకోవచ్చు."],

    // About Page specifics
    ["Hospital Overview", "ఆసుపత్రి సమగ్ర అవలోకనం"],
    ["About GJS Multi Specialty Hospital", "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్ గురించి"],
    ["Established in Madhurawada, Visakhapatnam to provide patient-focused healthcare, modern medical infrastructure, and continuous emergency support.", "రోగి కేంద్రీకృత నాణ్యమైన వైద్య సేవలు, ఆధునిక సదుపాయాలు మరియు 24 గంటల అత్యవసర సంరక్షణ అందించడానికి విశాఖపట్నం, మధురవాడలో స్థాపించబడింది."],
    ["Care Philosophy", "సంరక్షణ తత్వశాస్త్రం"],
    ["Patient-Focused Healthcare in Madhurawada", "మధురవాడలో రోగి కేంద్రీకృత ఆరోగ్య సేవలు"],
    ["GJS Multi Specialty Hospital operates with a foundational commitment to providing ethical, transparent, and patient-centered clinical care. Situated opposite ICICI Bank in Mithilapuri VUDA Colony, Madhurawada, our hospital serves the growing community of Visakhapatnam with essential and emergency healthcare services.", "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్ నైతిక, పారదర్శక మరియు రోగి కేంద్రీకృత వైద్య సేవలను అందించే నిబద్ధతతో పనిచేస్తుంది. మధురవాడలోని మిథిలాపురి వుడా కాలనీ, ఐసీఐసీఐ బ్యాంక్ ఎదురుగా ఉన్న మా ఆసుపత్రి విశాఖపట్నంలోని ప్రజలకు అవసరమైన అన్ని సాధారణ మరియు అత్యవసర వైద్య సేవలను అందిస్తోంది."],
    ["We believe that every patient deserves dedicated medical attention, clear communication, and access to clean, modern clinical facilities. Our multidisciplinary framework enables coordinated care from primary evaluations to intensive inpatient management.", "ప్రతి రోగికి ప్రత్యేక శ్రద్ధ, స్పష్టమైన సమాచారం మరియు ఆధునిక సదుపాయాలు పొందే హక్కు ఉందని మేము విశ్వసిస్తాము. మా మల్టీ-డిసిప్లినరీ వ్యవస్థ ప్రాథమిక పరీక్షల నుండి ఇంటెన్సివ్ ఇన్‌పేషెంట్ సంరక్షణ వరకు సమన్వయంతో కూడిన చికిత్సను అందిస్తుంది."],
    ["Hospital Capacity & Infrastructure", "ఆసుపత్రి సామర్థ్యం & మౌలిక సదుపాయాలు"],
    ["Comprehensive Inpatient & Surgical Infrastructure", "సమగ్ర ఇన్‌పేషెంట్ & శస్త్రచికిత్స మౌలిక సదుపాయాలు"],
    ["Our hospital facility is planned to support both immediate emergency requirements and planned medical treatments.", "మా ఆసుపత్రి తక్షణ అత్యవసర అవసరాలు మరియు ముందుగా ప్రణాళిక చేసిన వైద్య చికిత్సలు రెండింటికీ సంపూర్ణ మద్దతు ఇచ్చేలా రూపొందించబడింది."],
    ["Organized into private suite rooms, single rooms, general wards, and sharing wards, offering versatile accommodation suited to varied patient needs.", "ప్రైవేట్ సూట్ రూమ్‌లు, సింగిల్ రూమ్‌లు, జనరల్ వార్డులు మరియు షేరింగ్ వార్డులుగా విభజించబడి, రోగుల అవసరాలకు తగిన వసతులను అందిస్తుంది."],
    ["Critical Care & Surgery", "క్రిటికల్ కేర్ & సర్జరీ"],
    ["Equipped with a monitored Intensive Care Unit (ICU) and an advanced operation theatre featuring laparoscopic surgical systems.", "నిరంతర పర్యవేక్షణ గల ఐసీయూ మరియు లాపరోస్కోపిక్ సర్జికల్ వ్యవస్థలతో కూడిన ఆధునిక ఆపరేషన్ థియేటర్‌ను కలిగి ఉంది."],
    ["Diagnostic & Support Units", "డయాగ్నస్టిక్ & సపోర్ట్ యూనిట్లు"],
    ["Clinical laboratory, 12-lead ECG, ultrasound sonography, 24-hour ambulance services, 24/7 pharmacy, and vaccination facilities.", "క్లినికల్ ల్యాబ్, 12-లీడ్ ఈసీజీ, అల్ట్రాసౌండ్ సోనోగ్రఫీ, 24 గంటల అంబులెన్స్, 24/7 ఫార్మసీ మరియు టీకా సదుపాయాలు."],
    ["Core Clinical Values", "ప్రధాన వైద్య విలువలు"],
    ["Clinical Standards & Accreditation", "వైద్య ప్రమాణాలు & గుర్తింపు"],
    ["Our Vision", "మా విజన్ (లక్ష్యం)"],
    ["Our Mission", "మా మిషన్ (ధ్యేయం)"],
    ["Compassionate Care", "దయతో కూడిన సంరక్షణ"],
    ["Clinical Excellence", "వైద్యపరమైన అత్యుత్తమ ప్రమాణాలు"],
    ["Integrity & Ethics", "నైతికత & విశ్వసనీయత"],
    ["Patient Safety", "రోగుల భద్రత"],
    ["Doctor: Dr. Abhilash Jain Bhansali", "వైద్యులు: డాక్టర్ అభిలాష్ జైన్ భన్సాలీ"],
    ["Doctor:", "వైద్యులు:"],

    // Contact Page specifics
    ["Get in Touch with GJS Hospital", "GJS హాస్పిటల్‌ను సంప్రదించండి"],
    ["Reach out for consultation enquiries, emergency admissions, diagnostics, or general hospital information.", "కన్సల్టేషన్ విచారణలు, అత్యవసర అడ్మిషన్లు, ల్యాబ్ పరీక్షలు లేదా సాధారణ సమాచారం కోసం మమ్మల్ని సంప్రదించండి."],
    ["Hospital Address", "ఆసుపత్రి చిరునామా"],
    ["Emergency Phone", "అత్యవసర ఫోన్ నంబర్"],
    ["Hospital Email", "ఆసుపత్రి ఈమెయిల్"],
    ["OP Consultation Hours", "ఓపీ కన్సల్టేషన్ సమయాలు"],
    ["Monday – Saturday: 9:00 AM – 8:00 PM", "సోమవారం – శనివారం: ఉదయం 9:00 – రాత్రి 8:00"],
    ["Sunday: Emergency & Inpatient Services Only", "ఆదివారం: అత్యవసర & ఇన్‌పేషెంట్ సేవలు మాత్రమే"],
    ["Hospital Location Map", "ఆసుపత్రి లొకేషన్ మ్యాప్"],
    ["View Directions on Google Maps", "గూగుల్ మ్యాప్స్‌లో మార్గాన్ని చూడండి"],

    // Gallery Page specifics
    ["Hospital Facilities Gallery", "ఆసుపత్రి సదుపాయాల గ్యాలరీ"],
    ["Explore visual photographs of our inpatient care, intensive care unit, modular operation theatre, and diagnostic infrastructure in Madhurawada, Visakhapatnam.", "విశాఖపట్నం, మధురవాడలోని మా ఇన్‌పేషెంట్ గదులు, ఐసీయూ, ఆపరేషన్ థియేటర్ మరియు డయాగ్నస్టిక్ సదుపాయాల చిత్రాలను వీక్షించండి."],
    ["All Photos", "అన్ని చిత్రాలు"],
    ["Inpatient Beds", "ఇన్‌పేషెంట్ పడకలు"],
    ["ICU Facility", "ఐసీయూ సదుపాయం"],
    ["Operation Theatre Suite", "ఆపరేషన్ థియేటర్ సూట్"],
    ["Clinical Laboratory", "క్లినికల్ లాబొరేటరీ"],
    ["Ultrasound Machine", "అల్ట్రాసౌండ్ స్కానింగ్ పరికరం"],
    ["Hospital Building Exterior", "ఆసుపత్రి భవనం బయటి దృశ్యం"],

    // Footer
    ["Navigation", "నావిగేషన్"],
    ["Clinical Departments", "వైద్య విభాగాలు"],
    ["Contact Information", "సంప్రదింపు సమాచారం"],
    ["Hospital Contact", "ఆసుపత్రి సంప్రదింపు వివరాలు"],
    ["MIG-223, Opp. ICICI Bank, Mithilapuri VUDA Colony, Madhurawada, Visakhapatnam, Andhra Pradesh 530041", "MIG-223, ఐసీఐసీఐ బ్యాంక్ ఎదురుగా, మిథిలాపురి వుడా కాలనీ, మధురవాడ, విశాఖపట్నం, ఆంధ్రప్రదేశ్ 530041"],
    ["50-bed inpatient care, 24/7 emergency & ICU, advanced operation theatre with laparoscopy, and comprehensive medical specialities in Madhurawada.", "మధురవాడలో 50 పడకల ఇన్‌పేషెంట్ సంరక్షణ, 24/7 ఎమర్జెన్సీ & ఐసీయూ, లాపరోస్కోపిక్ శస్త్రచికిత్స థియేటర్ మరియు ప్రత్యేక వైద్య విభాగాలు."],
    ["50-bed inpatient care, 24/7 emergency & ICU, advanced operation theatre with laparoscopy, and 15 medical specialities in Madhurawada.", "మధురవాడలో 50 పడకల ఇన్‌పేషెంట్ సంరక్షణ, 24/7 ఎమర్జెన్సీ & ఐసీయూ, లాపరోస్కోపిక్ శస్త్రచికిత్స థియేటర్ మరియు ప్రత్యేక వైద్య విభాగాలు."],
    ["Emergency:", "అత్యవసర సేవలు:"],
    ["Phone:", "ఫోన్:"],
    ["Email:", "ఈమెయిల్:"],
    ["Address:", "చిరునామా:"],
    ["© 2026 GJS Multi Specialty Hospital. All rights reserved.", "© 2026 జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్. సర్వహక్కులు ప్రత్యేకించబడ్డాయి."],
    ["© 2026 GJS Multi Specialty Hospital, Madhurawada, Visakhapatnam. All rights reserved.", "© 2026 జీజేఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్, మధురవాడ, విశాఖపట్నం. సర్వహక్కులు ప్రత్యేకించబడ్డాయి."],
    ["Privacy Policy", "గోప్యతా విధానం"],
    ["Terms of Use", "సేవా నిబంధనలు"],
    ["Visakhapatnam, Andhra Pradesh", "విశాఖపట్నం, ఆంధ్రప్రదేశ్"],
    ["Page Not Found", "పేజీ కనుగొనబడలేదు"],
    ["Return to Homepage", "హోమ్‌పేజీకి తిరిగి వెళ్లండి"],
    ["Emergency Call: 7981225781", "అత్యవసర కాల్: 7981225781"],

    // Cashless Treatment Section (2-Column Layout)
    ["CASHLESS TREATMENT", "క్యాష్‌లెస్‌ చికిత్స"],
    ["Cashless Treatment", "క్యాష్‌లెస్‌ చికిత్స"],
    ["Quality healthcare with the convenience of cashless insurance facilities.", "క్యాష్‌లెస్‌ ఇన్సూరెన్స్ సదుపాయాల సౌలభ్యంతో నాణ్యమైన వైద్య సంరక్షణ."],
    ["At GJS Multi Speciality Hospital, we aim to make quality healthcare more accessible and convenient.", "GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో నాణ్యమైన వైద్య సంరక్షణను మరింత అందుబాటులోకి మరియు సౌకర్యవంతంగా తీసుకురావడమే మా లక్ష్యం."],
    ["We assist patients with cashless health insurance facilities through our hospital insurance coordination process. Our team helps guide patients with the necessary documentation and admission formalities.", "మా హాస్పిటల్ ఇన్సూరెన్స్ సమన్వయ ప్రక్రియ ద్వారా రోగులకు క్యాష్‌లెస్‌ హెల్త్ ఇన్సూరెన్స్ సదుపాయాలలో మేము సహాయం అందిస్తాము. అవసరమైన డాక్యుమెంటేషన్ మరియు అడ్మిషన్ లాంఛనాలలో మా బృందం రోగులకు మార్గదర్శకత్వం వహిస్తుంది."],
    ["Focus on your health while our team helps you with the process.", "మా బృందం ఈ ప్రక్రియలో మీకు సహాయం చేస్తుండగా, మీరు మీ ఆరోగ్యంపై శ్రద్ధ వహించండి."],
    ["Enquire Now", "ఇప్పుడే విచారించండి"],

    // Cash Free Treatment & Health Insurance Section
    ["CASH FREE TREATMENT", "క్యాష్ ఫ్రీ చికిత్స"],
    ["Cash Free Treatment", "క్యాష్ ఫ్రీ చికిత్స"],
    ["Quality Healthcare Made Easier with Health Insurance", "హెల్త్ ఇన్సూరెన్స్‌తో నాణ్యమైన వైద్య సంరక్షణ మరింత సులభం"],
    ["Get access to eligible medical treatments at GJS Multi Speciality Hospital through cashless health insurance facilities. Our team can assist patients with insurance coordination and the necessary documentation.", "క్యాష్‌లెస్‌ హెల్త్ ఇన్సూరెన్స్ సదుపాయాల ద్వారా GJS మల్టీ స్పెషాలిటీ హాస్పిటల్‌లో అర్హత కలిగిన వైద్య చికిత్సలను పొందండి. మా బృందం రోగులకు బీమా సమన్వయం మరియు అవసరమైన డాక్యుమెంటేషన్‌లో సహాయం అందిస్తుంది."],
    ["Private Health Insurance", "ప్రైవేట్ హెల్త్ ఇన్సూరెన్స్"],
    ["Support for individual, family floater, and senior citizen health insurance policies across network providers.", "నెట్‌వర్క్ ప్రొవైడర్లలో వ్యక్తిగత, ఫ్యామిలీ ఫ్లోటర్ మరియు సీనియర్ సిటిజన్ ఆరోగ్య బీమా పాలసీలకు మద్దతు."],
    ["TPA Coordination", "TPA సమన్వయం"],
    ["Direct liaison with licensed Third Party Administrators (TPAs) for corporate, employee, and group mediclaim policies.", "కార్పొరేట్, ఉద్యోగుల మరియు గ్రూప్ మెడిక్లెయిమ్ పాలసీల కోసం లైసెన్స్ పొందిన థర్డ్ పార్టీ అడ్మినిస్ట్రేటర్లు (TPAs) తో ప్రత్యక్ష సమన్వయం."],
    ["Pre-Authorization Desk", "ప్రీ-ఆథరైజేషన్ డెస్క్"],
    ["Dedicated hospital documentation team facilitating timely claim submission and query resolution.", "సమయానికి క్లెయిమ్ సమర్పణ మరియు సందేహాల పరిష్కారాన్ని సులభతరం చేసే ప్రత్యేక ఆసుపత్రి డాక్యుమెంటేషన్ బృందం."],
    ["Emergency & Planned Care", "అత్యవసర & ప్రణాళికాబద్ధమైన సంరక్షణ"],
    ["Assistance for both emergency casualty admissions and planned surgical interventions subject to policy terms.", "పాలసీ నిబంధనలకు లోబడి అత్యవసర క్యాజువాలిటీ చేరికలు మరియు ప్రణాళికాబద్ధమైన శస్త్రచికిత్సలు రెండింటికీ సహాయం."],
    ["Hospital Insurance & TPA Help Desk", "ఆసుపత్రి ఇన్సూరెన్స్ & TPA హెల్ప్ డెస్క్"],
    ["Hospital Insurance &amp; TPA Help Desk", "ఆసుపత్రి ఇన్సూరెన్స్ & TPA హెల్ప్ డెస్క్"],
    ["Coordination available for accepted health insurance policies & TPAs", "ఆమోదించబడిన ఆరోగ్య బీమా పాలసీలు & TPAల కోసం సమన్వయం అందుబాటులో ఉంది"],
    ["Coordination available for accepted health insurance policies &amp; TPAs", "ఆమోదించబడిన ఆరోగ్య బీమా పాలసీలు & TPAల కోసం సమన్వయం అందుబాటులో ఉంది"],
    ["Assistance Desk Active", "సహాయ కేంద్రం అందుబాటులో ఉంది"],
    ["Private Insurers", "ప్రైవేట్ బీమా సంస్థలు"],
    ["Network Insurers", "నెట్‌వర్క్ బీమా సంస్థలు"],
    ["Third Party Administrators", "థర్డ్ పార్టీ అడ్మినిస్ట్రేటర్లు (TPAలు)"],
    ["Corporate Mediclaim", "కార్పొరేట్ మెడిక్లెయిమ్"],
    ["Corporate Policies", "కార్పొరేట్ పాలసీలు"],
    ["PSU & Group Policies", "PSU & గ్రూప్ పాలసీలు"],
    ["PSU &amp; Group Policies", "PSU & గ్రూప్ పాలసీలు"],
    ["Approved Policies", "ఆమోదించబడిన పాలసీలు"],
    ["Family Floater Plans", "ఫ్యామిలీ ఫ్లోటర్ ప్లాన్లు"],
    ["Family Plans", "కుటుంబ ప్లాన్లు"],
    ["Senior Citizen Plans", "సీనియర్ సిటిజన్ ప్లాన్లు"],
    ["Individual Plans", "వ్యక్తిగత ప్లాన్లు"],
    ["Network verification and document assistance available at our front desk", "మా ఫ్రంట్ డెస్క్ వద్ద నెట్‌వర్క్ ధృవీకరణ మరియు డాక్యుమెంట్ సహాయం అందుబాటులో ఉంది"],
    ["Desk Hours: 24/7 for Emergency Triage | 9 AM – 8 PM for Planned Admissions", "డెస్క్ సమయాలు: అత్యవసర ట్రయాజ్ కోసం 24/7 | ప్రణాళికాబద్ధమైన చేరికల కోసం ఉదయం 9 నుండి రాత్రి 8 వరకు"],
    ["How Cashless Treatment Works at GJS Hospital", "GJS ఆసుపత్రిలో క్యాష్‌లెస్‌ చికిత్స ఎలా పనిచేస్తుంది"],
    ["Present Health Card & ID", "హెల్త్ కార్డు & ఐడీని సమర్పించండి"],
    ["Present Health Card &amp; ID", "హెల్త్ కార్డు & ఐడీని సమర్పించండి"],
    ["Provide your health insurance card, policy document, and valid government ID at our admission desk.", "మా అడ్మిషన్ డెస్క్ వద్ద మీ ఆరోగ్య బీమా కార్డు, పాలసీ పత్రం మరియు చెల్లుబాటు అయ్యే ప్రభుత్వ గుర్తింపు కార్డును అందించండి."],
    ["Pre-Authorization Filing", "ప్రీ-ఆథరైజేషన్ దాఖలు"],
    ["Our team files pre-authorization documents directly with your insurer or TPA for approval.", "మా బృందం ఆమోదం కోసం మీ బీమా సంస్థ లేదా TPA వద్ద నేరుగా ప్రీ-ఆథరైజేషన్ పత్రాలను దాఖలు చేస్తుంది."],
    ["Eligible Cashless Treatment", "అర్హత కలిగిన క్యాష్‌లెస్‌ చికిత్స"],
    ["Upon approval from the insurer/TPA, eligible hospitalization expenses are settled directly as per policy terms.", "బీమా సంస్థ/TPA ఆమోదం పొందిన తర్వాత, పాలసీ నిబంధనల ప్రకారం అర్హత కలిగిన ఆసుపత్రి ఖర్చులు నేరుగా పరిష్కరించబడతాయి."],
    ["Have questions regarding your policy's cashless eligibility or need pre-authorization help? Reach out directly:", "మీ పాలసీ యొక్క క్యాష్‌లెస్‌ అర్హత గురించి సందేహాలు ఉన్నాయా లేదా ప్రీ-ఆథరైజేషన్ సహాయం కావాలా? నేరుగా సంప్రదించండి:"],
    ["Enquire About Insurance", "బీమా సదుపాయాలపై విచారించండి"],
    ["Call Insurance Desk: 7981225781", "ఇన్సూరెన్స్ డెస్క్‌కు కాల్ చేయండి: 7981225781"],
    ["Cashless treatment is subject to insurance policy coverage, hospital network eligibility, insurer/TPA approval and applicable policy terms and conditions.", "క్యాష్‌లెస్‌ చికిత్స అనేది బీమా పాలసీ కవరేజ్, హాస్పిటల్ నెట్‌వర్క్ అర్హత, ఇన్సూరెన్స్ కంపెనీ/TPA ఆమోదం మరియు సంబంధిత పాలసీ నిబంధనలు & షరతులకు లోబడి ఉంటుంది."]
  ];

  // Sort descending by English phrase length for longest-match-first
  PHRASES.sort((a, b) => b[0].length - a[0].length);

  const PHRASE_TO_TE = new Map();
  const TE_TO_PHRASE = new Map();

  PHRASES.forEach(([en, te]) => {
    const k = en.trim();
    const v = te.trim();
    if (!PHRASE_TO_TE.has(k)) {
      PHRASE_TO_TE.set(k, v);
    }
    if (!TE_TO_PHRASE.has(v)) {
      TE_TO_PHRASE.set(v, k);
    }
  });

  // ==========================================
  // 3. TRANSLATION ENGINE IMPLEMENTATION
  // ==========================================
  class TranslationEngine {
    constructor() {
      this.currentLang = 'en';
      this.isTranslating = false;
      this.storageKey = 'gjs_hospital_lang';
    }

    init() {
      // 1. Read stored language or default to English
      let savedLang = 'en';
      try {
        savedLang = localStorage.getItem(this.storageKey) || 'en';
      } catch (e) {
        savedLang = 'en';
      }

      if (savedLang !== 'en' && savedLang !== 'te') {
        savedLang = 'en';
      }
      this.currentLang = savedLang;

      // 2. Mount language switchers in header & mobile drawer
      this.mountLanguageSwitchers();

      // 3. If Telugu is saved, apply translation immediately
      if (this.currentLang === 'te') {
        document.documentElement.lang = 'te';
        if (document.body) {
          document.body.classList.add('lang-te');
          document.body.classList.remove('lang-en');
        }
        this.applyTelugu(document.body);
      } else {
        document.documentElement.lang = 'en';
        if (document.body) {
          document.body.classList.add('lang-en');
          document.body.classList.remove('lang-te');
        }
      }
      this.updateSwitcherUI();

      // 4. Synchronize across tabs
      window.addEventListener('storage', (e) => {
        if (e.key === this.storageKey && e.newValue && e.newValue !== this.currentLang) {
          this.setLanguage(e.newValue, true);
        }
      });
    }

    getCurrentLanguage() {
      return this.currentLang;
    }

    setLanguage(lang, skipStorage) {
      if (lang !== 'en' && lang !== 'te') lang = 'en';
      if (this.currentLang === lang && !this._forceNext) return;
      this._forceNext = false;

      this.currentLang = lang;
      if (!skipStorage) {
        try {
          localStorage.setItem(this.storageKey, lang);
        } catch (e) {}
      }

      document.documentElement.lang = lang;
      if (document.body) {
        document.body.classList.toggle('lang-te', lang === 'te');
        document.body.classList.toggle('lang-en', lang === 'en');
      }

      if (lang === 'te') {
        this.applyTelugu(document.body);
      } else {
        this.restoreEnglish(document.body);
      }

      this.updateSwitcherUI();
      this.updateDynamicComponents(lang);

      // Dispatch custom event for dynamic components
      window.dispatchEvent(new CustomEvent('gjs:languageChange', { detail: { lang } }));
    }

    // Mount language switcher neatly in header and mobile menu
    mountLanguageSwitchers() {
      // Avoid duplicate mount on desktop
      if (!document.getElementById('gjs-lang-switcher-desktop')) {
        const switcherHTML = `
          <div class="gjs-lang-container" id="gjs-lang-switcher-desktop">
            <div class="gjs-lang-pill" role="group" aria-label="Language Selector / భాష ఎంపిక">
              <button type="button" class="gjs-lang-btn ${this.currentLang === 'en' ? 'active' : ''}" data-gjs-lang="en" aria-label="Switch to English" title="English">
                <span class="gjs-globe-icon" aria-hidden="true">🌐</span>
                <span class="gjs-lang-code">EN</span>
                <span class="gjs-lang-full hidden xl:inline">English</span>
              </button>
              <span class="gjs-lang-sep" aria-hidden="true">|</span>
              <button type="button" class="gjs-lang-btn ${this.currentLang === 'te' ? 'active' : ''}" data-gjs-lang="te" aria-label="తెలుగులోకి మార్చండి" title="తెలుగు (Telugu)">
                <span class="gjs-lang-code font-bold">తె</span>
                <span class="gjs-lang-full hidden xl:inline font-bold">తెలుగు</span>
              </button>
            </div>
          </div>
        `;

        // Desktop Navbar placement (Next to Call Hospital in right action div)
        const desktopCtaContainer = document.getElementById('mobile-menu-btn')?.parentElement || document.querySelector('.nav-cta-desktop')?.parentElement;
        if (desktopCtaContainer) {
          const wrap = document.createElement('div');
          wrap.innerHTML = switcherHTML;
          const el = wrap.firstElementChild;
          desktopCtaContainer.insertBefore(el, desktopCtaContainer.firstChild);
        }
      }

      // Mobile Drawer Menu placement
      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu && !mobileMenu.querySelector('#gjs-lang-switcher-mobile')) {
        const mobileWrap = document.createElement('div');
        mobileWrap.className = 'gjs-lang-mobile-bar py-2.5 px-3 mb-2 rounded-lg bg-slate-100 flex items-center justify-between';
        mobileWrap.id = 'gjs-lang-switcher-mobile';
        mobileWrap.innerHTML = `
          <span class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <span>🌐</span>
            <span class="gjs-i18n-lang-label">${this.currentLang === 'te' ? 'భాషను ఎంచుకోండి:' : 'Select Language:'}</span>
          </span>
          <div class="gjs-lang-pill" role="group">
            <button type="button" class="gjs-lang-btn ${this.currentLang === 'en' ? 'active' : ''}" data-gjs-lang="en">
              <span>English</span>
            </button>
            <span class="gjs-lang-sep">|</span>
            <button type="button" class="gjs-lang-btn ${this.currentLang === 'te' ? 'active' : ''}" data-gjs-lang="te">
              <span class="font-bold">తెలుగు</span>
            </button>
          </div>
        `;
        mobileMenu.insertBefore(mobileWrap, mobileMenu.firstChild);
      }

      // Bind click handlers on all language buttons
      document.querySelectorAll('[data-gjs-lang]').forEach(btn => {
        btn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          const targetLang = btn.getAttribute('data-gjs-lang');
          this.setLanguage(targetLang);
        };
      });
    }

    updateSwitcherUI() {
      document.querySelectorAll('[data-gjs-lang]').forEach(btn => {
        const bLang = btn.getAttribute('data-gjs-lang');
        const isActive = bLang === this.currentLang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      const labelEl = document.querySelector('.gjs-i18n-lang-label');
      if (labelEl) {
        labelEl.textContent = this.currentLang === 'te' ? 'భాషను ఎంచుకోండి:' : 'Select Language:';
      }
    }

    // Apply Telugu translations across the target DOM
    applyTelugu(root) {
      if (!root) return;
      this.isTranslating = true;

      // 1. Update Title & Meta
      document.title = DYNAMIC_TRANSLATIONS.te.siteTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        if (!metaDesc.hasAttribute('data-gjs-orig')) {
          metaDesc.setAttribute('data-gjs-orig', metaDesc.getAttribute('content') || '');
        }
        metaDesc.setAttribute('content', DYNAMIC_TRANSLATIONS.te.metaDesc);
      }

      // 2. Walk all text nodes and replace matched phrases
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName.toLowerCase();
          if (tag === 'script' || tag === 'style' || tag === 'noscript' || tag === 'code' || tag === 'pre') {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest('#gjs-lang-switcher-desktop, #gjs-lang-switcher-mobile, .gjs-lang-container, .gjs-lang-pill')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      const textNodes = [];
      let currentNode;
      while ((currentNode = walker.nextNode())) {
        textNodes.push(currentNode);
      }

      for (const node of textNodes) {
        const raw = node.nodeValue;
        const trimmed = raw.trim();
        if (!trimmed) continue;

        const norm = raw.replace(/\s+/g, ' ').trim();

        // Check exact match (both trimmed and whitespace-normalized for multiline HTML text nodes)
        if (PHRASE_TO_TE.has(trimmed)) {
          if (!node._gjsOriginal) node._gjsOriginal = raw;
          const translated = PHRASE_TO_TE.get(trimmed);
          node.nodeValue = raw.replace(trimmed, translated);
          continue;
        }
        if (PHRASE_TO_TE.has(norm)) {
          if (!node._gjsOriginal) node._gjsOriginal = raw;
          const translated = PHRASE_TO_TE.get(norm);
          const leadingWS = (raw.match(/^\s*/) || [''])[0];
          const trailingWS = (raw.match(/\s*$/) || [''])[0];
          node.nodeValue = leadingWS + translated + trailingWS;
          continue;
        }

        // Substring replacements for composite text lines
        let modified = raw.replace(/\s+/g, ' ');
        let changed = false;
        for (const [enPhrase, tePhrase] of PHRASES) {
          if (enPhrase.length > 3 && modified.includes(enPhrase)) {
            if (!node._gjsOriginal) node._gjsOriginal = raw;
            modified = modified.split(enPhrase).join(tePhrase);
            changed = true;
          }
        }
        if (changed) {
          node.nodeValue = modified;
        }
      }

      // 3. Translate form placeholders and gallery data attributes
      root.querySelectorAll('input, textarea').forEach(input => {
        const ph = input.getAttribute('placeholder');
        if (ph && ph.trim()) {
          if (!input.hasAttribute('data-gjs-orig-ph')) {
            input.setAttribute('data-gjs-orig-ph', ph);
          }
          const origPh = input.getAttribute('data-gjs-orig-ph') || ph;
          const trimmedPh = origPh.trim();
          if (PHRASE_TO_TE.has(trimmedPh)) {
            input.setAttribute('placeholder', PHRASE_TO_TE.get(trimmedPh));
          } else {
            for (const [enPhrase, tePhrase] of PHRASES) {
              if (origPh.includes(enPhrase)) {
                input.setAttribute('placeholder', origPh.replace(enPhrase, tePhrase));
                break;
              }
            }
          }
        }
      });

      root.querySelectorAll('.gallery-item').forEach(item => {
        ['data-title', 'data-category-label'].forEach(attr => {
          const val = item.getAttribute(attr);
          if (val && val.trim()) {
            const origAttr = `data-gjs-orig-${attr}`;
            if (!item.hasAttribute(origAttr)) {
              item.setAttribute(origAttr, val);
            }
            const origVal = (item.getAttribute(origAttr) || val).trim();
            if (PHRASE_TO_TE.has(origVal)) {
              item.setAttribute(attr, PHRASE_TO_TE.get(origVal));
            }
          }
        });
      });

      this.isTranslating = false;
    }

    // Restore original English text across the target DOM
    restoreEnglish(root) {
      if (!root) return;
      this.isTranslating = true;

      // 1. Restore Title & Meta
      document.title = DYNAMIC_TRANSLATIONS.en.siteTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && metaDesc.hasAttribute('data-gjs-orig')) {
        metaDesc.setAttribute('content', metaDesc.getAttribute('data-gjs-orig'));
      }

      // 2. Restore all text nodes from _gjsOriginal or reverse map
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName.toLowerCase();
          if (tag === 'script' || tag === 'style' || tag === 'noscript' || tag === 'code' || tag === 'pre') {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest('#gjs-lang-switcher-desktop, #gjs-lang-switcher-mobile, .gjs-lang-container, .gjs-lang-pill')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      const textNodes = [];
      let currentNode;
      while ((currentNode = walker.nextNode())) {
        textNodes.push(currentNode);
      }

      for (const node of textNodes) {
        if (node._gjsOriginal) {
          node.nodeValue = node._gjsOriginal;
          continue;
        }

        const raw = node.nodeValue;
        const trimmed = raw.trim();
        if (!trimmed) continue;

        if (TE_TO_PHRASE.has(trimmed)) {
          node.nodeValue = raw.replace(trimmed, TE_TO_PHRASE.get(trimmed));
          continue;
        }

        let modified = raw;
        let changed = false;
        for (const [enPhrase, tePhrase] of PHRASES) {
          if (tePhrase.length > 2 && modified.includes(tePhrase)) {
            modified = modified.split(tePhrase).join(enPhrase);
            changed = true;
          }
        }
        if (changed) {
          node.nodeValue = modified;
        }
      }

      // 3. Restore input placeholders and gallery data attributes
      root.querySelectorAll('input, textarea').forEach(input => {
        if (input.hasAttribute('data-gjs-orig-ph')) {
          input.setAttribute('placeholder', input.getAttribute('data-gjs-orig-ph'));
        }
      });

      root.querySelectorAll('.gallery-item').forEach(item => {
        ['data-title', 'data-category-label'].forEach(attr => {
          const origAttr = `data-gjs-orig-${attr}`;
          if (item.hasAttribute(origAttr)) {
            item.setAttribute(attr, item.getAttribute(origAttr));
          }
        });
      });

      this.isTranslating = false;
    }

    // Update dynamic overlays (WhatsApp popup, Feedback popup, Doctor popup, Quickbar)
    updateDynamicComponents(lang) {
      const isTe = lang === 'te';
      const dict = isTe ? DYNAMIC_TRANSLATIONS.te : DYNAMIC_TRANSLATIONS.en;

      // A. WhatsApp Assistant
      const waDocName = document.querySelector('.wa-doctor-name');
      if (waDocName) waDocName.textContent = isTe ? 'డా. అభిలాష్ జైన్ భన్సాలీ' : 'Dr. Abhilash Jain Bhansali';
      const waDocRole = document.querySelector('.wa-doctor-role');
      if (waDocRole) waDocRole.textContent = isTe ? 'కన్సల్టెంట్ ఫిజీషియన్ & జెరియాట్రిషియన్' : 'Consultant Physician & Geriatrician';
      const waDocStatus = document.querySelector('.wa-online-status-label');
      if (waDocStatus) waDocStatus.textContent = isTe ? 'ఆన్‌లైన్ • వాట్సాప్‌లో త్వరగా స్పందిస్తారు' : 'Online • Quick reply on WhatsApp';
      const waHospitalBadge = document.querySelector('.wa-hospital-badge span:last-child');
      if (waHospitalBadge) waHospitalBadge.textContent = isTe ? 'జి.జె.ఎస్ మల్టీ స్పెషాలిటీ హాస్పిటల్' : 'GJS Multi Speciality Hospital';

      const waTitle = document.getElementById('wa-popup-heading');
      if (waTitle) waTitle.textContent = dict.whatsapp.title;
      const waSub = document.querySelector('.wa-popup-subtitle');
      if (waSub) waSub.textContent = dict.whatsapp.subtitle;
      const waCustomLabel = document.querySelector('.wa-custom-label');
      if (waCustomLabel) waCustomLabel.textContent = dict.whatsapp.customLabel;
      const waCustomInput = document.getElementById('wa-custom-input');
      if (waCustomInput) waCustomInput.setAttribute('placeholder', dict.whatsapp.placeholder);
      const waCustomSend = document.getElementById('wa-custom-send');
      if (waCustomSend) {
        const sendSpan = waCustomSend.querySelector('span');
        if (sendSpan) sendSpan.textContent = dict.whatsapp.sendBtn;
      }
      const waSafety = document.querySelector('.wa-safety-note');
      if (waSafety) waSafety.innerHTML = dict.whatsapp.safetyNotice;

      // Update WhatsApp Predefined option cards text
      dict.whatsapp.options.forEach((opt, idx) => {
        const card = document.querySelector(`.wa-option-card[data-option-id="${opt.id}"]`);
        if (card) {
          const t = card.querySelector('.wa-option-title');
          const d = card.querySelector('.wa-option-desc');
          if (t) t.textContent = opt.title;
          if (d) d.textContent = opt.description;
        }
      });

      // B. Mobile Quickbar
      const quickEmergency = document.querySelector('.mobile-quickbar-btn.call-emergency span');
      if (quickEmergency) quickEmergency.textContent = dict.quickbar.emergency;
      const quickEnquiry = document.querySelector('.mobile-quickbar-btn.book-appointment span');
      if (quickEnquiry) quickEnquiry.textContent = dict.quickbar.enquiry;

      // C. Doctor Popup
      const docPopupName = document.querySelector('.doctor-popup-name');
      if (docPopupName) docPopupName.textContent = dict.doctorPopup.name;
      const docPopupRole = document.querySelector('.doctor-popup-role');
      if (docPopupRole) docPopupRole.textContent = dict.doctorPopup.role;
      const docPopupCall = document.querySelector('.doctor-popup-call');
      if (docPopupCall) docPopupCall.textContent = dict.doctorPopup.call;

      // D. Patient Feedback Popup & Dedicated Feedback Section (Strictly scoped so it never touches Enquiry form)
      const pfHeading = document.querySelector('#patient-feedback-modal .pf-modal-title, #feedback .pf-modal-title');
      if (pfHeading) pfHeading.textContent = dict.feedback.title;
      const pfSub = document.querySelector('#patient-feedback-modal .pf-modal-subtitle, #feedback .pf-modal-subtitle');
      if (pfSub) pfSub.textContent = dict.feedback.subtitle;

      // E. Appointment & Consultation Enquiry Form Header & Subtitle
      const enquiryHeading = document.querySelector('#enquiry .pf-modal-title, #enquiry h2, #enquiry h3');
      if (enquiryHeading) {
        enquiryHeading.textContent = (lang === 'te')
          ? 'అపాయింట్‌మెంట్ & సంప్రదింపుల విచారణ'
          : 'Appointment & Consultation Enquiry';
      }
      const enquirySub = document.querySelector('#enquiry .pf-modal-subtitle, #enquiry p.pf-modal-subtitle');
      if (enquirySub) {
        enquirySub.textContent = (lang === 'te')
          ? 'మీ విచారణను క్రింద సమర్పించండి. తక్షణ అత్యవసర సంరక్షణ లేదా అదే రోజు అపాయింట్‌మెంట్‌ల కోసం దయచేసి నేరుగా కాల్ చేయండి.'
          : 'Submit your enquiry below. Our medical team will review your details and contact you promptly. For immediate emergency care or same-day appointments, please call directly.';
      }
      const enquiryBtn = document.querySelector('#enquiry button[type="submit"] span');
      if (enquiryBtn) {
        enquiryBtn.textContent = (lang === 'te') ? 'విచారణను సమర్పించండి' : 'Submit Patient Enquiry';
      }
    }

    // Called after seamlessNavigate route swap to apply language to newly loaded page content
    applyCurrentLanguage() {
      this.mountLanguageSwitchers();
      if (this.currentLang === 'te') {
        this.applyTelugu(document.body);
      } else {
        this.restoreEnglish(document.body);
      }
      this.updateSwitcherUI();
      this.updateDynamicComponents(this.currentLang);
    }
  }

  // Instantiate and expose globally
  window.GJSTranslationEngine = new TranslationEngine();
  window.GJS_I18N = window.GJSTranslationEngine;

  // Initialize as soon as DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.GJSTranslationEngine.init());
  } else {
    window.GJSTranslationEngine.init();
  }
})();
