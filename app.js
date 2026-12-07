/* ==========================================================================
   Mahmoud Basha | Lead Data Analyst & BI Consultant — Liquid Glass v20
   All 10 Projects Restored + Case Studies + 60fps Scrollytelling +
   One-Click Consultation Booking + Stealth Manager Role + Live-Calendar AI
   ========================================================================== */

/* ===== 0. FULL CV PROFILE & MANAGER SCHEDULE CONFIG ===== */
const CV_PROFILE = {
  fullName: "Mahmoud Fathi Ismael Basha",
  fullNameAr: "محمود فتحي إسماعيل باشا",
  birthYear: 2000,
  birthMonth: 5,
  birthDay: 21,
  locationEn: "Ain Shams, Cairo, Egypt",
  locationAr: "عين شمس، القاهرة، مصر",
  nationalityEn: "Egyptian",
  nationalityAr: "مصري",
  phone: "+201289828638",
  email: "Mahmoudbasha746@gmail.com",
  whatsapp: "https://wa.me/201289828638",
  linkedin: "https://www.linkedin.com/in/mahmoud-basha-0059b818a",
  github: "https://github.com/Mbasha36",
  freelanceYears: 8,
  educationEn: "BSc in Statistics, Faculty of Science, Tanta University (09/2018 – 07/2022)",
  educationAr: "بكالوريوس علوم – قسم الإحصاء، جامعة طنطا (سبتمبر 2018 – يوليو 2022)",
  languagesEn: "Arabic (Native) & English (Professional)",
  languagesAr: "العربية (اللغة الأم) والإنجليزية (مستوى احترافي)",
  skills: [
    "Power BI", "DAX", "Power Query", "SQL", "Excel", "Google Sheets (Apps Script)",
    "Python", "Data Modeling", "KPI Design", "Business Intelligence",
    "Performance Management", "Strategic Planning", "Team Leadership", "Stakeholder Management"
  ],
  certifications: [
    { name: "Data Analysis – CISCO", date: "03/2025" },
    { name: "Machine Learning – Stanford Online", date: "06/2024" },
    { name: "Data Analysis – IBM", date: "05/2024" },
    { name: "AI & Machine Learning – Ministry of Youth and Sports", date: "09/2022" },
    { name: "Statistics & Spreadsheet – ITIDA", date: "08/2022" },
    { name: "Marketing & Quality Control – American Chamber of Commerce in Egypt", date: "09/2021" }
  ]
};

const CAL_LINK_SLUG = "mahmoud-basha-qrzioe/30min";
const CAL_DIRECT_URL = "https://cal.com/mahmoud-basha-qrzioe/30min";
const OWNER_KEY_HASH = "9a39b8ee4c20dbee599965124ad217733f16df7f3d63d1d3bab296e0bb48e255";
// Paste your deployed Google Apps Script Web App URL below (from google-apps-script-Code.gs)
// to save bookings/messages to Google Sheets, auto-create Google Calendar events, and send Gmail!
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxAGPRF-Z3ax7bF7hmTz_lblbsdfKGLaAAmWUmBW4IuqmEuxKuYwn4q2N0V0z1ABaM9/exec";
const ALL_POSSIBLE_SLOTS = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
  "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM",
  "08:00 PM", "08:30 PM", "09:00 PM"
];

const DEFAULT_SCHEDULE_CONFIG = {
  workingDays: [0, 1, 2, 3, 4], // Sun–Thu open by default; Fri/Sat off
  defaultSlots: [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
    "04:00 PM", "04:30 PM", "07:00 PM", "07:30 PM",
    "08:00 PM", "08:30 PM", "09:00 PM"
  ],
  customSlotsPool: [...ALL_POSSIBLE_SLOTS],
  blockedDates: [],
  extraOpenDates: [],
  blockedSlotsByDate: {},
  bookedSlotsByDate: {}
};

const SCHED_KEY = "mb_schedule_v20";
function loadSched() {
  try {
    const raw = localStorage.getItem(SCHED_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        workingDays: p.workingDays || [...DEFAULT_SCHEDULE_CONFIG.workingDays],
        defaultSlots: p.defaultSlots || [...DEFAULT_SCHEDULE_CONFIG.defaultSlots],
        customSlotsPool: p.customSlotsPool || [...ALL_POSSIBLE_SLOTS],
        blockedDates: p.blockedDates || [],
        extraOpenDates: p.extraOpenDates || [],
        blockedSlotsByDate: p.blockedSlotsByDate || {},
        bookedSlotsByDate: p.bookedSlotsByDate || {}
      };
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_SCHEDULE_CONFIG));
}
function saveSched() {
  try { localStorage.setItem(SCHED_KEY, JSON.stringify(sched)); } catch (e) {}
}
let sched = loadSched();

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ===== 1. INTRO & SMART IMAGE RESOLVER ===== */
function closeIntro() {
  const el = $('#intro-screen');
  if (el) el.classList.add('done');
}
if ($('#skipIntroBtn')) $('#skipIntroBtn').addEventListener('click', closeIntro);
setTimeout(closeIntro, 1450);

function attachSmartImage(imgEl, baseName, onAllFailed) {
  const candidates = [
    `images/${baseName}`,
    baseName,
    `images/${baseName.replace(/\.jpg$/i, '.png')}`,
    `images/${baseName.replace(/\.png$/i, '.jpg')}`,
    `images/${baseName.replace(/\.jpg$/i, '.jpeg')}`
  ];
  let idx = 0;
  imgEl.onerror = () => {
    idx++;
    if (idx < candidates.length) imgEl.src = candidates[idx];
    else if (typeof onAllFailed === 'function') onAllFailed();
  };
  imgEl.src = candidates[0];
}

$$('.mb-photo').forEach(img => {
  attachSmartImage(img, 'Mahmoud Basha.jpg', () => {
    img.style.display = 'none';
  });
});

/* ===== 2. BILINGUAL SITE TRANSLATIONS (EN / AR) ===== */
let siteLang = 'en';
const I18N = {
  en: {
    nav_lab: "⚡ Interactive Data Lab",
    nav_top: "01 · Top",
    nav_approach: "02 · Approach",
    nav_projects: "03 · Projects (10)",
    nav_impact: "04 · Impact",
    nav_exp: "05 · Experience",
    nav_contact: "06 · Contact",
    nav_about: "ABOUT",
    hero_tag: "Lead Data Analyst · Cairo",
    hero_h1_a: "Data that gets",
    hero_h1_b: "decisions",
    hero_h1_c: "made.",
    hero_sub: "I turn scattered operational records into executive Power BI systems, predictive forecasts, and automated workflows that drive confident leadership calls.",
    hero_m1: "8+ Years BI & Consulting",
    hero_m2: "Power BI · DAX · SQL · Python",
    hero_hint: "↓ SCROLL",
    vp_tag: "What Data Becomes",
    vp_title: "From raw numbers to real business moves.",
    vp_sub: "My work sits between complex operational data and the leaders who have to make the call — uncovering what is actually happening, modeling what comes next, and automating repetitive reporting so decisions happen faster.",
    vp1_tag: "01 · Clarity",
    vp1_title: "One version of the truth",
    vp1_desc: "Replacing conflicting spreadsheets with a single audited semantic model leadership trusts at a glance.",
    vp2_tag: "02 · Speed",
    vp2_title: "Systems that run themselves",
    vp2_desc: "Automated SQL, Power Query, and Apps Script pipelines that refresh on schedule without manual copy-paste.",
    vp3_tag: "03 · Direction",
    vp3_title: "Actionable recommendations",
    vp3_desc: "Every dashboard, forecast, and KPI framework ends with a clear commercial next step to grow revenue and margin.",
    proj_tag: "Selected Work · 10 Systems",
    proj_title: "Real work. Real systems.",
    proj_case_btn: "View Case Study ↗",
    stat_1: "Projects & Dashboards",
    stat_2_val: "All",
    stat_2: "Industries · Partnered with 25+ companies across diverse fields",
    stat_3: "Years in BI & Freelance",
    tl_title: "From learning the tools to leading with them.",
    role_1: "Built and led the Data Analytics function, mentoring analysts and defining reporting standards. Designed KPI frameworks and executive dashboards aligned with business strategy.",
    role_2: "Developed automated Power BI operational dashboards, reporting databases, and cross-departmental KPI tracking systems, delivering root-cause analyses and actionable insights.",
    role_3: "Delivered practical training in SQL, Excel, Power BI, Statistics, and Data Analysis while mentoring students through real-world analytics projects and business case studies.",
    role_4: "Analyzed sales performance and customer trends to support business growth, building sales dashboards, demand forecasts, and management reports to uncover revenue opportunities.",
    role_5: "Delivered end-to-end BI dashboards, financial models, and automated reporting pipelines across international platforms and strategic consulting engagements.",
    ct_tag: "Your Turn",
    ct_title: "Let's turn your numbers into a clear plan.",
    ct_sub: "Book a focused 30-minute 1-on-1 consulting call or send your project challenge directly below.",
    rb_badge: "1-on-1 Advisory · 30 Min",
    rb_title: "Reserve a 30-minute consulting call",
    rb_desc: "Pick an open date and 30-minute time slot on my interactive calendar.",
    rb_btn: "Reserve a 30-min call →",
    f_service: "What do you need?",
    f_name: "Your Name / Company",
    f_email: "Email Address",
    f_msg: "Tell me about your data challenge",
    f_send: "Send Request →",
    ab_tag: "About Me",
    ab_title: "I connect the numbers to the people who act on them.",
    ab_p1: "I'm <strong>Mahmoud Fathi Ismael Basha</strong>, based in <strong>Ain Shams, Cairo, Egypt</strong> — a Lead Data Analyst with a BSc in <strong>Statistics</strong> from the <strong>Faculty of Science, Tanta University</strong> (2018–2022), backed by <strong>8+ years</strong> of freelance analytics &amp; consulting experience.",
    ab_p2: "I lead analytics at <strong>PLANSEE Design Studio</strong>, building the semantic models, KPI frameworks, and executive dashboards leadership uses to run projects, teams, marketing, and cash.",
    ab_cv: "Download CV (PDF) ↓",
    bk_tag: "1-on-1 Advisory · 30 Minutes",
    bk_title: "Reserve a 30-Minute Consulting Call",
    leg_avail: "Available",
    leg_sel: "Selected",
    leg_off: "Unavailable",
    bk_slots_tag: "30-Min Slots (Cairo, GMT+2)",
    bk_pick_hint: "Pick an available date & time slot above.",
    bk_name_lbl: "Your Name / Company Name",
    bk_email_lbl: "Email Address",
    bk_topic_lbl: "Topic",
    bk_confirm_btn: "Confirm Booking ✓",
    bk_ics: "⬇ Download .ics",
    cs_chal: "01 · Business Challenge",
    cs_arch: "02 · Technical Architecture",
    cs_imp: "03 · Measurable Impact",
    ai_bubble: "Hi! Ask me anything from Mahmoud's CV — nearest free slot, booking a call, age, experience, or certs."
  },
  ar: {
    nav_lab: "⚡ مختبر البيانات التفاعلي",
    nav_top: "01 · البداية",
    nav_approach: "02 · منهجية العمل",
    nav_projects: "03 · المشاريع (10)",
    nav_impact: "04 · الإنجازات",
    nav_exp: "05 · الخبرات",
    nav_contact: "06 · تواصل",
    nav_about: "عن محمود",
    hero_tag: "قائد تحليل البيانات · القاهرة",
    hero_h1_a: "بيانات تصنع",
    hero_h1_b: "قرارات",
    hero_h1_c: "حاسمة.",
    hero_sub: "أحوّل البيانات التشغيلية المعقدة إلى أنظمة Power BI تنفيذية، ونماذج تنبؤ، وتقارير مؤتمتة تساعد الإدارة على اتخاذ قرارات واثقة.",
    hero_m1: "أكثر من 8 سنوات خبرة واستشارات",
    hero_m2: "Power BI · DAX · SQL · Python",
    hero_hint: "↓ اسحب للأسفل",
    vp_tag: "قيمة البيانات",
    vp_title: "من أرقام خام إلى خطوات تجارية واضحة.",
    vp_sub: "عملي يربط بين البيانات التشغيلية ومتخذي القرار — لاكتشاف ما يحدث فعلياً، وتوقع القادم، وأتمتة التقارير المتكررة لتسريع القرار.",
    vp1_tag: "01 · الوضوح",
    vp1_title: "مصدر واحد للحقيقة",
    vp1_desc: "استبدال الملفات المتضاربة بنموذج بيانات موحد وموثوق تقرأه الإدارة بنظرة واحدة.",
    vp2_tag: "02 · السرعة",
    vp2_title: "أنظمة تعمل تلقائياً",
    vp2_desc: "خطوط بيانات مؤتمتة بـ SQL و Power Query و Apps Script تتحدث بانتظام دون تدخل يدوي.",
    vp3_tag: "03 · التوجيه",
    vp3_title: "توصيات قابلة للتنفيذ",
    vp3_desc: "كل لوحة تحكم ونموذج تنبؤ ينتهي بخطوة عملية واضحة لزيادة الإيرادات وتحسين الهامش.",
    proj_tag: "أعمال مختارة · 10 أنظمة",
    proj_title: "شغل حقيقي. أنظمة فعلية.",
    proj_case_btn: "تفاصيل المشروع ↗",
    stat_1: "مشروع ولوحة تحكم",
    stat_2_val: "كل",
    stat_2: "التخصصات · شراكة مع أكثر من 25 شركة في مجالات متنوعة",
    stat_3: "سنوات في BI والفريلانس",
    tl_title: "من إتقان الأدوات إلى القيادة بها.",
    role_1: "تأسيس وقيادة قسم تحليل البيانات، وتوجيه فريق المحللين ووضع معايير التقارير. تصميم منظومات الـ KPIs ولوحات التحكم التنفيذية لدعم التخطيط الاستراتيجي للإدارة العليا.",
    role_2: "تطوير لوحات Power BI التشغيلية وأتمتة التقارير وقواعد البيانات عبر الأقسام، وتحديد ومراقبة مؤشرات الأداء وإجراء تحليلات الأسباب الجذرية لتقديم توصيات عملية.",
    role_3: "تقديم تدريب عملي في SQL و Excel و Power BI والإحصاء وتحليل البيانات، وتوجيه الطلاب في تنفيذ مشاريع تحليلية ودراسات حالة تجارية واقعية.",
    role_4: "تحليل أداء المبيعات وسلوك العملاء لدعم النمو، وبناء لوحات المبيعات ونماذج التنبؤ وتقارير الإدارة لتحديد فرص زيادة الإيرادات.",
    role_5: "تنفيذ لوحات تحكم متكاملة ونماذج مالية وخطوط تقارير مؤتمتة عبر منصات عالمية ومشاريع استشارية متنوعة.",
    ct_tag: "ابدأ الآن",
    ct_title: "خلّينا نحول أرقامك لخطة واضحة.",
    ct_sub: "احجز مكالمة استشارية 30 دقيقة أو ابعت تفاصيل مشروعك مباشرة.",
    rb_badge: "استشارة فردية · 30 دقيقة",
    rb_title: "احجز مكالمة استشارية (30 دقيقة)",
    rb_desc: "اختر اليوم والميعاد المناسب ليك من الكالندر التفاعلي.",
    rb_btn: "احجز مكالمة 30 دقيقة ←",
    f_service: "نوع الخدمة المطلوبة",
    f_name: "الاسم / اسم الشركة",
    f_email: "البريد الإلكتروني",
    f_msg: "تفاصيل التحدي أو المشروع",
    f_send: "إرسال الطلب ←",
    ab_tag: "عني",
    ab_title: "أربط الأرقام بالأشخاص الذين يتخذون القرار.",
    ab_p1: "أنا <strong>محمود فتحي إسماعيل باشا</strong>، مقيم في <strong>عين شمس، القاهرة، مصر</strong> — قائد فريق تحليل بيانات حاصل على بكالوريوس العلوم في <strong>الإحصاء</strong> من <strong>جامعة طنطا</strong> (2018–2022)، بخبرة تتجاوز <strong>8 سنوات</strong> في تحليل البيانات والاستشارات.",
    ab_p2: "أقود قسم تحليل البيانات في <strong>PLANSEE Design Studio</strong>، حيث أبني النماذج الدلالية ومنظومات الـ KPIs ولوحات التحكم التنفيذية للإدارة العليا.",
    ab_cv: "تحميل الـ CV (PDF) ↓",
    bk_tag: "استشارة 1-on-1 · 30 دقيقة",
    bk_title: "احجز مكالمة استشارية (30 دقيقة)",
    leg_avail: "متاح",
    leg_sel: "مختار",
    leg_off: "غير متاح",
    bk_slots_tag: "مواعيد 30 دقيقة (توقيت القاهرة)",
    bk_pick_hint: "اختر يوماً متاحاً وميعاداً من الأعلى.",
    bk_name_lbl: "الاسم / اسم الشركة",
    bk_email_lbl: "البريد الإلكتروني",
    bk_topic_lbl: "موضوع المكالمة",
    bk_confirm_btn: "تأكيد الحجز ✓",
    bk_ics: "⬇ تحميل دعوة الكالندر (.ics)",
    cs_chal: "01 · التحدي التجاري",
    cs_arch: "02 · البناء التقني",
    cs_imp: "03 · الأثر والنتائج",
    ai_bubble: "أهلاً بك! اسألني عن أقرب ميعاد فاضي، احجز كول، أو اسأل عن أي تفصيلة في الـ CV."
  }
};

function applySiteLanguage(lang) {
  siteLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const btn = $('#siteLangBtn');
  if (btn) btn.textContent = lang === 'ar' ? 'EN' : 'عربي';

  const dict = I18N[lang];
  $$('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.innerHTML = dict[k];
  });

  if (typeof chatLang !== 'undefined' && chatLang !== lang) {
    chatLang = lang;
    if (typeof renderChatUI === 'function' && chatInitialized) renderChatUI(true);
  }
  updateCfCaption();
}

if ($('#siteLangBtn')) {
  $('#siteLangBtn').addEventListener('click', () => {
    applySiteLanguage(siteLang === 'en' ? 'ar' : 'en');
  });
}

/* ===== 3. TOP-LEFT CIRCULAR MENU & MODALS ===== */
const circleMenuBtn = $('#circleMenuBtn');
const circleDropdown = $('#circleDropdown');
if (circleMenuBtn && circleDropdown) {
  circleMenuBtn.addEventListener('click', e => {
    e.stopPropagation();
    circleMenuBtn.classList.toggle('open');
    circleDropdown.classList.toggle('open');
  });
  document.addEventListener('click', () => {
    circleMenuBtn.classList.remove('open');
    circleDropdown.classList.remove('open');
  });
}

function openModal(id) {
  const m = $(id);
  if (m) m.classList.add('open');
}
function closeModal(id) {
  const m = $(id);
  if (m) m.classList.remove('open');
}

if ($('#openLabModalBtn')) $('#openLabModalBtn').addEventListener('click', () => openModal('#labModal'));
if ($('#closeLabModal')) $('#closeLabModal').addEventListener('click', () => closeModal('#labModal'));
if ($('#labModal')) $('#labModal').addEventListener('click', e => { if (e.target.id === 'labModal') closeModal('#labModal'); });

if ($('#openAboutBtn')) $('#openAboutBtn').addEventListener('click', () => openModal('#aboutModal'));
if ($('#closeAboutModal')) $('#closeAboutModal').addEventListener('click', () => closeModal('#aboutModal'));
if ($('#aboutModal')) $('#aboutModal').addEventListener('click', e => { if (e.target.id === 'aboutModal') closeModal('#aboutModal'); });
if ($('#aboutToReserve')) $('#aboutToReserve').addEventListener('click', () => { closeModal('#aboutModal'); openBookingModal(); });

if ($('#openBookingBtn')) $('#openBookingBtn').addEventListener('click', () => openBookingModal());
if ($('#closeBookingModal')) $('#closeBookingModal').addEventListener('click', () => closeModal('#bookingModal'));
if ($('#bookingModal')) $('#bookingModal').addEventListener('click', e => { if (e.target.id === 'bookingModal') closeModal('#bookingModal'); });

if ($('#closeFsModal')) $('#closeFsModal').addEventListener('click', () => { closeModal('#fsModal'); startCfAuto(); });
if ($('#fsModal')) $('#fsModal').addEventListener('click', e => { if (e.target.id === 'fsModal') { closeModal('#fsModal'); startCfAuto(); } });

/* ===== 4. STEALTH KEY & MANAGER ROLE MODAL (ALL DAYS OR SPECIFIC DATES) ===== */
let mgrSelectedDate = null;

function openKeyPrompt() {
  const inp = $('#ownerKeyInput');
  const err = $('#keyErrorMsg');
  if (inp) inp.value = '';
  if (err) { err.style.display = 'none'; err.textContent = ''; }
  openModal('#keyPromptModal');
  setTimeout(() => { if (inp) inp.focus(); }, 60);
}

if ($('#openKeyPromptBtn')) $('#openKeyPromptBtn').addEventListener('click', openKeyPrompt);
if ($('#closeKeyPromptBtn')) $('#closeKeyPromptBtn').addEventListener('click', () => closeModal('#keyPromptModal'));
if ($('#keyPromptModal')) $('#keyPromptModal').addEventListener('click', e => { if (e.target.id === 'keyPromptModal') closeModal('#keyPromptModal'); });

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

if ($('#ownerKeyForm')) {
  $('#ownerKeyForm').addEventListener('submit', async e => {
    e.preventDefault();
    const val = ($('#ownerKeyInput').value || '').trim();
    let ok = false;
    try {
      const h = await sha256Hex(val);
      ok = (h === OWNER_KEY_HASH);
    } catch (errCrypto) {}
    if (ok) {
      closeModal('#keyPromptModal');
      openManagerModal();
    } else {
      const err = $('#keyErrorMsg');
      err.style.display = 'block';
      err.textContent = 'Invalid access key.';
    }
  });
}

function openManagerModal() {
  mgrSelectedDate = selDate || toKey(today.getFullYear(), today.getMonth(), today.getDate());
  const picker = $('#mgrDatePicker');
  if (picker) picker.value = mgrSelectedDate;
  renderManagerAllDays();
  renderManagerSpecificDate();
  renderBookingsLog();
  openModal('#managerModal');
}

if ($('#closeManagerModal')) $('#closeManagerModal').addEventListener('click', () => closeModal('#managerModal'));
if ($('#managerModal')) $('#managerModal').addEventListener('click', e => { if (e.target.id === 'managerModal') closeModal('#managerModal'); });

$$('[data-mgr-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('[data-mgr-tab]').forEach(b => b.classList.remove('active'));
    $$('.mgr-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = $(`#mgr-tab-${btn.dataset.mgrTab}`);
    if (panel) panel.classList.add('active');
  });
});

function renderManagerAllDays() {
  const wkRow = $('#mgrWeekdaysRow');
  const slotsWrap = $('#mgrAllSlotsGrid');
  if (!wkRow || !slotsWrap) return;

  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  wkRow.innerHTML = '';
  dayLabels.forEach((lbl, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'wk-pill' + (sched.workingDays.includes(idx) ? ' on' : '');
    b.textContent = lbl;
    b.addEventListener('click', () => {
      if (sched.workingDays.includes(idx)) sched.workingDays = sched.workingDays.filter(d => d !== idx);
      else sched.workingDays.push(idx);
      saveSched();
      renderManagerAllDays();
      renderCal(); renderSlots();
    });
    wkRow.appendChild(b);
  });

  slotsWrap.innerHTML = '';
  sched.customSlotsPool.forEach(slot => {
    const isActive = sched.defaultSlots.includes(slot);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slot-btn' + (isActive ? ' selected' : ' blocked');
    b.style.cursor = 'pointer';
    b.style.opacity = isActive ? '1' : '0.45';
    b.textContent = slot;
    b.addEventListener('click', () => {
      if (sched.defaultSlots.includes(slot)) {
        sched.defaultSlots = sched.defaultSlots.filter(s => s !== slot);
      } else {
        sched.defaultSlots.push(slot);
        sched.defaultSlots.sort((a, z) => ALL_POSSIBLE_SLOTS.indexOf(a) - ALL_POSSIBLE_SLOTS.indexOf(z));
      }
      saveSched();
      renderManagerAllDays();
      renderSlots();
    });
    slotsWrap.appendChild(b);
  });
}

if ($('#mgrAddSlotBtn')) {
  $('#mgrAddSlotBtn').addEventListener('click', () => {
    const inp = $('#mgrNewSlotInput');
    const val = (inp.value || '').trim().toUpperCase();
    if (!val) return;
    if (!sched.customSlotsPool.includes(val)) sched.customSlotsPool.push(val);
    if (!sched.defaultSlots.includes(val)) sched.defaultSlots.push(val);
    inp.value = '';
    saveSched();
    renderManagerAllDays();
    renderSlots();
  });
}

function renderManagerSpecificDate() {
  const badge = $('#mgrSpecificDayBadge');
  const grid = $('#mgrSpecificSlotsGrid');
  if (!mgrSelectedDate || !grid) return;

  const [y, m, d] = mgrSelectedDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const open = isDateOpen(mgrSelectedDate, dt.getDay());

  if (badge) {
    badge.textContent = open ? 'Day Open' : 'Day Closed';
    badge.className = 'cf-badge' + (open ? ' teal' : '');
  }

  grid.innerHTML = '';
  sched.defaultSlots.forEach(slot => {
    const isBlocked = (sched.blockedSlotsByDate[mgrSelectedDate] || []).includes(slot) || (sched.bookedSlotsByDate[mgrSelectedDate] || []).includes(slot);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slot-btn' + (isBlocked ? ' mgr-blocked' : '');
    b.textContent = slot;
    b.addEventListener('click', () => {
      if (!sched.blockedSlotsByDate[mgrSelectedDate]) sched.blockedSlotsByDate[mgrSelectedDate] = [];
      const arr = sched.blockedSlotsByDate[mgrSelectedDate];
      if (arr.includes(slot)) sched.blockedSlotsByDate[mgrSelectedDate] = arr.filter(s => s !== slot);
      else arr.push(slot);
      if (sched.bookedSlotsByDate[mgrSelectedDate]) {
        sched.bookedSlotsByDate[mgrSelectedDate] = sched.bookedSlotsByDate[mgrSelectedDate].filter(s => s !== slot);
      }
      saveSched();
      renderManagerSpecificDate();
      renderSlots();
    });
    grid.appendChild(b);
  });
}

if ($('#mgrDatePicker')) {
  $('#mgrDatePicker').addEventListener('change', e => {
    mgrSelectedDate = e.target.value;
    renderManagerSpecificDate();
  });
}

if ($('#mgrToggleDayStatusBtn')) {
  $('#mgrToggleDayStatusBtn').addEventListener('click', () => {
    if (!mgrSelectedDate) return;
    const [y, m, d] = mgrSelectedDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const open = isDateOpen(mgrSelectedDate, dt.getDay());
    if (open) {
      sched.extraOpenDates = sched.extraOpenDates.filter(x => x !== mgrSelectedDate);
      if (!sched.blockedDates.includes(mgrSelectedDate)) sched.blockedDates.push(mgrSelectedDate);
    } else {
      sched.blockedDates = sched.blockedDates.filter(x => x !== mgrSelectedDate);
      if (!sched.workingDays.includes(dt.getDay()) && !sched.extraOpenDates.includes(mgrSelectedDate)) {
        sched.extraOpenDates.push(mgrSelectedDate);
      }
    }
    saveSched();
    renderManagerSpecificDate();
    renderCal(); renderSlots();
  });
}

if ($('#mgrCopyConfigBtn')) {
  $('#mgrCopyConfigBtn').addEventListener('click', () => {
    const code = `const DEFAULT_SCHEDULE_CONFIG = ${JSON.stringify(sched, null, 2)};`;
    navigator.clipboard.writeText(code).then(() => {
      $('#mgrCopyConfigBtn').textContent = '✓ Copied!';
      setTimeout(() => { $('#mgrCopyConfigBtn').textContent = '📋 Copy Config for GitHub'; }, 2000);
    });
  });
}
if ($('#mgrClearBookingsBtn')) {
  $('#mgrClearBookingsBtn').addEventListener('click', () => {
    sched.bookedSlotsByDate = {};
    saveSched();
    renderManagerSpecificDate();
    renderSlots();
  });
}
if ($('#mgrResetAllBtn')) {
  $('#mgrResetAllBtn').addEventListener('click', () => {
    sched = JSON.parse(JSON.stringify(DEFAULT_SCHEDULE_CONFIG));
    saveSched();
    renderManagerAllDays();
    renderManagerSpecificDate();
    renderCal(); renderSlots();
  });
}
if ($('#mgrSaveCloseBtn')) {
  $('#mgrSaveCloseBtn').addEventListener('click', () => {
    saveSched();
    renderCal(); renderSlots();
    closeModal('#managerModal');
  });
}

/* ===== 5. 60FPS GPU SCROLL ENGINE ===== */
const barsEl = $('#bars');
const barHeights = [];
if (barsEl) {
  for (let i = 0; i < 14; i++) {
    barsEl.appendChild(document.createElement('i'));
    barHeights.push((24 + ((i * 37) % 58)) / 100);
  }
}
const bi = $$('#bars i');
const st = $$('.st');
const bgGlow = [
  'radial-gradient(70% 50% at 50% 25%, rgba(45,212,191,.13), transparent)',
  'radial-gradient(70% 50% at 50% 25%, rgba(217,174,79,.13), transparent)',
  'radial-gradient(70% 50% at 50% 25%, rgba(56,189,248,.12), transparent)',
  'radial-gradient(70% 50% at 50% 25%, rgba(244,63,94,.09), transparent)'
];

function countNum(el) {
  if (el.done) return;
  el.done = 1;
  const t = +el.dataset.to, s = el.dataset.suf || '', t0 = performance.now();
  (function f(n) {
    const k = cl((n - t0) / 1300);
    el.textContent = Math.round(t * (1 - Math.pow(1 - k, 3))) + s;
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}

const io = new IntersectionObserver(entries => {
  entries.forEach(x => {
    if (x.isIntersecting) {
      x.target.classList.add('on');
      if (x.target.dataset.to) countNum(x.target);
    }
  });
}, { threshold: 0.35 });
$$('.rv, #stats .n[data-to], .st').forEach(e => io.observe(e));

const prog = el => {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const denom = r.height - innerHeight;
  return denom > 0 ? cl(-r.top / denom) : 0;
};

let scrollTicking = false;
let lastGlowIdx = -1;

function updateOnScroll() {
  scrollTicking = false;
  const docMax = document.body.scrollHeight - innerHeight;
  const ratio = docMax > 0 ? cl(scrollY / docMax) : 0;

  const barEl = $('#bar');
  if (barEl) barEl.style.width = (ratio * 100).toFixed(1) + '%';
  document.documentElement.style.setProperty('--sheen-x', (15 + ratio * 70).toFixed(0) + '%');

  const p = prog($('#hero'));
  for (let i = 0; i < bi.length; i++) {
    const sc = cl(p * 1.55 - i * 0.025) * barHeights[i];
    bi[i].style.transform = `scaleY(${sc.toFixed(3)})`;
  }

  const heroCopy = $('#heroCopy');
  const portraitArc = $('#portraitArc');
  const hint = $('#hint');
  if (heroCopy && portraitArc) {
    const splitT = cl(p / 0.55);
    const fadeOut = cl((p - 0.72) / 0.28);
    heroCopy.classList.toggle('split', splitT > 0.25);
    heroCopy.style.transform = `translate3d(0, ${(-fadeOut * 36).toFixed(1)}px, 0)`;
    heroCopy.style.opacity = (1 - fadeOut * 0.85).toFixed(3);

    const arcX = ((1 - splitT) * 105).toFixed(1);
    portraitArc.style.transform = `translate3d(${arcX}%, 0, 0)`;
    portraitArc.style.opacity = (splitT * (1 - fadeOut)).toFixed(3);
  }
  if (hint) hint.style.opacity = cl(1 - p * 4).toFixed(2);

  const rail = $('#rail'), fill = $('#fill');
  if (rail && fill) {
    const rr = rail.getBoundingClientRect();
    const fp = rr.height > 0 ? cl((innerHeight * 0.62 - rr.top) / rr.height) : 0;
    fill.style.transform = `scaleY(${fp.toFixed(3)})`;
  }
  for (let i = 0; i < st.length; i++) {
    st[i].classList.toggle('on', st[i].getBoundingClientRect().top < innerHeight * 0.62);
  }

  const k = Math.min(3, Math.floor(ratio * 4));
  if (k !== lastGlowIdx && $('#glow')) {
    lastGlowIdx = k;
    $('#glow').style.background = bgGlow[k];
  }
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateOnScroll);
  }
}, { passive: true });
updateOnScroll();

/* ===== 6. ALL 10 ORIGINAL PROJECTS + NATIVE VISUALS + CASE STUDIES ===== */
function makeNativeRadar2026() {
  return `<div class="pbi-scaler"><div class="pbi-canvas">
    <div class="pbi-topbar"><div style="font-weight:800;font-size:15px;">Executive Radar — Contracts &amp; Clients 2026</div><div style="font-size:11px;color:#F7DC94;font-family:JetBrains Mono;">362 PROJECTS · LIVE CEO VIEW</div></div>
    <div class="pbi-kpi-row" style="grid-template-columns:repeat(4,1fr);">
      <div class="pbi-kpi"><div class="lbl">Total Projects</div><div class="val" style="color:#F7DC94;">362</div><div class="sub">Active &amp; Design Pipeline</div></div>
      <div class="pbi-kpi"><div class="lbl">Total Contract Value</div><div class="val" style="color:#2DD4BF;">464.29M</div><div class="sub">EGP Portfolio Exposure</div></div>
      <div class="pbi-kpi"><div class="lbl">AR Receivables</div><div class="val" style="color:#38BDF8;">27.62M</div><div class="sub">Monitored by Account Mgr</div></div>
      <div class="pbi-kpi"><div class="lbl">No-Contract Alerts</div><div class="val" style="color:#F43F5E;">21</div><div class="sub">Immediate Governance Flag</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:12px;flex:1;">
      <div class="pbi-panel"><div class="pbi-panel-title"><span>Contracts by Phase &amp; Risk</span><span style="color:#F7DC94;">DAX Risk Scoring</span></div>
        <svg viewBox="0 0 460 175" style="width:100%;height:175px;">
          ${[148,87,51,43,30].map((v,i)=>`<rect x="${24+i*84}" y="${155-v*0.85}" width="44" height="${v*0.85}" rx="6" fill="${i===0?'#38BDF8':i===1?'#2DD4BF':'#D9AE4F'}" opacity=".9"/><text x="${46+i*84}" y="${149-v*0.85}" text-anchor="middle" fill="#fff" font-size="11">${v}</text><text x="${46+i*84}" y="170" text-anchor="middle" fill="#8B97AE" font-size="10">Phase ${i+1}</text>`).join('')}
        </svg>
      </div>
      <div class="pbi-panel"><div class="pbi-panel-title"><span>Client Exposure Watchlist</span><span>Anonymized</span></div>
        <table class="pbi-table"><thead><tr><th>Code</th><th>Client</th><th>Value</th><th>Risk</th></tr></thead><tbody>
          <tr><td>21002</td><td class="blur-name">Client Alpha</td><td>2.12M</td><td style="color:#F43F5E;">50</td></tr>
          <tr><td>21003</td><td class="blur-name">Client Beta</td><td>3.31M</td><td style="color:#F43F5E;">55</td></tr>
          <tr><td>21006</td><td class="blur-name">Client Gamma</td><td>4.67M</td><td style="color:#F7DC94;">35</td></tr>
          <tr><td>21009</td><td class="blur-name">Client Delta</td><td>1.51M</td><td style="color:#2DD4BF;">20</td></tr>
        </tbody></table>
      </div>
    </div>
  </div></div>`;
}

function makeNativeFinance() {
  return `<div class="pbi-scaler"><div class="pbi-canvas">
    <div class="pbi-topbar"><div style="font-weight:800;font-size:15px;">Executive Client &amp; Financial Command Center</div><div style="font-size:11px;color:#2DD4BF;font-family:JetBrains Mono;">COLLECTIONS &amp; BAD-DEBT MATRIX</div></div>
    <div class="pbi-kpi-row" style="grid-template-columns:repeat(4,1fr);">
      <div class="pbi-kpi"><div class="lbl">Contract Sales</div><div class="val" style="color:#F7DC94;">462.4M</div><div class="sub">166 Clients · 877 Contracts</div></div>
      <div class="pbi-kpi"><div class="lbl">Collection Rate</div><div class="val" style="color:#2DD4BF;">94.7%</div><div class="sub">Paid 438.1M EGP</div></div>
      <div class="pbi-kpi"><div class="lbl">Payable Accounts</div><div class="val" style="color:#38BDF8;">-24.3M</div><div class="sub">82 Active Balances</div></div>
      <div class="pbi-kpi"><div class="lbl">Bad-Debt Exposure</div><div class="val" style="color:#F43F5E;">-3.5M</div><div class="sub">Top 5 Concentration: 73.8%</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:12px;flex:1;">
      <div class="pbi-panel"><div class="pbi-panel-title"><span>Collection Trajectory</span><span style="color:#2DD4BF;">94.7% Target Beat</span></div>
        <svg viewBox="0 0 380 170" style="width:100%;height:170px;"><path d="M16 140 L76 112 L136 96 L196 72 L256 54 L316 34 L364 22" fill="none" stroke="#2DD4BF" stroke-width="3.5" stroke-linecap="round"/><path d="M16 150 L364 48" fill="none" stroke="#D9AE4F" stroke-width="1.8" stroke-dasharray="5 5"/></svg>
      </div>
      <div class="pbi-panel"><div class="pbi-panel-title"><span>Top Clients by Outstanding</span><span>Anonymized</span></div>
        <table class="pbi-table"><thead><tr><th>Client</th><th>Contracts</th><th>Sales</th><th>Rate</th></tr></thead><tbody>
          <tr><td class="blur-name">Enterprise A</td><td>6</td><td>5.4M</td><td style="color:#2DD4BF;">100.1%</td></tr>
          <tr><td class="blur-name">Enterprise B</td><td>6</td><td>4.5M</td><td style="color:#2DD4BF;">101.0%</td></tr>
          <tr><td class="blur-name">Enterprise C</td><td>3</td><td>3.7M</td><td style="color:#F7DC94;">108.6%</td></tr>
          <tr><td class="blur-name">Enterprise D</td><td>6</td><td>2.8M</td><td style="color:#2DD4BF;">103.1%</td></tr>
        </tbody></table>
      </div>
    </div>
  </div></div>`;
}

function makeNativeSalesGeneric(title, badge, kpis) {
  return `<div class="pbi-scaler"><div class="pbi-canvas">
    <div class="pbi-topbar"><div style="font-weight:800;font-size:15px;">${title}</div><div style="font-size:11px;color:#D9AE4F;font-family:JetBrains Mono;">${badge}</div></div>
    <div class="pbi-kpi-row" style="grid-template-columns:repeat(4,1fr);">
      ${kpis.map((k,i)=>`<div class="pbi-kpi"><div class="lbl">${k[0]}</div><div class="val" style="color:${i===0?'#F7DC94':i===1?'#2DD4BF':i===2?'#38BDF8':'#fff'};">${k[1]}</div><div class="sub">${k[2]}</div></div>`).join('')}
    </div>
    <div class="pbi-panel" style="flex:1;display:flex;flex-direction:column;justify-content:center;">
      <div class="pbi-panel-title"><span>Multi-Dimensional Performance Breakdown</span><span style="color:#2DD4BF;">Interactive Slicers</span></div>
      <svg viewBox="0 0 860 175" style="width:100%;height:175px;">
        ${[68,92,115,104,132,146,138,158,149,164].map((h,i)=>`<rect x="${24+i*82}" y="${162-h}" width="46" height="${h}" rx="6" fill="${i%2?'#38BDF8':'#D9AE4F'}" opacity=".88"/><text x="${47+i*82}" y="${155-h}" text-anchor="middle" fill="#E2E8F0" font-size="11">${Math.round(h*1.4)}K</text>`).join('')}
      </svg>
    </div>
  </div></div>`;
}

function makeNativeMarketing() {
  return `<div class="pbi-scaler"><div class="pbi-canvas">
    <div class="pbi-topbar"><div style="font-weight:800;font-size:15px;">Marketing &amp; Lead-Gen Command Center — Meta &amp; TikTok</div><div style="font-size:11px;color:#D9AE4F;font-family:JetBrains Mono;">FY 2026 · LIVE ROAS MODEL</div></div>
    <div class="pbi-kpi-row" style="grid-template-columns:repeat(4,1fr);">
      <div class="pbi-kpi"><div class="lbl">Total Ad Spend</div><div class="val" style="color:#F7DC94;">4.82M EGP</div><div class="sub">Meta 68% · TikTok 32%</div></div>
      <div class="pbi-kpi"><div class="lbl">Qualified Leads</div><div class="val" style="color:#38BDF8;">18,420</div><div class="sub">+24.6% MoM</div></div>
      <div class="pbi-kpi"><div class="lbl">Avg Cost / Lead</div><div class="val" style="color:#2DD4BF;">261.7 EGP</div><div class="sub">-11.4% vs Target</div></div>
      <div class="pbi-kpi"><div class="lbl">Blended ROAS</div><div class="val" style="color:#2DD4BF;">9.4x</div><div class="sub">45.3M Attributed Rev</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:12px;flex:1;">
      <div class="pbi-panel"><div class="pbi-panel-title"><span>Monthly Leads vs. CPL Trend</span><span style="color:#2DD4BF;">Meta &amp; TikTok</span></div>
        <svg viewBox="0 0 460 175" style="width:100%;height:175px;">
          ${[72,94,118,108,136,148,162,155].map((h,i)=>`<rect x="${18+i*54}" y="${158-h}" width="30" height="${h}" rx="5" fill="${i%2?'#38BDF8':'#D9AE4F'}" opacity=".9"/><text x="${33+i*54}" y="172" text-anchor="middle" fill="#8B97AE" font-size="10">${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'][i]}</text>`).join('')}
        </svg>
      </div>
      <div class="pbi-panel"><div class="pbi-panel-title"><span>Campaign ROAS</span><span style="color:#F7DC94;">Top Channels</span></div>
        <table class="pbi-table"><thead><tr><th>Campaign</th><th>Spend</th><th>ROAS</th></tr></thead><tbody>
          <tr><td>Interior Luxury — Meta</td><td>1.95M</td><td style="color:#2DD4BF;font-weight:700;">11.2x</td></tr>
          <tr><td>Smart Home IoT — TikTok</td><td>1.14M</td><td style="color:#2DD4BF;font-weight:700;">8.9x</td></tr>
          <tr><td>Retargeting Lookalike</td><td>0.88M</td><td style="color:#F7DC94;font-weight:700;">10.1x</td></tr>
          <tr><td>Turnkey Finishing Promo</td><td>0.85M</td><td style="color:#38BDF8;font-weight:700;">7.4x</td></tr>
        </tbody></table>
      </div>
    </div>
  </div></div>`;
}

function makeNativeOperations() {
  return `<div class="pbi-scaler"><div class="pbi-canvas">
    <div class="pbi-topbar"><div style="font-weight:800;font-size:15px;">Operations &amp; Project Delay Forecasting — PlanSee 2026</div><div style="font-size:11px;color:#2DD4BF;font-family:JetBrains Mono;">INVENTORY &amp; SCHEDULE RISK</div></div>
    <div class="pbi-kpi-row" style="grid-template-columns:repeat(4,1fr);">
      <div class="pbi-kpi"><div class="lbl">Active Site Projects</div><div class="val" style="color:#F7DC94;">133</div><div class="sub">84% On Schedule</div></div>
      <div class="pbi-kpi"><div class="lbl">Projected Avg Delay</div><div class="val" style="color:#F43F5E;">11.4 Days</div><div class="sub">Down from 18.2 Days</div></div>
      <div class="pbi-kpi"><div class="lbl">Fast-Moving Stock</div><div class="val" style="color:#2DD4BF;">64.2%</div><div class="sub">Turnover: 6.8x / yr</div></div>
      <div class="pbi-kpi"><div class="lbl">Dead Stock Exposure</div><div class="val" style="color:#38BDF8;">1.84M EGP</div><div class="sub">Flagged for Clearance</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:12px;flex:1;">
      <div class="pbi-panel"><div class="pbi-panel-title"><span>Stock Movement Classification</span><span>Ledger Value</span></div>
        <div style="display:grid;gap:11px;margin-top:12px;">
          ${[['Fast Moving (A)','64.2%','#2DD4BF',86],['Medium Moving (B)','21.8%','#38BDF8',54],['Slow Moving (C)','9.4%','#D9AE4F',32],['Dead Stock (D)','4.6%','#F43F5E',18]].map(r=>`<div><div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;"><span>${r[0]}</span><strong>${r[1]}</strong></div><div style="height:9px;background:#ffffff12;border-radius:99px;overflow:hidden;"><div style="width:${r[3]}%;height:100%;background:${r[2]};"></div></div></div>`).join('')}
        </div>
      </div>
      <div class="pbi-panel"><div class="pbi-panel-title"><span>High-Risk Delay Watchlist</span><span style="color:#F43F5E;">Deviation Model</span></div>
        <table class="pbi-table"><thead><tr><th>Project ID</th><th>Lead</th><th>Done</th><th>Est. Delay</th></tr></thead><tbody>
          <tr><td>PS-2026-041</td><td class="blur-name">Eng. Karim M.</td><td>72%</td><td style="color:#F43F5E;font-weight:700;">+19 Days</td></tr>
          <tr><td>PS-2026-089</td><td class="blur-name">Eng. Salma A.</td><td>85%</td><td style="color:#D9AE4F;font-weight:700;">+8 Days</td></tr>
          <tr><td>PS-2026-104</td><td class="blur-name">Eng. Tarek H.</td><td>91%</td><td style="color:#2DD4BF;font-weight:700;">+2 Days</td></tr>
          <tr><td>PS-2026-118</td><td class="blur-name">Eng. Omar S.</td><td>64%</td><td style="color:#F43F5E;font-weight:700;">+15 Days</td></tr>
        </tbody></table>
      </div>
    </div>
  </div></div>`;
}

const PROJECTS = [
  {
    title: "Executive Radar — Contracts & Clients 2026",
    tool: "Power BI · DAX · Arabic Executive UI",
    desc: "CEO radar monitoring 362 total projects, 464.29M total contract value, 27.62M AR receivables, 21 execution-without-contract alerts, and account manager risk scoring.",
    img: "555726.jpg",
    masks: [{ left: "4%", top: "30%", width: "8%", height: "25%" }, { left: "11%", top: "64%", width: "26%", height: "31%" }],
    native: makeNativeRadar2026,
    challenge: "Leadership lacked unified visibility across 362 active contracts, uncontracted site executions, and overdue receivables per account manager.",
    arch: "Star-schema Power BI semantic model with custom DAX risk-scoring measures, dynamic status buckets, and automated Notion/ERP ingestion.",
    impact: "Flagged 21 execution-without-contract risks immediately and gave the CEO real-time control over 464.29M EGP in contract value."
  },
  {
    title: "Executive Client & Financial Command Center",
    tool: "Power BI · Financial Modeling",
    desc: "Command center tracking 462.4M EGP total contract sales, 94.7% collection rate, -24.3M payable accounts, -3.5M bad-debt exposure, and top 25 client concentration matrix.",
    img: "555727.jpg",
    masks: [{ left: "4%", top: "69%", width: "11%", height: "23%" }, { left: "6%", top: "33%", width: "51%", height: "25%" }],
    native: makeNativeFinance,
    challenge: "Finance and project teams tracked collections, payables, and client balances across disconnected sheets with delayed bad-debt visibility.",
    arch: "Unified contract-to-payment ledger model in Power Query & DAX with scatter-matrix outlier detection and project-status waterfall aging.",
    impact: "Tracked 94.7% collection efficiency across 877 contracts and isolated 73.8% bad-debt concentration to the top 5 accounts."
  },
  {
    title: "Home Decor — Sales & Payment Analytics",
    tool: "Power BI · Interactive Slicers",
    desc: "Retail profitability dashboard analyzing 37K total profit across 500 orders and 17 categories, highlighting COD (43.74%) vs UPI (20.61%) payment share and top cities.",
    img: "Screenshot_20240308_222848.png",
    native: () => makeNativeSalesGeneric("Home Decor — Sales & Payment Analytics", "POWER BI · RETAIL PROFITABILITY", [["Total Profit","37K","Across 17 Categories"],["Total Orders","500","Multi-City Fulfillment"],["COD Share","43.74%","Primary Payment Mode"],["UPI Share","20.61%","Digital Checkout"]]),
    challenge: "Retail management needed clear visibility into sub-category profit margins, regional city demand, and payment-mode preferences.",
    arch: "Interactive Power BI data model with multi-dimensional slicers by state, payment method, and product sub-category.",
    impact: "Identified top-performing product lines (Printers & Bookcases) and optimized payment-mode incentives across high-volume cities."
  },
  {
    title: "Vrinda Clothing Studio — Profit & Orders",
    tool: "Power BI · E-Commerce Analytics",
    desc: "Full e-commerce performance tracker covering 20M profit, 28.47K orders, 690.61 average profit per unit, gender split, size breakdown, and channel attribution.",
    img: "Screenshot (9).png",
    native: () => makeNativeSalesGeneric("Vrinda Clothing Studio — Profit & Orders", "POWER BI · E-COMMERCE TRACKER", [["Total Profit","20M","Net Merchandising Gain"],["Total Orders","28.47K","28.44K Unique Customers"],["Avg Profit / Unit","690.61","Unit Economics KPI"],["Delivered Orders","28,642","Order Fulfillment Health"]]),
    challenge: "E-commerce leadership needed to evaluate channel ROI (Amazon, Myntra, Flipkart) alongside gender, size, and return-rate patterns.",
    arch: "Power BI retail analytics report combining order status funnels, demographic trend lines, and unit-profitability gauges.",
    impact: "Pinpointed highest-converting sizes and top marketplace channels while isolating cancellation and return drivers."
  },
  {
    title: "X Company — National Sales & COGS Dashboard",
    tool: "Excel · Power Pivot · Maps",
    desc: "Comprehensive sales overview tracking 2.29M total sales, 2.15M COGS, 9,994 orders, 793 customers, geographic state mapping, and multi-year trends.",
    img: "Screenshot_20240308_222923.png",
    native: () => makeNativeSalesGeneric("X Company — National Sales & COGS Dashboard", "EXCEL · POWER PIVOT · MAPS", [["Total Sales","2.29M","National Gross Revenue"],["COGS","2.15M","Cost of Goods Sold"],["Total Orders","9,994","793 Active Customers"],["Returns","180.5K","Tracked by Category"]]),
    challenge: "Commercial leadership lacked a consolidated view of national sales, COGS, returns, and top cities across Consumer and Corporate segments.",
    arch: "Dynamic Excel Power Pivot dashboard featuring interactive slicers, Bing geographic mapping, and multi-year sales vs. quantity trends.",
    impact: "Highlighted top 10 revenue cities and product categories while uncovering discount impacts on net profitability."
  },
  {
    title: "MENA Regional Sales & Profit Dashboard",
    tool: "Excel · Dynamic Dashboards",
    desc: "Regional profitability model across UAE, Saudi Arabia, Egypt, Algeria, Morocco, and Iraq tracking $39.78M total profit, 4,219 customers, and Corporate vs Consumer mix.",
    img: "Screenshot_20240308_222939.png",
    native: () => makeNativeSalesGeneric("MENA Regional Sales & Profit Dashboard", "EXCEL · REGIONAL PROFITABILITY", [["Total Profit","$39.78M","6 MENA Markets"],["Customers","4,219","Consumer 59% · Corp 41%"],["Products","20 SKUs","Regional Assortment"],["Peak Months","Aug–Dec","Seasonal Profit Surge"]]),
    challenge: "Regional managers needed cross-country profit comparisons across UAE, KSA, Egypt, Algeria, Morocco, and Iraq.",
    arch: "Interactive Excel executive dashboard with country/segment slicers, monthly profit trend bars, and MENA regional heatmaps.",
    impact: "Revealed UAE (28%) and KSA (20%) as primary profit engines and guided Q3–Q4 regional inventory allocation."
  },
  {
    title: "Spotify Tracks & Audio Features Dashboard",
    tool: "Power BI · Custom Dark UI",
    desc: "Interactive music analytics dashboard exploring 952 tracks across energy, speechiness, and liveness trends, Major vs Minor key distribution, and top tracks.",
    img: "Screenshot_20240501_235357.png",
    native: () => makeNativeSalesGeneric("Spotify Tracks & Audio Features Dashboard", "POWER BI · CUSTOM DARK UI", [["Total Tracks","952","Curated Catalog"],["Energy Score","61K","Cumulative Audio Index"],["Major vs Minor","549 / 403","Musical Key Split"],["Liveness & Speech","27K","Combined Feature Index"]]),
    challenge: "Visualizing multi-decade audio feature distributions across nearly 1,000 tracks in an intuitive, high-contrast interface.",
    arch: "Custom dark-mode Power BI UI with multi-series area trends, radial key breakdown, and dynamic track/year drill-through filters.",
    impact: "Delivered an engaging exploratory analytics experience highlighting audio feature shifts across release eras."
  },
  {
    title: "Retail Revenue & Discount Strategy Dashboard",
    tool: "Excel · Customer Segmentation",
    desc: "Revenue and promotional analytics tracking $232.9K revenue, $59.8 average order value, 3.8 rating, discount share, shipping preferences, and seasonal income.",
    img: "Screenshot_20240606_142917.png",
    native: () => makeNativeSalesGeneric("Retail Revenue & Discount Strategy Dashboard", "EXCEL · CUSTOMER SEGMENTATION", [["Total Revenue","$232.9K","Multi-Season Sales"],["Avg Order Value","$59.8","3.8 Customer Rating"],["Discount Applied","42.96%","Promo Elasticity"],["Subscriptions","26.94%","Recurring Cohort"]]),
    challenge: "Marketing needed to measure how promotional discounts, subscription status, and shipping options affected order value and seasonal revenue.",
    arch: "Segmented Excel dashboard with gender/category/season slicers, payment-method rankings, and seasonal income curves.",
    impact: "Clarified the revenue split between discounted (42.96%) and full-price orders to refine seasonal promo margins."
  },
  {
    title: "Marketing & Lead-Gen Command Center",
    tool: "Power BI · Meta & TikTok ROAS",
    desc: "Executive marketing report built for CEO & Marketing Manager tracking 4.82M EGP spend, 18,420 qualified leads, 261.7 EGP CPL, and 9.4x blended ROAS.",
    native: makeNativeMarketing,
    challenge: "Marketing spend across Meta and TikTok was tracked in siloed ad managers with no link to closed CRM revenue.",
    arch: "Cross-channel attribution model uniting ad spend, lead qualification stages, and closed contract value in Power BI.",
    impact: "Cut blended Cost-Per-Lead by 11.4% below target while scaling attributed revenue to 45.3M EGP (9.4x ROAS)."
  },
  {
    title: "Operations & Project Delay Forecasting",
    tool: "Power BI · Predictive DAX · Inventory",
    desc: "Operational control tower projecting final site delays from live schedule deviation rates alongside Fast/Medium/Slow/Dead stock classification.",
    native: makeNativeOperations,
    challenge: "Site delays were discovered too late, while slow-moving warehouse inventory tied up working capital.",
    arch: "Predictive DAX schedule-deviation engine paired with an FSN (Fast, Slow, Non-moving) stock-ledger classification model.",
    impact: "Reduced projected average site delay from 18.2 to 11.4 days and isolated 1.84M EGP in dead stock for clearance."
  }
];

let cfIdx = 0, cfTimer = null;
const cfStage = $('#cfStage'), cfDots = $('#cfDots');

function buildCoverFlow() {
  if (!cfStage || !cfDots) return;
  cfStage.innerHTML = ''; cfDots.innerHTML = '';
  PROJECTS.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'cf-card';

    if (p.img) {
      const img = document.createElement('img');
      img.className = 'real-shot';
      img.alt = p.title;
      img.loading = i < 2 ? 'eager' : 'lazy';
      attachSmartImage(img, p.img, () => {
        card.innerHTML = p.native ? p.native() : '';
        scalePbi();
      });
      card.appendChild(img);
      if (p.masks) {
        p.masks.forEach(m => {
          const mask = document.createElement('div');
          mask.className = 'privacy-mask';
          Object.assign(mask.style, m);
          card.appendChild(mask);
        });
      }
    } else if (p.native) {
      card.innerHTML = p.native();
    }

    card.addEventListener('click', () => (i === cfIdx ? openCaseStudy(i) : goCf(i)));
    cfStage.appendChild(card);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.addEventListener('click', () => goCf(i));
    cfDots.appendChild(dot);
  });
  updateCoverFlow();
  scalePbi();
}

function scalePbi() {
  $$('.pbi-scaler').forEach(sc => {
    const cv = sc.querySelector('.pbi-canvas');
    if (cv) cv.style.transform = `scale(${(sc.clientWidth || 690) / 960})`;
  });
}
window.addEventListener('resize', scalePbi);

function updateCfCaption() {
  const p = PROJECTS[cfIdx];
  if (!p) return;
  if ($('#cfIndex')) $('#cfIndex').textContent = `${String(cfIdx + 1).padStart(2, '0')} / ${PROJECTS.length}`;
  if ($('#cfTool')) $('#cfTool').textContent = p.tool;
  if ($('#cfTitle')) $('#cfTitle').textContent = p.title;
  if ($('#cfDesc')) $('#cfDesc').textContent = p.desc;
}

function updateCoverFlow() {
  const n = PROJECTS.length;
  $$('.cf-card').forEach((c, i) => {
    c.classList.remove('active', 'prev', 'next', 'far-prev', 'far-next');
    const diff = (i - cfIdx + n) % n;
    if (diff === 0) c.classList.add('active');
    else if (diff === 1) c.classList.add('next');
    else if (diff === n - 1) c.classList.add('prev');
    else if (diff <= n / 2) c.classList.add('far-next');
    else c.classList.add('far-prev');
  });
  $$('.cf-dots button').forEach((d, i) => d.classList.toggle('active', i === cfIdx));
  updateCfCaption();
}

function goCf(idx) { cfIdx = (idx + PROJECTS.length) % PROJECTS.length; updateCoverFlow(); startCfAuto(); }
function startCfAuto() {
  clearInterval(cfTimer);
  cfTimer = setInterval(() => { cfIdx = (cfIdx + 1) % PROJECTS.length; updateCoverFlow(); }, 3400);
}

if ($('#prevProj')) $('#prevProj').addEventListener('click', () => goCf(cfIdx - 1));
if ($('#nextProj')) $('#nextProj').addEventListener('click', () => goCf(cfIdx + 1));
if (cfStage) {
  cfStage.addEventListener('mouseenter', () => clearInterval(cfTimer));
  cfStage.addEventListener('mouseleave', startCfAuto);
  let tx = 0;
  cfStage.addEventListener('touchstart', e => { tx = e.touches[0].clientX; clearInterval(cfTimer); }, { passive: true });
  cfStage.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 38) goCf(cfIdx + (dx < 0 ? 1 : -1));
    else startCfAuto();
  }, { passive: true });
}

function openCaseStudy(i) {
  const p = PROJECTS[i];
  $('#fsTool').textContent = p.tool;
  $('#fsTitle').textContent = p.title;
  $('#fsDesc').textContent = p.desc;
  $('#fsChallenge').textContent = p.challenge;
  $('#fsArch').textContent = p.arch;
  $('#fsImpact').textContent = p.impact;

  const media = $('#fsMedia');
  media.innerHTML = '';
  if (p.img) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;background:#080C14;';
    const img = document.createElement('img');
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
    attachSmartImage(img, p.img, () => {
      media.innerHTML = p.native ? p.native() : '';
      scalePbi();
    });
    wrap.appendChild(img);
    if (p.masks) {
      p.masks.forEach(m => {
        const mask = document.createElement('div');
        mask.className = 'privacy-mask';
        Object.assign(mask.style, m);
        wrap.appendChild(mask);
      });
    }
    media.appendChild(wrap);
  } else if (p.native) {
    media.innerHTML = p.native();
  }

  openModal('#fsModal');
  clearInterval(cfTimer);
  setTimeout(scalePbi, 40);
}
if ($('#cfExpandBtn')) $('#cfExpandBtn').addEventListener('click', () => openCaseStudy(cfIdx));

buildCoverFlow();
startCfAuto();

/* ===== 7. INTERACTIVE DATA ANALYST LAB MODAL ===== */
$$('.lab-tab[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.lab-tab[data-tab]').forEach(b => b.classList.remove('active'));
    $$('.lab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const pan = $(`#tab-${btn.dataset.tab}`);
    if (pan) pan.classList.add('active');
  });
});

function updateLabSim() {
  const rg = $('#rngGrowth'), rm = $('#rngMargin');
  if (!rg || !rm) return;
  const g = +rg.value, m = +rm.value;
  $('#lblGrowth').textContent = (g >= 0 ? '+' : '') + g + '%';
  $('#lblMargin').textContent = m + '%';
  const rev = Math.round(733 * (1 + g / 100));
  const vs = (((rev - 748) / 748) * 100);
  $('#kpiRev').textContent = '$' + rev + 'K';
  $('#kpiMargin').textContent = m.toFixed(1) + '%';
  $('#kpiTarget').textContent = (vs >= 0 ? '+' : '') + vs.toFixed(1) + '%';

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const pts = months.map((_, i) => Math.max(18, Math.min(120, 40 * (1 + Math.sin(i * 0.6) * 0.12 + (i * (g / 100) / 10)))));
  const tgt = months.map((_, i) => Math.max(18, Math.min(120, 36 * (1 + i * 0.042))));
  const maxV = Math.max(...pts, ...tgt, 90);
  const coords = pts.map((v, i) => `${24 + i * 43},${118 - (v / maxV) * 86}`);
  const tCoords = tgt.map((v, i) => `${24 + i * 43},${118 - (v / maxV) * 86}`);

  $('#simChart').innerHTML = `
    <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38BDF8" stop-opacity=".35"/><stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/></linearGradient></defs>
    <path d="M24,118 L${coords.join(' L')} L497,118 Z" fill="url(#sg)"/>
    <path d="M${tCoords.join(' L')}" fill="none" stroke="#2DD4BF" stroke-width="1.6" stroke-dasharray="4 4" opacity=".72"/>
    <path d="M${coords.join(' L')}" fill="none" stroke="#F7DC94" stroke-width="2.6" stroke-linecap="round"/>
    ${pts.map((v, i) => {
      const mVal = ((rev / 12) * (v / 50)).toFixed(1);
      const x = 24 + i * 43, y = 118 - (v / maxV) * 86;
      return `<g class="sim-pt" data-m="${months[i]}" data-v="$${mVal}K" style="cursor:pointer;"><circle cx="${x}" cy="${y}" r="11" fill="transparent"/><circle cx="${x}" cy="${y}" r="3.5" fill="#F7DC94"/><text x="${x}" y="134" text-anchor="middle" fill="#8B97AE" font-size="9" font-family="JetBrains Mono">${months[i]}</text></g>`;
    }).join('')}
  `;
  $$('.sim-pt').forEach(pt => {
    const show = () => { if ($('#chartTelemetry')) $('#chartTelemetry').textContent = `${pt.dataset.m}: ${pt.dataset.v}`; };
    pt.addEventListener('mouseenter', show);
    pt.addEventListener('click', show);
  });
}
if ($('#rngGrowth')) {
  $('#rngGrowth').addEventListener('input', updateLabSim);
  $('#rngMargin').addEventListener('input', updateLabSim);
  updateLabSim();
}
$$('.copy-btn').forEach(b => b.addEventListener('click', () => {
  navigator.clipboard.writeText($(`#code-${b.dataset.copy}`).innerText).then(() => {
    b.textContent = 'Copied!';
    setTimeout(() => b.textContent = 'Copy', 1400);
  });
}));

/* ===== 8. 30-MIN CONSULTATION BOOKING MODAL (ONE-CLICK CONFIRMATION + .ICS) ===== */
const today = new Date();
today.setHours(0, 0, 0, 0);
let cYear = today.getFullYear(), cMonth = today.getMonth();
let selDate = null, selSlot = null, lastConfirmedIcs = null;

const toKey = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const fmtDate = k => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
};
function isDateOpen(k, dow) {
  if (sched.blockedDates.includes(k)) return false;
  if (sched.extraOpenDates.includes(k)) return true;
  return sched.workingDays.includes(dow);
}
function isSlotBlocked(k, s) {
  return (sched.blockedSlotsByDate[k] || []).includes(s) || (sched.bookedSlotsByDate[k] || []).includes(s);
}
function getOpenSlotsForDate(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt < today || !isDateOpen(dateKey, dt.getDay())) return [];
  return sched.defaultSlots.filter(s => !isSlotBlocked(dateKey, s));
}

function getNextAvailableDays(limit = 3) {
  const found = [];
  for (let i = 1; i <= 45 && found.length < limit; i++) {
    const dt = new Date(today);
    dt.setDate(today.getDate() + i);
    const k = toKey(dt.getFullYear(), dt.getMonth(), dt.getDate());
    const openSlots = getOpenSlotsForDate(k);
    if (openSlots.length > 0) found.push({ dateKey: k, readable: fmtDate(k), slots: openSlots });
  }
  return found;
}

function parseUserTimeToSlot(rawStr) {
  const m = rawStr.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|ص|م|صباحا|مساء)?/i);
  if (!m) return null;
  let hr = parseInt(m[1], 10);
  const min = m[2] === '30' ? '30' : '00';
  const mer = (m[3] || '').toLowerCase();
  if (mer === 'pm' || mer === 'م' || mer === 'مساء') { if (hr < 12) hr += 12; }
  else if (mer === 'am' || mer === 'ص' || mer === 'صباحا') { if (hr === 12) hr = 0; }
  else if (hr >= 1 && hr <= 9) { hr += 12; }
  const h12 = hr === 0 ? 12 : hr > 12 ? hr - 12 : hr;
  const suffix = hr >= 12 ? 'PM' : 'AM';
  return `${String(h12).padStart(2, '0')}:${min} ${suffix}`;
}

function buildIcsContent(dateKey, timeSlot, attendeeName, topic) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const tm = timeSlot.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  let hr = parseInt(tm[1], 10);
  const min = parseInt(tm[2], 10);
  const ap = tm[3].toUpperCase();
  if (ap === 'PM' && hr < 12) hr += 12;
  if (ap === 'AM' && hr === 12) hr = 0;

  const pad = n => String(n).padStart(2, '0');
  const startLocal = `${y}${pad(m)}${pad(d)}T${pad(hr)}${pad(min)}00`;
  const endDt = new Date(y, m - 1, d, hr, min + 30);
  const endLocal = `${endDt.getFullYear()}${pad(endDt.getMonth() + 1)}${pad(endDt.getDate())}T${pad(endDt.getHours())}${pad(endDt.getMinutes())}00`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mahmoud Basha//Portfolio Consultation//EN",
    "BEGIN:VEVENT",
    `UID:mb-${Date.now()}@mahmoudbasha.io`,
    `DTSTAMP:${startLocal}`,
    `DTSTART;TZID=Africa/Cairo:${startLocal}`,
    `DTEND;TZID=Africa/Cairo:${endLocal}`,
    `SUMMARY:30-Min Data & BI Consulting — ${attendeeName}`,
    `DESCRIPTION:Topic: ${topic}\\nWith: Mahmoud Basha (${CV_PROFILE.email})`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
}

function downloadIcsFile(icsText, dateKey) {
  const blob = new Blob([icsText], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Mahmoud-Basha-Call-${dateKey}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function openBookingModal() {
  if (chatPanel) chatPanel.classList.remove('open');
  if (typeof window.Cal === 'function') {
    try {
      window.Cal("modal", {
        calLink: CAL_LINK_SLUG,
        config: { layout: "month_view", theme: "dark" }
      });
      return;
    } catch (e) {}
  }
  window.open(CAL_DIRECT_URL, "_blank", "noopener,noreferrer");
}
window.openBookingModal = openBookingModal;

function renderCal() {
  const grid = $('#calDays'), lbl = $('#calMonth');
  if (!grid || !lbl) return;
  const mNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  lbl.textContent = `${mNames[cMonth]} ${cYear}`;
  const first = new Date(cYear, cMonth, 1).getDay();
  const total = new Date(cYear, cMonth + 1, 0).getDate();
  grid.innerHTML = '';
  for (let i = 0; i < first; i++) {
    const e = document.createElement('div');
    e.className = 'cal-day empty';
    grid.appendChild(e);
  }
  for (let d = 1; d <= total; d++) {
    const dt = new Date(cYear, cMonth, d);
    const k = toKey(cYear, cMonth, d);
    const past = dt < today;
    const open = !past && isDateOpen(k, dt.getDay()) && getOpenSlotsForDate(k).length > 0;
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = d;
    b.className = 'cal-day ' + (open ? 'available' : 'off') + (k === selDate ? ' selected' : '');
    if (!open) b.disabled = true;
    b.addEventListener('click', () => {
      if (!open) return;
      selDate = k; selSlot = null;
      if ($('#bkConfirmedBar')) $('#bkConfirmedBar').style.display = 'none';
      renderCal(); renderSlots(); updateBkSummary();
    });
    grid.appendChild(b);
  }
}

function renderSlots() {
  const wrap = $('#slotsGrid'), dtLbl = $('#selDateText');
  if (!wrap || !dtLbl) return;
  if (!selDate) { dtLbl.textContent = 'Select a date'; wrap.innerHTML = ''; return; }
  dtLbl.textContent = fmtDate(selDate);
  wrap.innerHTML = '';
  sched.defaultSlots.forEach(s => {
    const blk = isSlotBlocked(selDate, s);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slot-btn' + (blk ? ' blocked' : '') + (s === selSlot ? ' selected' : '');
    b.textContent = s;
    if (blk) b.disabled = true;
    b.addEventListener('click', () => {
      if (blk) return;
      selSlot = s;
      if ($('#bkConfirmedBar')) $('#bkConfirmedBar').style.display = 'none';
      renderSlots(); updateBkSummary();
    });
    wrap.appendChild(b);
  });
}

function updateBkSummary() {
  const pill = $('#bkSummary'), btn = $('#confirmBookingBtn');
  if (!pill || !btn) return;
  const name = ($('#bkName')?.value || '').trim();
  const email = ($('#bkEmail')?.value || '').trim();
  const topic = ($('#bkTopic')?.value || '').trim();
  const ready = Boolean(selDate && selSlot && name && email && topic);

  if (selDate && selSlot) {
    pill.textContent = ready
      ? `✓ Ready: ${fmtDate(selDate)} at ${selSlot} (30-Min Call · GMT+2)`
      : `Selected: ${fmtDate(selDate)} at ${selSlot} — fill in Name, Email & Topic below`;
  } else if (selDate) {
    pill.textContent = `${fmtDate(selDate)} — select a 30-min time slot above`;
  } else {
    pill.textContent = I18N[siteLang].bk_pick_hint;
  }
  btn.disabled = !ready;
}

['bkName', 'bkEmail', 'bkTopic'].forEach(id => {
  const el = $(`#${id}`);
  if (el) el.addEventListener('input', updateBkSummary);
});

(function initCal() {
  const nextDays = getNextAvailableDays(1);
  if (nextDays.length) {
    selDate = nextDays[0].dateKey;
    const [y, m] = selDate.split('-').map(Number);
    cYear = y; cMonth = m - 1;
  }
  renderCal(); renderSlots(); updateBkSummary();
})();

if ($('#calPrev')) $('#calPrev').addEventListener('click', () => { cMonth--; if (cMonth < 0) { cMonth = 11; cYear--; } renderCal(); });
if ($('#calNext')) $('#calNext').addEventListener('click', () => { cMonth++; if (cMonth > 11) { cMonth = 0; cYear++; } renderCal(); });

if ($('#bookingForm')) {
  $('#bookingForm').addEventListener('submit', async e => {
    e.preventDefault();
    if (!selDate || !selSlot) return;

    const name = $('#bkName').value.trim();
    const email = $('#bkEmail').value.trim();
    const topic = $('#bkTopic').value.trim();
    const confirmedDate = selDate;
    const confirmedSlot = selSlot;

    // 1. Lock slot locally
    if (!sched.bookedSlotsByDate[confirmedDate]) sched.bookedSlotsByDate[confirmedDate] = [];
    if (!sched.bookedSlotsByDate[confirmedDate].includes(confirmedSlot)) {
      sched.bookedSlotsByDate[confirmedDate].push(confirmedSlot);
    }
    saveSched();

    // 2. Prepare .ics invite for optional download
    lastConfirmedIcs = {
      content: buildIcsContent(confirmedDate, confirmedSlot, name, topic),
      dateKey: confirmedDate
    };

    // 3. Record booking locally so it is always visible & traceable
    recordBookingLocally({
      dateKey: confirmedDate,
      dateLabel: fmtDate(confirmedDate),
      timeSlot: confirmedSlot,
      name,
      email,
      topic
    });

    // 4. Dispatch email via FormSubmit
    const bkSubj = `30-Min Call Booking: ${name} (${fmtDate(confirmedDate)} · ${confirmedSlot})`;
    const bkBody = `30-Min Consulting Call\nDate: ${fmtDate(confirmedDate)}\nTime: ${confirmedSlot} (Cairo, GMT+2)\nName / Company: ${name}\nEmail: ${email}\nTopic: ${topic}`;
    const mailRes = await dispatchEmailHonest({
      _captcha: 'false',
      _template: 'table',
      _subject: bkSubj,
      'Booking Type': '30-Minute 1-on-1 Data & BI Consulting Call',
      Date: fmtDate(confirmedDate),
      'Time Slot': `${confirmedSlot} (Cairo Time, GMT+2)`,
      'Name / Company': name,
      Email: email,
      Topic: topic
    }, bkSubj, bkBody, {
      type: 'booking',
      dateKey: confirmedDate,
      dateLabel: fmtDate(confirmedDate),
      timeSlot: confirmedSlot,
      name, email, topic,
      source: 'Booking Calendar'
    });

    // 5. Show confirmation status + optional .ics button
    const bar = $('#bkConfirmedBar'), msg = $('#bkConfirmedMsg');
    if (bar && msg) {
      if (mailRes.delivered) {
        msg.innerHTML = mailRes.via === 'google'
          ? (siteLang === 'ar'
            ? `✓ تم الحجز وإضافته إلى Google Calendar وإرسال الإيميل (${fmtDate(confirmedDate)} · ${confirmedSlot})!`
            : `✓ Booked, added to Google Calendar &amp; emailed (${fmtDate(confirmedDate)} · ${confirmedSlot})!`)
          : (siteLang === 'ar'
            ? `✓ تم تسجيل الحجز (${fmtDate(confirmedDate)} · ${confirmedSlot}) وإرساله للإيميل.`
            : `✓ Reserved (${fmtDate(confirmedDate)} · ${confirmedSlot}) &amp; sent to email.`);
      } else {
        msg.innerHTML = siteLang === 'ar'
          ? `تم حفظ الميعاد محلياً (${fmtDate(confirmedDate)} · ${confirmedSlot}) — أرسل التأكيد الآن: <a href="${mailRes.mailtoHref}" style="text-decoration:underline;color:var(--gl);">إيميل ↗</a> · <a href="${mailRes.waHref}" target="_blank" rel="noopener" style="text-decoration:underline;color:var(--teal);">واتساب ↗</a>`
          : `Saved locally (${fmtDate(confirmedDate)} · ${confirmedSlot}) — send confirmation now: <a href="${mailRes.mailtoHref}" style="text-decoration:underline;color:var(--gl);">Email ↗</a> · <a href="${mailRes.waHref}" target="_blank" rel="noopener" style="text-decoration:underline;color:var(--teal);">WhatsApp ↗</a>`;
      }
      bar.style.display = 'flex';
    }

    selSlot = null;
    $('#bookingForm').reset();
    renderCal(); renderSlots(); updateBkSummary();
  });
}

if ($('#downloadIcsBtn')) {
  $('#downloadIcsBtn').addEventListener('click', () => {
    if (lastConfirmedIcs) downloadIcsFile(lastConfirmedIcs.content, lastConfirmedIcs.dateKey);
  });
}

/* ===== 8B. LOCAL BOOKINGS RECORD & HONEST EMAIL DISPATCH ===== */
const BOOKINGS_LOG_KEY = "mb_bookings_log_v22";
function loadBookingsLog() {
  try { return JSON.parse(localStorage.getItem(BOOKINGS_LOG_KEY) || "[]"); } catch (e) { return []; }
}
function recordBookingLocally(entry) {
  try {
    const list = loadBookingsLog();
    list.unshift(entry);
    localStorage.setItem(BOOKINGS_LOG_KEY, JSON.stringify(list.slice(0, 30)));
  } catch (e) {}
  renderBookingsLog();
}
function renderBookingsLog() {
  const wrap = $('#bookedLogList');
  if (!wrap) return;
  const list = loadBookingsLog();
  if (!list.length) {
    wrap.innerHTML = `<div class="bl-empty">${siteLang === 'ar' ? 'لا توجد حجوزات مسجلة بعد.' : 'No bookings recorded yet.'}</div>`;
    return;
  }
  wrap.innerHTML = list.map(b => `<div class="bl-item"><strong>${b.dateLabel} · ${b.timeSlot}</strong> — ${b.name} (${b.email})<br><span style="color:var(--muted);">${b.topic}</span></div>`).join('');
}
if ($('#clearBookingsLogBtn')) {
  $('#clearBookingsLogBtn').addEventListener('click', () => {
    try { localStorage.removeItem(BOOKINGS_LOG_KEY); } catch (e) {}
    renderBookingsLog();
  });
}
renderBookingsLog();

// Sync live bookings from Google Sheet if APPS_SCRIPT_URL is configured
async function syncLiveBookingsFromSheet() {
  if (!APPS_SCRIPT_URL) return;
  try {
    const res = await fetch(APPS_SCRIPT_URL, { method: 'GET' });
    const data = await res.json();
    if (data && data.ok && data.bookedSlotsByDate) {
      Object.entries(data.bookedSlotsByDate).forEach(([dk, slots]) => {
        if (!sched.bookedSlotsByDate[dk]) sched.bookedSlotsByDate[dk] = [];
        slots.forEach(s => {
          if (!sched.bookedSlotsByDate[dk].includes(s)) sched.bookedSlotsByDate[dk].push(s);
        });
      });
      saveSched();
      renderCal();
      renderSlots();
    }
  } catch (e) {}
}
setTimeout(syncLiveBookingsFromSheet, 600);

function buildMailtoHref(subject, bodyText) {
  return `mailto:mahmoudbasha746@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
}

function buildWhatsappHref(text) {
  return `https://wa.me/201289828638?text=${encodeURIComponent(text)}`;
}

async function dispatchEmailHonest(payloadObj, mailtoSubject, mailtoBody, appsScriptPayload = null) {
  const mailtoHref = buildMailtoHref(mailtoSubject, mailtoBody);
  const waHref = buildWhatsappHref(mailtoSubject + "\n" + mailtoBody);

  // 1. Primary: Google Apps Script (Google Sheet + Google Calendar + Gmail)
  if (APPS_SCRIPT_URL && appsScriptPayload) {
    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(appsScriptPayload)
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        return { delivered: true, via: 'google', mailtoHref, waHref };
      }
      if (data && data.conflict) {
        return { delivered: false, conflict: true, mailtoHref, waHref };
      }
    } catch (e) {}
  }

  // 2. Fallback: Original FormSubmit FormData AJAX (no CORS preflight issues)
  try {
    const fd = new FormData();
    Object.entries(payloadObj).forEach(([k, v]) => fd.append(k, String(v)));
    const res = await fetch('https://formsubmit.co/ajax/mahmoudbasha746@gmail.com', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: fd
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && String(data.success).toLowerCase() === 'true') {
      return { delivered: true, via: 'formsubmit', mailtoHref, waHref };
    }
  } catch (e) {}

  return { delivered: false, via: 'none', mailtoHref, waHref };
}

/* ===== 9. GENERAL CONTACT EMAIL FORM (DIRECT GOOGLE APPS SCRIPT -> GMAIL & SHEETS) ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const status = document.getElementById('formStatus');
    const service = document.getElementById('svcSelect').value;
    const name = document.getElementById('inpName').value.trim();
    const email = document.getElementById('inpEmail').value.trim();
    const message = document.getElementById('inpMsg').value.trim();

    btn.disabled = true;
    btn.textContent = siteLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
    status.style.display = 'none';

    const payload = JSON.stringify({
      type: 'contact',
      service,
      name,
      email,
      message
    });

    let sent = false;
    // 1. Try CORS POST to Google Apps Script (reads JSON response)
    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'cors',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: payload
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({ ok: true }));
        if (data.ok !== false) sent = true;
      }
    } catch (corsErr) {
      // 2. Google Apps Script 302 redirect CORS fallback (still executes doPost & sends Gmail!)
      try {
        await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: payload
        });
        sent = true;
      } catch (e2) {}
    }

    status.style.display = 'block';
    if (sent) {
      status.style.color = 'var(--teal)';
      status.textContent = siteLang === 'ar'
        ? '✓ تم إرسال رسالتك بنجاح إلى Gmail وحفظها! سأرد عليك قريباً.'
        : '✓ Request sent successfully to Gmail & saved! I will reply shortly.';
      const gb = document.getElementById('guideBubbleText');
      if (gb) gb.textContent = 'Done! Your request just landed in Mahmoud\'s inbox.';
      contactForm.reset();
    } else {
      const subject = `New service request (${service}) from ${name}`;
      const bodyText = `Service: ${service}\nName / Company: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      const mailtoHref = buildMailtoHref(subject, bodyText);
      const waHref = buildWhatsappHref(subject + "\n" + bodyText);
      status.style.color = 'var(--gl)';
      status.innerHTML = siteLang === 'ar'
        ? `تأكد من اتصالك بالإنترنت أو ابعت مباشرة: <a href="${mailtoHref}" style="text-decoration:underline;color:var(--teal);">إيميل ↗</a> · <a href="${waHref}" target="_blank" rel="noopener" style="text-decoration:underline;color:var(--gl);">واتساب ↗</a>`
        : `Check your connection or send directly: <a href="${mailtoHref}" style="text-decoration:underline;color:var(--teal);">Email ↗</a> · <a href="${waHref}" target="_blank" rel="noopener" style="text-decoration:underline;color:var(--gl);">WhatsApp ↗</a>`;
    }

    btn.disabled = false;
    btn.textContent = I18N[siteLang].f_send;
  });
}

/* ===== 10. FULL-CV + LIVE-CALENDAR SMART AI ASSISTANT ===== */
const chatPanel = $('#chatPanel'), chatMessages = $('#chatMessages'), chatChips = $('#chatChips');
let chatLang = 'en', chatInitialized = false, pendingChatBooking = null;

const norm = s => s.toLowerCase()
  .replace(/[\u064B-\u065F\u0670]/g, '')
  .replace(/[أإآ]/g, 'ا')
  .replace(/ة/g, 'ه')
  .replace(/ى/g, 'ي')
  .replace(/[^\w\s\u0600-\u06FF:]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const calcAge = () => {
  const n = new Date();
  let a = n.getFullYear() - CV_PROFILE.birthYear;
  if (n.getMonth() + 1 < CV_PROFILE.birthMonth || (n.getMonth() + 1 === CV_PROFILE.birthMonth && n.getDate() < CV_PROFILE.birthDay)) a--;
  return a;
};

const CHAT_UI = {
  en: {
    title: "Mahmoud's AI Guide",
    sub: "CV & Live Calendar Assistant",
    langBtn: "عربي",
    ph: "Ask nearest slot, book 2 PM, age, CV...",
    cv: "📄 CV",
    about: "👤 About",
    book: "📅 Reserve Call",
    intro: "Hi! I know Mahmoud Basha's full CV and live schedule — ask me for the nearest available slot, book a call directly here, or ask about his background, age, experience, and certifications.",
    voice: "Good day. Analytics interface online. Welcome to Mahmoud Basha's portfolio. Ask me about available consulting slots or his experience.",
    chips: [
      { l: "Nearest Free Slot?", q: "What is the nearest available slot?" },
      { l: "Book Tomorrow 2 PM", q: "Book a call tomorrow at 2 PM" },
      { l: "Where is he from?", q: "Where is Mahmoud from and how old is he?" },
      { l: "Experience & Certs", q: "What is his experience and certifications?" }
    ],
    offTopic: "I'm strictly focused on <strong>Mahmoud Basha's CV, analytics work, and live consultation booking</strong>. Ask me for the nearest available slot, book a call, or ask about his experience and skills!"
  },
  ar: {
    title: "مساعد محمود باشا الذكي",
    sub: "حافظ الـ CV ومربوط بالكالندر الحي",
    langBtn: "EN",
    ph: "اسأل عن أقرب ميعاد فاضي، احجز الساعة 2، أو الـ CV...",
    cv: "📄 الـ CV",
    about: "👤 عن محمود",
    book: "📅 احجز كول",
    intro: "أهلاً بك! أنا حافظ كل الـ CV بتاع محمود باشا ومربوط بالكالندر الحي — تقدر تسألني عن أقرب ميعاد فاضي، أو تحجز ميعاد مباشرة من هنا، أو تسأل عن خبراته وشهاداته.",
    voice: "أهلاً بك. تم تفعيل المساعد الذكي لبورتفوليو محمود باشا. تقدر تسألني عن أقرب ميعاد متاح أو خبراته.",
    chips: [
      { l: "أقرب ميعاد فاضي؟", q: "ايه اقرب معاد فاضي؟" },
      { l: "احجز بكرة الساعة 2", q: "احجز معاد بكرة الساعة 2" },
      { l: "هو منين وعمره كام؟", q: "هو منين وعمره قد ايه؟" },
      { l: "الخبرات والشهادات", q: "ايه خبراته وشهاداته؟" }
    ],
    offTopic: "أنا مخصص للإجابة عن <strong>محمود باشا، الـ CV بتاعه، وحجز المواعيد المتاحة</strong> فقط. اسألني عن أقرب ميعاد فاضي أو احجز ميعاد مباشر!"
  }
};

function appendChat(html, who = 'bot') {
  const d = document.createElement('div');
  d.className = `chat-msg ${who}`;
  d.innerHTML = html;
  chatMessages.appendChild(d);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

window.pickChatSlot = function(dateKey, slot) {
  pendingChatBooking = { dateKey, slot };
  const lang = chatLang;
  appendChat(lang === 'ar'
    ? `ممتاز! اخترت يوم <strong>${fmtDate(dateKey)}</strong> الساعة <strong>${slot}</strong>.<br>اكتب <strong>اسمك (أو اسم الشركة) وإيميلك</strong> في رسالة واحدة لتأكيد الحجز فوراً (مثال: <em>أحمد حسن - ahmed@company.com</em>).`
    : `Great! Selected <strong>${fmtDate(dateKey)}</strong> at <strong>${slot}</strong>.<br>Reply with your <strong>Name/Company and Email</strong> to confirm immediately (e.g., <em>Ahmed Hassan - ahmed@company.com</em>).`, 'bot');
};

function resolveRequestedDate(q) {
  const dt = new Date(today);
  if (/(tomorrow|بكره|غدا)/.test(q)) {
    dt.setDate(today.getDate() + 1);
    return toKey(dt.getFullYear(), dt.getMonth(), dt.getDate());
  }
  const dayMap = [
    { idx: 0, keys: ['sunday', 'sun', 'الاحد', 'حد'] },
    { idx: 1, keys: ['monday', 'mon', 'الاثنين', 'اتنين'] },
    { idx: 2, keys: ['tuesday', 'tue', 'الثلاثاء', 'تلات'] },
    { idx: 3, keys: ['wednesday', 'wed', 'الاربعاء', 'اربع'] },
    { idx: 4, keys: ['thursday', 'thu', 'الخميس', 'خميس'] },
    { idx: 5, keys: ['friday', 'fri', 'الجمعه', 'جمعه'] },
    { idx: 6, keys: ['saturday', 'sat', 'السبت', 'سبت'] }
  ];
  for (const d of dayMap) {
    if (d.keys.some(k => q.includes(k))) {
      for (let i = 1; i <= 14; i++) {
        const cand = new Date(today);
        cand.setDate(today.getDate() + i);
        if (cand.getDay() === d.idx) return toKey(cand.getFullYear(), cand.getMonth(), cand.getDate());
      }
    }
  }
  const upcoming = getNextAvailableDays(1);
  return upcoming.length ? upcoming[0].dateKey : null;
}

function getAiReply(raw) {
  const q = norm(raw);
  const lang = /[\u0600-\u06FF]/.test(raw) ? 'ar' : chatLang;
  const has = l => l.some(k => q.includes(norm(k)));

  // Step 2 of in-chat booking: capture Name & Email -> One-click confirm + .ics download!
  if (pendingChatBooking) {
    const emailMatch = raw.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    if (emailMatch) {
      const email = emailMatch[0];
      const namePart = raw.replace(email, '').replace(/[-–|,]/g, ' ').trim() || 'Portfolio Guest';
      const { dateKey, slot } = pendingChatBooking;
      pendingChatBooking = null;

      if (isSlotBlocked(dateKey, slot)) {
        const avail = getOpenSlotsForDate(dateKey);
        return lang === 'ar'
          ? `عذراً، ميعاد <strong>${slot}</strong> اتقفل للتو. المواعيد المتاحة في نفس اليوم: ${avail.slice(0, 5).map(s => `<button type="button" class="chat-slot-pick" onclick="pickChatSlot('${dateKey}','${s}')">${s}</button>`).join('')}`
          : `Sorry, <strong>${slot}</strong> was just taken. Available slots that day: ${avail.slice(0, 5).map(s => `<button type="button" class="chat-slot-pick" onclick="pickChatSlot('${dateKey}','${s}')">${s}</button>`).join('')}`;
      }

      if (!sched.bookedSlotsByDate[dateKey]) sched.bookedSlotsByDate[dateKey] = [];
      sched.bookedSlotsByDate[dateKey].push(slot);
      saveSched();
      renderCal(); renderSlots();

      lastConfirmedIcs = {
        content: buildIcsContent(dateKey, slot, namePart, '30-Min Consultation via AI Guide'),
        dateKey
      };

      recordBookingLocally({
        dateKey,
        dateLabel: fmtDate(dateKey),
        timeSlot: slot,
        name: namePart,
        email,
        topic: '30-Min Consultation via AI Chat'
      });

      const aiSubj = `30-Min Call Booking (AI Chat): ${namePart} (${fmtDate(dateKey)} · ${slot})`;
      const aiBody = `30-Min Consulting Call\nDate: ${fmtDate(dateKey)}\nTime: ${slot} (Cairo, GMT+2)\nName / Company: ${namePart}\nEmail: ${email}\nSource: AI Assistant`;
      const mailtoLink = buildMailtoHref(aiSubj, aiBody);
      const waLink = buildWhatsappHref(aiSubj + "\n" + aiBody);

      dispatchEmailHonest({
        _captcha: 'false',
        _template: 'table',
        _subject: aiSubj,
        Date: fmtDate(dateKey),
        'Time Slot': `${slot} (Cairo Time, GMT+2)`,
        'Name / Company': namePart,
        Email: email,
        Source: 'AI Portfolio Assistant'
      }, aiSubj, aiBody, {
        type: 'booking',
        dateKey,
        dateLabel: fmtDate(dateKey),
        timeSlot: slot,
        name: namePart,
        email,
        topic: '30-Min Consultation via AI Chat',
        source: 'AI Assistant'
      });

      return lang === 'ar'
        ? `✅ <strong>تم تسجيل حجزك!</strong><br>• التاريخ: <strong>${fmtDate(dateKey)}</strong><br>• الساعة: <strong>${slot}</strong> (توقيت القاهرة)<br>• الاسم: ${namePart}<br><div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="downloadIcsFile(lastConfirmedIcs.content, '${dateKey}')">⬇ دعوة (.ics)</button><a class="chat-slot-pick" href="${mailtoLink}" style="text-decoration:none;">✉ إيميل</a><a class="chat-slot-pick" href="${waLink}" target="_blank" rel="noopener" style="text-decoration:none;">💬 واتساب</a></div>`
        : `✅ <strong>Booking Recorded!</strong><br>• Date: <strong>${fmtDate(dateKey)}</strong><br>• Time: <strong>${slot}</strong> (Cairo, GMT+2)<br>• Name: ${namePart}<br><div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="downloadIcsFile(lastConfirmedIcs.content, '${dateKey}')">⬇ .ics Invite</button><a class="chat-slot-pick" href="${mailtoLink}" style="text-decoration:none;">✉ Email</a><a class="chat-slot-pick" href="${waLink}" target="_blank" rel="noopener" style="text-decoration:none;">💬 WhatsApp</a></div>`;
    } else if (!has(['cancel', 'الغاء', 'الغي'])) {
      return lang === 'ar'
        ? `من فضلك اكتب <strong>إيميلك</strong> مع اسمك لتأكيد ميعاد <strong>${fmtDate(pendingChatBooking.dateKey)} (${pendingChatBooking.slot})</strong>، أو اكتب "إلغاء".`
        : `Please include your <strong>email address</strong> along with your name to confirm <strong>${fmtDate(pendingChatBooking.dateKey)} (${pendingChatBooking.slot})</strong>, or type "cancel".`;
    } else {
      pendingChatBooking = null;
      return lang === 'ar' ? 'تم إلغاء الحجز.' : 'Booking cancelled.';
    }
  }

  // Live Cal.com Calendar Booking & Nearest Available Slot
  if (has(['nearest', 'next available', 'earliest', 'free slot', 'available slot', 'open slot', 'when are you free', 'book', 'reserve', 'schedule', 'appointment', 'اقرب معاد', 'اقرب ميعاد', 'معاد فاضي', 'ميعاد فاضي', 'مواعيد فاضيه', 'مواعيد متاحه', 'امتي فاضي', 'متاح امتي', 'احجز', 'حجز', 'عايز معاد', 'عايز ميعاد', 'مكالمه', 'كول'])) {
    return lang === 'ar'
      ? `كالندر محمود مربوط مباشرة بـ <strong>Google Calendar &amp; Google Meet</strong> عبر Cal.com عشان تشوف المواعيد الفاضية لحظياً وتحجز بضغطة واحدة:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="openBookingModal()">📅 فتح كالندر الحجز المباشر</button><a class="chat-slot-pick" href="${CAL_DIRECT_URL}" target="_blank" rel="noopener" style="text-decoration:none;">رابط Cal.com ↗</a></div>`
      : `Mahmoud's schedule is synced live with <strong>Google Calendar &amp; Google Meet</strong> via Cal.com so you can see real-time openings and book instantly:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="openBookingModal()">📅 Open Live Calendar</button><a class="chat-slot-pick" href="${CAL_DIRECT_URL}" target="_blank" rel="noopener" style="text-decoration:none;">Cal.com Direct ↗</a></div>`;
  }

  // Greeting
  if (has(['hi', 'hello', 'hey', 'salam', 'اهلا', 'السلام', 'ازيك', 'مرحبا']) && q.split(' ').length <= 4) {
    return lang === 'ar'
      ? "أهلاً بك! 👋 اسألني عن أقرب ميعاد فاضي، احجز كول، أو اسأل عن أي تفصيلة في الـ CV."
      : "Hello! 👋 Ask me for the nearest available slot, book a call, or ask anything from Mahmoud's CV.";
  }

  const out = [];
  if (has(['منين', 'من فين', 'بلده', 'جنسيه', 'مصري', 'مصر', 'عايش', 'ساكن', 'مقيم', 'عنوان', 'القاهره', 'عين شمس', 'where is he from', 'from where', 'nationality', 'egypt', 'cairo', 'location', 'live', 'based'])) {
    out.push(lang === 'ar'
      ? `<strong>الموقع والجنسية:</strong> محمود <strong>${CV_PROFILE.nationalityAr}</strong>، مقيم في <strong>${CV_PROFILE.locationAr}</strong> وتخرّج من جامعة طنطا.`
      : `<strong>Location & Origin:</strong> Mahmoud is <strong>${CV_PROFILE.nationalityEn}</strong>, based in <strong>${CV_PROFILE.locationEn}</strong> (Tanta University graduate).`);
  }
  if (has(['age', 'old', 'born', 'birth', 'عمر', 'سن', 'مولود', 'مواليد'])) {
    out.push(lang === 'ar'
      ? `<strong>العمر:</strong> مولود في <strong>21 مايو ${CV_PROFILE.birthYear}</strong> (عمره حالياً <strong>${calcAge()} سنة</strong>).`
      : `<strong>Age:</strong> Born <strong>May 21, ${CV_PROFILE.birthYear}</strong> (currently <strong>${calcAge()} years old</strong>).`);
  }
  if (has(['plansee', 'بلان سي'])) {
    out.push(lang === 'ar'
      ? `<strong>PLANSEE:</strong> يعمل حالياً كـ <strong>Lead Data Analyst</strong> (من 01/2026) بعد ترقيته من <strong>Senior Data Analyst</strong> (03/2025 – 12/2025)؛ أسّس قسم التحليل ويقود فريق المحللين ولوحات الإدارة العليا.`
      : `<strong>PLANSEE:</strong> Currently <strong>Lead Data Analyst</strong> (01/2026 – Present), promoted from <strong>Senior Data Analyst</strong> (03/2025 – 12/2025); built the analytics function and leads BI & KPI systems.`);
  }
  if (has(['emprator', 'elemprator', 'الامبراطور'])) {
    out.push(lang === 'ar'
      ? `<strong>ELEMPRATOR (12/2023 – 01/2025):</strong> Data Analyst في إدارة المبيعات؛ تحليل المبيعات والتنبؤ بالطلب.`
      : `<strong>ELEMPRATOR (12/2023 – 01/2025):</strong> Data Analyst in Sales Management — sales analytics & demand forecasting.`);
  }
  if (has(['data chart', 'instructor', 'داتا شارت', 'محاضر'])) {
    out.push(lang === 'ar'
      ? `<strong>Data Chart (02/2024 – الآن):</strong> محاضر تحليل بيانات (SQL, Excel, Power BI, Statistics).`
      : `<strong>Data Chart (02/2024 – Present):</strong> Data Analyst Instructor teaching SQL, Excel, Power BI & Statistics.`);
  }
  if (has(['experience', 'years', 'freelance', 'work', 'job', 'خبره', 'خبرات', 'سنين', 'فريلانس', 'شغل']) && !has(['plansee', 'emprator', 'data chart'])) {
    out.push(lang === 'ar'
      ? `<strong>الخبرات:</strong> أكثر من <strong>${CV_PROFILE.freelanceYears} سنوات فريلانس واستشارات</strong>، بجانب قيادته للتحليل في <strong>PLANSEE</strong> (Lead Data Analyst)، وتدريسه في <strong>Data Chart</strong>، وعمله في <strong>ELEMPRATOR</strong>.`
      : `<strong>Experience:</strong> <strong>${CV_PROFILE.freelanceYears}+ years</strong> of Freelance & BI Consulting alongside leading analytics at <strong>PLANSEE</strong>, instructing at <strong>Data Chart</strong>, and sales analytics at <strong>ELEMPRATOR</strong>.`);
  }
  if (has(['education', 'university', 'tanta', 'degree', 'تعليم', 'جامعه', 'طنطا', 'احصاء'])) {
    out.push(lang === 'ar' ? `<strong>التعليم:</strong> ${CV_PROFILE.educationAr}.` : `<strong>Education:</strong> ${CV_PROFILE.educationEn}.`);
  }
  if (has(['cert', 'course', 'cisco', 'stanford', 'ibm', 'itida', 'amcham', 'شهاده', 'شهادات', 'كورس', 'كورسات'])) {
    out.push((lang === 'ar' ? '<strong>الشهادات:</strong><br>' : '<strong>Certifications:</strong><br>') + CV_PROFILE.certifications.map(c => `• ${c.name} (${c.date})`).join('<br>'));
  }
  if (has(['skill', 'tool', 'power bi', 'dax', 'sql', 'python', 'excel', 'مهاره', 'مهارات', 'ادوات', 'باور', 'بايثون'])) {
    out.push((lang === 'ar' ? '<strong>المهارات:</strong> ' : '<strong>Skills:</strong> ') + CV_PROFILE.skills.join(' · '));
  }
  if (has(['cv', 'resume', 'pdf', 'download', 'سي في', 'تحميل'])) {
    out.push(lang === 'ar'
      ? `<a href='Mahmoud Basha.pdf' download='Mahmoud Basha - CV.pdf'><strong>تحميل CV محمود باشا (PDF) ↓</strong></a>`
      : `<a href='Mahmoud Basha.pdf' download='Mahmoud Basha - CV.pdf'><strong>Download Mahmoud Basha CV (PDF) ↓</strong></a>`);
  }
  if (has(['contact', 'email', 'phone', 'whatsapp', 'linkedin', 'تواصل', 'ايميل', 'رقم', 'واتساب'])) {
    out.push(`• Email: <a href='mailto:${CV_PROFILE.email}'>${CV_PROFILE.email}</a><br>• WhatsApp: <a href='${CV_PROFILE.whatsapp}' target='_blank'>${CV_PROFILE.phone}</a>`);
  }

  return out.length ? out.join('<br><br>') : CHAT_UI[lang].offTopic;
}

function renderChatUI(reset = false) {
  const d = CHAT_UI[chatLang];
  chatPanel.classList.toggle('rtl', chatLang === 'ar');
  $('#chatTitle').textContent = d.title;
  $('#chatSub').textContent = d.sub;
  $('#chatLangBtn').textContent = d.langBtn;
  $('#chatInput').placeholder = d.ph;
  $('#chatCvBtn').textContent = d.cv;
  $('#chatAboutBtn').textContent = d.about;
  $('#chatBookBtn').textContent = d.book;
  chatChips.innerHTML = '';
  d.chips.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chat-chip';
    b.textContent = c.l;
    b.addEventListener('click', () => handleAsk(c.q));
    chatChips.appendChild(b);
  });
  if (reset) { chatMessages.innerHTML = ''; appendChat(d.intro, 'bot'); }
}

function handleAsk(t) {
  const tr = t.trim();
  if (!tr) return;
  appendChat(tr.replace(/</g, '&lt;'), 'user');
  setTimeout(() => appendChat(getAiReply(tr), 'bot'), 200);
}

if ($('#chatForm')) $('#chatForm').addEventListener('submit', e => { e.preventDefault(); handleAsk($('#chatInput').value); $('#chatInput').value = ''; });
if ($('#chatLangBtn')) $('#chatLangBtn').addEventListener('click', () => {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  chatLang = chatLang === 'en' ? 'ar' : 'en';
  renderChatUI(true);
});
if ($('#guideBubbleClose')) $('#guideBubbleClose').addEventListener('click', () => $('#guideBubbleWrap').classList.add('hidden'));
if ($('#chatCloseBtn')) $('#chatCloseBtn').addEventListener('click', () => {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  chatPanel.classList.remove('open');
});
if ($('#guideOrbBtn')) $('#guideOrbBtn').addEventListener('click', () => {
  if (!chatInitialized) { renderChatUI(true); chatInitialized = true; }
  const open = chatPanel.classList.toggle('open');
  if (open && $('#guideBubbleWrap')) $('#guideBubbleWrap').classList.add('hidden');
});
if ($('#chatAboutBtn')) $('#chatAboutBtn').addEventListener('click', () => { chatPanel.classList.remove('open'); openModal('#aboutModal'); });
if ($('#chatBookBtn')) $('#chatBookBtn').addEventListener('click', () => openBookingModal());

if ($('#chatVoiceBtn')) {
  $('#chatVoiceBtn').addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      $('#chatVoiceBtn').classList.remove('speaking');
      return;
    }
    const u = new SpeechSynthesisUtterance(CHAT_UI[chatLang].voice);
    u.lang = chatLang === 'ar' ? 'ar-EG' : 'en-GB';
    u.pitch = 0.88;
    u.rate = 0.96;
    u.onstart = () => $('#chatVoiceBtn').classList.add('speaking');
    u.onend = () => $('#chatVoiceBtn').classList.remove('speaking');
    speechSynthesis.speak(u);
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    ['#labModal', '#aboutModal', '#bookingModal', '#keyPromptModal', '#managerModal', '#fsModal'].forEach(closeModal);
    startCfAuto();
  }
});

// Create final clean ZIP package for GitHub
