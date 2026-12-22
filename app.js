/* ==========================================================================
   Mahmoud Basha | Lead Data Analyst & BI Consultant — Liquid Glass v30
   10 Filterable Projects + Bilingual Case Studies + 60fps RTL Scrollytelling
   + Interactive What-If Lab + Cal.com Live Sync + Bilingual AI Guide
   ========================================================================== */

/* ===== 0. FULL CV PROFILE & INTEGRATIONS ===== */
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
  linkedin: "https://www.linkedin.com/in/mahmoud-basha36",
  github: "https://github.com/Mbasha36",
  freelanceYears: 8,
  educationEn: "BSc in Statistics, Faculty of Science, Tanta University (09/2018 – 07/2022)",
  educationAr: "بكالوريوس علوم – قسم الإحصاء، جامعة طنطا (سبتمبر 2018 – يوليو 2022)",
  languagesEn: "Arabic (Native) & English (Professional)",
  languagesAr: "العربية (اللغة الأم) والإنجليزية (مستوى احترافي)",
  skills: [
    "Power BI", "DAX", "Power Query", "SQL (PostgreSQL)", "Excel (Power Pivot)", "Google Sheets (Apps Script)",
    "Python (Pandas · Scikit-Learn)", "Data Modeling", "KPI Design", "Business Analytics (IIBA CBDA)",
    "Performance Management", "Demand Forecasting", "Team Leadership (5 Analysts)", "Stakeholder Management"
  ],
  certifications: [
    { name: "Data Analytics for Business Professionals (CBDA) – IIBA", date: "12/2026" },
    { name: "Associate Data Scientist – DataCamp (ID: DSA0012064308883)", date: "12/2026" },
    { name: "Associate Data Analyst – DataCamp (ID: DAA0018961161240)", date: "12/2026" },
    { name: "SQL Associate – DataCamp", date: "11/2026" },
    { name: "Data Analysis – CISCO", date: "03/2025" },
    { name: "Machine Learning – Stanford Online", date: "06/2024" },
    { name: "Data Analysis – IBM", date: "05/2024" },
    { name: "AI & Machine Learning – Ministry of Youth and Sports", date: "09/2022" },
    { name: "Statistics & Spreadsheet (ITIDA) · Marketing & QC (AmCham Egypt)", date: "2021–2022" }
  ]
};

const CAL_LINK_SLUG = "mahmoud-basha-qrzioe/30min";
const CAL_DIRECT_URL = "https://cal.com/mahmoud-basha-qrzioe/30min";
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxAGPRF-Z3ax7bF7hmTz_lblbsdfKGLaAAmWUmBW4IuqmEuxKuYwn4q2N0V0z1ABaM9/exec";

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const escapeHtml = s => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

/* ===== 1. INTRO & SMART IMAGE RESOLVER ===== */
function closeIntro() {
  const el = $('#intro-screen');
  if (el) {
    el.classList.add('done');
    el.setAttribute('aria-hidden', 'true');
  }
  try { sessionStorage.setItem('mb_intro_seen', '1'); } catch (e) {}
}

try {
  if (sessionStorage.getItem('mb_intro_seen') === '1') {
    closeIntro();
  } else {
    setTimeout(closeIntro, 850);
  }
} catch (e) {
  setTimeout(closeIntro, 850);
}
if ($('#skipIntroBtn')) $('#skipIntroBtn').addEventListener('click', closeIntro);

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
let activeCaseStudyIdx = null;

const I18N = {
  en: {
    nav_lab: "⚡ Interactive Data Lab",
    nav_top: "01 · Top",
    nav_approach: "02 · Approach",
    nav_projects: "03 · Projects (10)",
    nav_impact: "04 · Impact",
    nav_exp: "05 · Experience",
    nav_certs: "06 · Certifications",
    nav_contact: "07 · Contact",
    nav_about: "ABOUT",
    hero_tag: "Lead Data Analyst · Cairo",
    hero_h1_a: "Data that gets",
    hero_h1_b: "decisions",
    hero_h1_c: "made.",
    hero_sub: "I turn scattered operational records into executive Power BI systems, predictive forecasts, and automated workflows that drive confident leadership calls.",
    hero_m1: "8+ Years BI & Consulting",
    hero_m2: "Power BI · DAX · SQL · Python",
    hero_cta_book: "Reserve a 30-min call →",
    hero_cta_proj: "Explore Systems ↓",
    hero_cta_cv: "CV (PDF) ↓",
    arc_name: "Mahmoud Basha",
    arc_role: "Lead Data Analyst",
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
    pf_all: "All Systems (10)",
    pf_ent: "Enterprise BI (4)",
    pf_exp: "Retail & Exploratory (6)",
    cat_enterprise: "Enterprise BI",
    cat_exploratory: "Retail & Exploratory",
    proj_case_btn: "View Case Study ↗",
    stat_1: "Projects & Dashboards",
    stat_2_val: "All",
    stat_2: "Industries · Partnered with 25+ companies across diverse fields",
    stat_3: "Years in BI & Freelance",
    ind_tag: "Industries & Domains · 25+ Companies",
    ind_1: "Architecture & Engineering",
    ind_2: "Finance & Receivables",
    ind_3: "E-Commerce & Retail",
    ind_4: "Performance Marketing",
    ind_5: "Sales & Commercial Ops",
    ind_6: "Supply Chain & Inventory",
    tl_title: "From learning the tools to leading with them.",
    tl_r1_t: "Lead Data Analyst",
    tl_r1_m: "PLANSEE · Apr 2026 → Present",
    role_1: "Lead, mentor, and upskill a team of 5 analysts while architecting centralized Power BI ecosystems and automated pipelines that cut reporting cycle time by 40%+.",
    tl_r2_t: "Senior Data Analyst",
    tl_r2_m: "PLANSEE · Apr 2025 – Mar 2026",
    role_2: "Built unified Power BI &amp; Power Query models consolidating 5+ manual reports into one centralized command center — cutting reporting time by 40%+ across KPIs and collections.",
    tl_r3_t: "Data Analyst Instructor",
    tl_r3_m: "Data Chart · Feb 2024 → Present",
    role_3: "Delivered practical training in SQL, Excel, Power BI, Statistics, and Data Analysis while mentoring analysts through end-to-end business case studies and dashboard storytelling.",
    tl_r4_t: "Data Analyst — Sales &amp; Commercial",
    tl_r4_m: "Embrator (Sammakia Bros. Co.) · Dec 2023 – Jan 2025",
    role_4: "Delivered executive Power BI &amp; Excel sales reporting and demand forecasts that helped expand company exports by 20% and streamlined logistics workflows to cut costs by 15%.",
    tl_r5_t: "Remote Data Analyst &amp; BI Specialist",
    tl_r5_m: "Independent Consultant · 2019 → Present",
    role_5: "Partnered remotely with 25+ companies globally to deliver 150+ Power BI dashboards, PostgreSQL reporting layers, financial models, and automated analytics pipelines.",
    cert_tag: "Licenses &amp; Certifications",
    cert_title: "Backed by accredited foundations.",
    cert_sub: "Verified industry credentials across business analytics (CBDA), data science, SQL, machine learning, and enterprise BI.",
    cert_n1_t: "Data Analytics for Business Professionals",
    cert_n1_d: "Business data analytics governance, stakeholder KPI alignment, and value-driven commercial analysis.",
    cert_n2_t: "Associate Data Scientist",
    cert_n2_d: "Supervised machine learning, Scikit-Learn modeling, feature validation, and statistical evaluation (ID: DSA0012064308883).",
    cert_n3_t: "Associate Data Analyst",
    cert_n3_d: "End-to-end data analysis, SQL querying, data validation, and executive reporting (ID: DAA0018961161240).",
    cert_n4_t: "SQL Associate",
    cert_n4_d: "Relational data modeling, CTEs, window functions, and production analytical SQL pipelines.",
    cert_1_t: "Data Analysis",
    cert_1_d: "Enterprise analytics workflows, data preparation, and business insight delivery.",
    cert_2_t: "Machine Learning",
    cert_2_d: "Supervised &amp; unsupervised learning, predictive modeling, and statistical optimization.",
    cert_3_t: "Data Analysis",
    cert_3_d: "End-to-end exploratory analysis, Python &amp; SQL pipelines, and executive visual storytelling.",
    cert_4_org: "Ministry of Youth &amp; Sports",
    cert_4_t: "AI &amp; Machine Learning",
    cert_4_d: "Applied artificial intelligence foundations and practical predictive model building.",
    cert_5_t: "Statistics, Spreadsheets &amp; Quality Control",
    cert_5_d: "Statistical inference, advanced spreadsheet automation (ITIDA), and commercial marketing &amp; KPI quality governance (AmCham Egypt).",
    ct_tag: "Your Turn",
    ct_title: "Let's turn your numbers into a clear plan.",
    ct_sub: "Book a focused 30-minute 1-on-1 consulting call or send your project challenge directly below.",
    rb_badge: "1-on-1 Advisory · 30 Min",
    rb_title: "Reserve a 30-minute consulting call",
    rb_desc: "Pick an open date and 30-minute time slot synced live with Google Calendar & Meet.",
    rb_btn: "Reserve a 30-min call →",
    f_service: "What do you need?",
    opt_pbi: "Power BI Models & Reports",
    opt_kpi: "KPI Frameworks & Tracking",
    opt_sales: "Sales Analysis & Forecasting",
    opt_auto: "Automation & Internal Tools",
    opt_cons: "1-on-1 Data & BI Consulting",
    f_name: "Your Name / Company",
    f_email: "Email Address",
    f_msg: "Tell me about your data challenge",
    ph_name: "e.g. Ahmed Hassan",
    ph_email: "name@company.com",
    ph_msg: "Brief overview of your goals, tools, or timeline...",
    f_send: "Send Request →",
    footer_note: "© 2026 Mahmoud Basha · Lead Data Analyst",
    lab_title: "Interactive Data Analyst Lab",
    lab_tab_sim: "What-If Forecast",
    lab_tab_dax: "DAX Engine",
    lab_tab_sql: "SQL Pipeline",
    lab_k1: "Proj. Revenue",
    lab_k2: "Net Profit",
    lab_k3: "vs. Target",
    lab_s1: "Growth Acceleration",
    lab_s2: "Target Operating Margin",
    lab_copy: "Copy",
    lab_copied: "Copied!",
    ab_tag: "About Me",
    ab_title: "I connect the numbers to the people who act on them.",
    ab_p1: "I'm <strong>Mahmoud Fathi Ismael Basha</strong>, based in <strong>Ain Shams, Cairo, Egypt</strong> — a Lead Data Analyst with a BSc in <strong>Statistics</strong> from the <strong>Faculty of Science, Tanta University</strong> (2018–2022), backed by <strong>8+ years</strong> of freelance analytics &amp; consulting experience.",
    ab_p2: "I lead analytics at <strong>PLANSEE Design Studio</strong>, building the semantic models, KPI frameworks, and executive dashboards leadership uses to run projects, teams, marketing, and cash.",
    ab_cv: "Download CV (PDF) ↓",
    cs_chal: "01 · Business Challenge",
    cs_arch: "02 · Technical Architecture",
    cs_imp: "03 · Measurable Impact",
    ai_head: "● MAHMOUD'S AI GUIDE",
    ai_pill: "Ask AI ✦",
    ai_bubble: "Hi! Paste a job description to check match %, describe a project need, or ask anything from Mahmoud's CV."
  },
  ar: {
    nav_lab: "⚡ مختبر البيانات التفاعلي",
    nav_top: "01 · البداية",
    nav_approach: "02 · منهجية العمل",
    nav_projects: "03 · المشاريع (10)",
    nav_impact: "04 · الإنجازات",
    nav_exp: "05 · الخبرات",
    nav_certs: "06 · الشهادات",
    nav_contact: "07 · تواصل",
    nav_about: "عن محمود",
    hero_tag: "قائد تحليل البيانات · القاهرة",
    hero_h1_a: "بيانات تصنع",
    hero_h1_b: "قرارات",
    hero_h1_c: "حاسمة.",
    hero_sub: "أحوّل البيانات التشغيلية المعقدة إلى أنظمة Power BI تنفيذية، ونماذج تنبؤ، وتقارير مؤتمتة تساعد الإدارة على اتخاذ قرارات واثقة.",
    hero_m1: "أكثر من 8 سنوات خبرة واستشارات",
    hero_m2: "Power BI · DAX · SQL · Python",
    hero_cta_book: "احجز مكالمة 30 دقيقة ←",
    hero_cta_proj: "استعرض المشاريع ↓",
    hero_cta_cv: "تحميل الـ CV ↓",
    arc_name: "محمود باشا",
    arc_role: "قائد تحليل البيانات",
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
    pf_all: "كل المشاريع (10)",
    pf_ent: "أنظمة مؤسسية (4)",
    pf_exp: "تجزئة واستكشافية (6)",
    cat_enterprise: "نظام مؤسسي",
    cat_exploratory: "تحليل تجزئة واستكشافي",
    proj_case_btn: "تفاصيل المشروع ↗",
    stat_1: "مشروع ولوحة تحكم",
    stat_2_val: "كل",
    stat_2: "التخصصات · شراكة مع أكثر من 25 شركة في مجالات متنوعة",
    stat_3: "سنوات في BI والفريلانس",
    ind_tag: "القطاعات والمجالات · أكثر من 25 شركة",
    ind_1: "الهندسة والتصميم الداخلي",
    ind_2: "المالية والتحصيل والمديونيات",
    ind_3: "التجارة الإلكترونية والتجزئة",
    ind_4: "التسويق الرقمي والإعلانات",
    ind_5: "المبيعات والعمليات التجارية",
    ind_6: "سلاسل الإمداد والمخزون",
    tl_title: "من إتقان الأدوات إلى القيادة بها.",
    tl_r1_t: "قائد فريق تحليل البيانات (Lead Data Analyst)",
    tl_r1_m: "PLANSEE · أبريل 2026 ← الآن",
    role_1: "قيادة وتوجيه فريق من 5 محللي بيانات، وبناء منظومات Power BI المركزية وأتمتة خطوط التقارير لتقليل وقت إعداد التقارير بنسبة تزيد عن 40%.",
    tl_r2_t: "محلل بيانات أول (Senior Data Analyst)",
    tl_r2_m: "PLANSEE · أبريل 2025 – مارس 2026",
    role_2: "تطوير نماذج Power BI و Power Query موحدة دمجت أكثر من 5 تقارير يدوية في مركز قيادة واحد، مما خفّض وقت التقارير بأكثر من 40% عبر الـ KPIs والتحصيلات.",
    tl_r3_t: "محاضر تحليل بيانات (Data Analyst Instructor)",
    tl_r3_m: "Data Chart · فبراير 2024 ← الآن",
    role_3: "تقديم تدريب عملي في SQL و Excel و Power BI والإحصاء وتحليل البيانات، وتوجيه المحللين في تنفيذ دراسات حالة تجارية وسرد القصص بالبيانات.",
    tl_r4_t: "محلل بيانات — المبيعات والتجارة",
    tl_r4_m: "Embrator (سماقية إخوان) · ديسمبر 2023 – يناير 2025",
    role_4: "تطوير تقارير Power BI و Excel للمبيعات والتنبؤ بالطلب، مما ساهم في نمو صادرات الشركة بنسبة 20% وتحسين عمليات اللوجستيات وتخفيض تكلفتها بنسبة 15%.",
    tl_r5_t: "محلل بيانات ومستشار BI عن بُعد",
    tl_r5_m: "استشاري مستقل · 2019 ← الآن",
    role_5: "شراكة عن بُعد مع أكثر من 25 شركة عالمياً لتنفيذ +150 لوحة Power BI وطبقات تقارير PostgreSQL ونماذج مالية وخطوط تحليلات مؤتمتة.",
    cert_tag: "الشهادات والاعتمادات الدولية",
    cert_title: "أساس علمي واعتمادات دولية.",
    cert_sub: "شهادات مهنية معتمدة في تحليل بيانات الأعمال (CBDA)، علم البيانات، SQL، تعلم الآلة، وذكاء الأعمال.",
    cert_n1_t: "تحليل البيانات لمحترفي الأعمال (CBDA)",
    cert_n1_d: "حوكمة تحليلات الأعمال، ربط مؤشرات الأداء بأهداف الإدارة، والتحليل التجاري المبني على القيمة.",
    cert_n2_t: "عالم بيانات مشارك (Associate Data Scientist)",
    cert_n2_d: "تعلم الآلة الخاضع للإشراف، النمذجة بـ Scikit-Learn، والتحقق الإحصائي (ID: DSA0012064308883).",
    cert_n3_t: "محلل بيانات مشارك (Associate Data Analyst)",
    cert_n3_d: "تحليل البيانات المتكامل، استعلامات SQL، التحقق من جودة البيانات، والتقارير التنفيذية (ID: DAA0018961161240).",
    cert_n4_t: "أخصائي SQL مشارك (SQL Associate)",
    cert_n4_d: "النمذجة العلائقية، استعلامات CTEs، دوال النوافذ، وخطوط تحليل SQL الإنتاجية.",
    cert_1_t: "تحليل البيانات (Data Analysis)",
    cert_1_d: "منهجيات التحليل المؤسسي وتجهيز البيانات وتقديم رؤى تدعم القرار.",
    cert_2_t: "تعلم الآلة (Machine Learning)",
    cert_2_d: "نماذج التعلم الخاضع وغير الخاضع للإشراف والتنبؤ الإحصائي والتحسين.",
    cert_3_t: "تحليل البيانات (Data Analysis)",
    cert_3_d: "التحليل الاستكشافي وبناء خطوط Python و SQL وسرد القصص بالبيانات.",
    cert_4_org: "وزارة الشباب والرياضة",
    cert_4_t: "الذكاء الاصطناعي وتعلم الآلة",
    cert_4_d: "أساسيات الذكاء الاصطناعي التطبيقي وبناء النماذج التنبؤية العملية.",
    cert_5_t: "الإحصاء، الجداول ومراقبة الجودة",
    cert_5_d: "الاستدلال الإحصائي وأتمتة الجداول المتقدمة (ITIDA) وحوكمة التسويق ومراقبة الجودة (AmCham Egypt).",
    ct_tag: "ابدأ الآن",
    ct_title: "خلّينا نحول أرقامك لخطة واضحة.",
    ct_sub: "احجز مكالمة استشارية 30 دقيقة أو ابعت تفاصيل مشروعك مباشرة.",
    rb_badge: "استشارة فردية · 30 دقيقة",
    rb_title: "احجز مكالمة استشارية (30 دقيقة)",
    rb_desc: "اختر اليوم والميعاد المناسب ليك من الكالندر المربوط مباشرة بـ Google Calendar و Meet.",
    rb_btn: "احجز مكالمة 30 دقيقة ←",
    f_service: "نوع الخدمة المطلوبة",
    opt_pbi: "نماذج وتقارير Power BI",
    opt_kpi: "بناء ومتابعة منظومات KPIs",
    opt_sales: "تحليل المبيعات والتنبؤ بالطلب",
    opt_auto: "أتمتة التقارير والأدوات الداخلية",
    opt_cons: "استشارة فردية في البيانات و BI",
    f_name: "الاسم / اسم الشركة",
    f_email: "البريد الإلكتروني",
    f_msg: "تفاصيل التحدي أو المشروع",
    ph_name: "مثال: أحمد حسن",
    ph_email: "name@company.com",
    ph_msg: "نبذة مختصرة عن أهدافك أو الأدوات المستخدمة أو الجدول الزمني...",
    f_send: "إرسال الطلب ←",
    footer_note: "© 2026 محمود باشا · قائد تحليل البيانات",
    lab_title: "مختبر البيانات التفاعلي",
    lab_tab_sim: "محاكاة التوقعات",
    lab_tab_dax: "محرك DAX",
    lab_tab_sql: "استعلام SQL",
    lab_k1: "الإيراد المتوقع",
    lab_k2: "صافي الربح",
    lab_k3: "مقابل المستهدف",
    lab_s1: "معدل تسارع النمو",
    lab_s2: "هامش الربح التشغيلي المستهدف",
    lab_copy: "نسخ",
    lab_copied: "تم النسخ!",
    ab_tag: "عني",
    ab_title: "أربط الأرقام بالأشخاص الذين يتخذون القرار.",
    ab_p1: "أنا <strong>محمود فتحي إسماعيل باشا</strong>، مقيم في <strong>عين شمس، القاهرة، مصر</strong> — قائد فريق تحليل بيانات حاصل على بكالوريوس العلوم في <strong>الإحصاء</strong> من <strong>جامعة طنطا</strong> (2018–2022)، بخبرة تتجاوز <strong>8 سنوات</strong> في تحليل البيانات والاستشارات.",
    ab_p2: "أقود قسم تحليل البيانات في <strong>PLANSEE Design Studio</strong>، حيث أبني النماذج الدلالية ومنظومات الـ KPIs ولوحات التحكم التنفيذية للإدارة العليا.",
    ab_cv: "تحميل الـ CV (PDF) ↓",
    cs_chal: "01 · التحدي التجاري",
    cs_arch: "02 · البناء التقني",
    cs_imp: "03 · الأثر والنتائج",
    ai_head: "● مساعد محمود الذكي",
    ai_pill: "اسأل الذكاء ✦",
    ai_bubble: "أهلاً بك! الصق وصف وظيفة لمعرفة نسبة التطابق، أو اشرح مشروعك عشان أرشحلك الحل المناسب."
  }
};

function applySiteLanguage(lang, persist = true) {
  siteLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  if (persist) {
    try { localStorage.setItem('mb_lang', lang); } catch (e) {}
  }
  const btn = $('#siteLangBtn');
  if (btn) btn.textContent = lang === 'ar' ? 'EN' : 'عربي';

  const dict = I18N[lang];
  $$('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.innerHTML = dict[k];
  });
  $$('[data-i18n-ph]').forEach(el => {
    const k = el.getAttribute('data-i18n-ph');
    if (dict[k]) el.setAttribute('placeholder', dict[k]);
  });

  if (typeof chatLang !== 'undefined' && chatLang !== lang) {
    chatLang = lang;
    if (typeof renderChatUI === 'function' && chatInitialized) renderChatUI(true);
  }
  updateCfCaption();
  if (activeCaseStudyIdx !== null && $('#fsModal')?.classList.contains('open')) {
    populateCaseStudyText(activeCaseStudyIdx);
  }
  updateLabSim();
  updateOnScroll();
}

if ($('#siteLangBtn')) {
  $('#siteLangBtn').addEventListener('click', () => {
    applySiteLanguage(siteLang === 'en' ? 'ar' : 'en');
  });
}

/* ===== 3. TOP-LEFT CIRCULAR MENU, MODALS & LIVE CAL.COM BOOKING ===== */
const circleMenuBtn = $('#circleMenuBtn');
const circleDropdown = $('#circleDropdown');

function closeMenuDropdown() {
  if (circleMenuBtn) {
    circleMenuBtn.classList.remove('open');
    circleMenuBtn.setAttribute('aria-expanded', 'false');
  }
  if (circleDropdown) circleDropdown.classList.remove('open');
}

if (circleMenuBtn && circleDropdown) {
  circleMenuBtn.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = circleDropdown.classList.toggle('open');
    circleMenuBtn.classList.toggle('open', isOpen);
    circleMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('click', closeMenuDropdown);
}

function openModal(id) {
  const m = $(id);
  if (m) m.classList.add('open');
}
function closeModal(id) {
  const m = $(id);
  if (m) m.classList.remove('open');
  if (id === '#fsModal') activeCaseStudyIdx = null;
}

function openBookingModal() {
  if (typeof chatPanel !== 'undefined' && chatPanel) chatPanel.classList.remove('open');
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

if ($('#openLabModalBtn')) $('#openLabModalBtn').addEventListener('click', () => { closeMenuDropdown(); openModal('#labModal'); });
if ($('#closeLabModal')) $('#closeLabModal').addEventListener('click', () => closeModal('#labModal'));
if ($('#labModal')) $('#labModal').addEventListener('click', e => { if (e.target.id === 'labModal') closeModal('#labModal'); });

if ($('#openAboutBtn')) $('#openAboutBtn').addEventListener('click', () => openModal('#aboutModal'));
if ($('#closeAboutModal')) $('#closeAboutModal').addEventListener('click', () => closeModal('#aboutModal'));
if ($('#aboutModal')) $('#aboutModal').addEventListener('click', e => { if (e.target.id === 'aboutModal') closeModal('#aboutModal'); });
if ($('#aboutToReserve')) $('#aboutToReserve').addEventListener('click', () => { closeModal('#aboutModal'); openBookingModal(); });

if ($('#heroBookBtn')) $('#heroBookBtn').addEventListener('click', openBookingModal);
if ($('#openBookingBtn')) $('#openBookingBtn').addEventListener('click', openBookingModal);

if ($('#closeFsModal')) $('#closeFsModal').addEventListener('click', () => { closeModal('#fsModal'); startCfAuto(); });
if ($('#fsModal')) $('#fsModal').addEventListener('click', e => { if (e.target.id === 'fsModal') { closeModal('#fsModal'); startCfAuto(); } });

/* ===== 4. 60FPS GPU SCROLL ENGINE (LTR + RTL SAFE) ===== */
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

const statEls = $$('#stats .n[data-to]');
const io = new IntersectionObserver(entries => {
  entries.forEach(x => {
    if (x.isIntersecting) {
      x.target.classList.add('on');
      if (x.target.dataset.to) countNum(x.target);
    }
  });
}, { threshold: 0.05 });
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

    const dirSign = siteLang === 'ar' ? -1 : 1;
    const arcX = (dirSign * (1 - splitT) * 105).toFixed(1);
    portraitArc.style.transform = `translate3d(${arcX}%, 0, 0)`;
    portraitArc.style.opacity = (splitT * (1 - fadeOut)).toFixed(3);
  }
  if (hint) hint.style.opacity = cl(1 - p * 4).toFixed(2);

  for (let i = 0; i < statEls.length; i++) {
    if (!statEls[i].done && statEls[i].getBoundingClientRect().top < innerHeight * 0.96) {
      countNum(statEls[i]);
    }
  }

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

/* ===== 5. ALL 10 PROJECTS (ENTERPRISE FIRST) + BILINGUAL CASE STUDIES ===== */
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
          <tr><td>PS-2026-041</td><td class="blur-name">Eng. Lead A</td><td>72%</td><td style="color:#F43F5E;font-weight:700;">+19 Days</td></tr>
          <tr><td>PS-2026-089</td><td class="blur-name">Eng. Lead B</td><td>85%</td><td style="color:#D9AE4F;font-weight:700;">+8 Days</td></tr>
          <tr><td>PS-2026-104</td><td class="blur-name">Eng. Lead C</td><td>91%</td><td style="color:#2DD4BF;font-weight:700;">+2 Days</td></tr>
          <tr><td>PS-2026-118</td><td class="blur-name">Eng. Lead D</td><td>64%</td><td style="color:#F43F5E;font-weight:700;">+15 Days</td></tr>
        </tbody></table>
      </div>
    </div>
  </div></div>`;
}

const PROJECTS = [
  {
    category: "enterprise",
    img: "555726.jpg",
    native: makeNativeRadar2026,
    en: {
      title: "Executive Radar — Contracts & Clients 2026",
      tool: "Power BI · DAX · Arabic Executive UI",
      desc: "CEO radar monitoring 362 total projects, 464.29M total contract value, 27.62M AR receivables, 21 execution-without-contract alerts, and account manager risk scoring.",
      challenge: "Leadership lacked unified visibility across 362 active contracts, uncontracted site executions, and overdue receivables per account manager.",
      arch: "Star-schema Power BI semantic model with custom DAX risk-scoring measures, dynamic status buckets, and automated Notion/ERP ingestion.",
      impact: "Flagged 21 execution-without-contract risks immediately and gave the CEO real-time control over 464.29M EGP in contract value."
    },
    ar: {
      title: "الرادار التنفيذي — العقود والعملاء 2026",
      tool: "Power BI · DAX · واجهة تنفيذية عربية",
      desc: "رادار للإدارة العليا يراقب 362 مشروعاً بقيمة عقود 464.29 مليون جنيه، و27.62 مليون مديونيات مستحقة، و21 تنبيه تنفيذ بدون عقد مع تقييم مخاطر لكل مدير حساب.",
      challenge: "غياب الرؤية الموحدة لدى الإدارة عبر 362 عقداً نشطاً وحالات التنفيذ بدون عقد والمديونيات المتأخرة لكل مدير حساب.",
      arch: "نموذج Power BI بنظام Star Schema مع معادلات DAX لتقييم المخاطر وتصنيف الحالات التعاقدية وربط تلقائي بالـ ERP.",
      impact: "اكتشاف 21 حالة تنفيذ بدون عقد فوراً ومنح الرئيس التنفيذي سيطرة لحظية على محفظة عقود بقيمة 464.29 مليون جنيه."
    }
  },
  {
    category: "enterprise",
    img: "555727.jpg",
    native: makeNativeFinance,
    en: {
      title: "Executive Client & Financial Command Center",
      tool: "Power BI · Financial Modeling",
      desc: "Command center tracking 462.4M EGP total contract sales, 94.7% collection rate, -24.3M payable accounts, -3.5M bad-debt exposure, and top 25 client concentration matrix.",
      challenge: "Finance and project teams tracked collections, payables, and client balances across disconnected sheets with delayed bad-debt visibility.",
      arch: "Unified contract-to-payment ledger model in Power Query & DAX with scatter-matrix outlier detection and project-status waterfall aging.",
      impact: "Tracked 94.7% collection efficiency across 877 contracts and isolated 73.8% bad-debt concentration to the top 5 accounts."
    },
    ar: {
      title: "مركز القيادة المالي ومتابعة العملاء",
      tool: "Power BI · النمذجة المالية",
      desc: "مركز قيادة يتابع 462.4 مليون جنيه مبيعات تعاقدية، ومعدل تحصيل 94.7%، وحسابات دائنة -24.3 مليون، وديون معدومة -3.5 مليون مع مصفوفة تركّز أعلى 25 عميلاً.",
      challenge: "تشتت متابعة التحصيلات والمديونيات وأرصدة العملاء عبر ملفات منفصلة بين المالية والمشاريع مع تأخر رصد الديون المتعثرة.",
      arch: "نموذج دفتر موحد للعقود والمدفوعات باستخدام Power Query و DAX مع مصفوفة رصد الانحرافات وتحليل أعمار المشاريع.",
      impact: "متابعة كفاءة تحصيل بنسبة 94.7% عبر 877 عقداً وحصر 73.8% من مخاطر الديون المعدومة في أعلى 5 حسابات."
    }
  },
  {
    category: "enterprise",
    native: makeNativeMarketing,
    en: {
      title: "Marketing & Lead-Gen Command Center",
      tool: "Power BI · Meta & TikTok ROAS",
      desc: "Executive marketing report built for CEO & Marketing Manager tracking 4.82M EGP spend, 18,420 qualified leads, 261.7 EGP CPL, and 9.4x blended ROAS.",
      challenge: "Marketing spend across Meta and TikTok was tracked in siloed ad managers with no link to closed CRM revenue.",
      arch: "Cross-channel attribution model uniting ad spend, lead qualification stages, and closed contract value in Power BI.",
      impact: "Cut blended Cost-Per-Lead by 11.4% below target while scaling attributed revenue to 45.3M EGP (9.4x ROAS)."
    },
    ar: {
      title: "مركز قيادة التسويق وتوليد العملاء (ROAS)",
      tool: "Power BI · إعلانات Meta و TikTok",
      desc: "تقرير تسويقي تنفيذي يتابع إنفاقاً بقيمة 4.82 مليون جنيه، و18,420 عميلاً مؤهلاً، وتكلفة عميل 261.7 جنيه، وعائد إعلاني مدمج 9.4x.",
      challenge: "متابعة الإنفاق الإعلاني على Meta و TikTok في منصات معزولة دون ربطها بقيمة العقود المغلقة في نظام الـ CRM.",
      arch: "نموذج إسناد عبر القنوات يربط الإنفاق الإعلاني ومراحل تأهيل العملاء بقيمة العقود الفعلية داخل Power BI.",
      impact: "خفض متوسط تكلفة العميل المحتمل بنسبة 11.4% عن المستهدف ورفع الإيرادات المنسوبة للإعلانات إلى 45.3 مليون جنيه."
    }
  },
  {
    category: "enterprise",
    native: makeNativeOperations,
    en: {
      title: "Operations & Project Delay Forecasting",
      tool: "Power BI · Predictive DAX · Inventory",
      desc: "Operational control tower projecting final site delays from live schedule deviation rates alongside Fast/Medium/Slow/Dead stock classification.",
      challenge: "Site delays were discovered too late, while slow-moving warehouse inventory tied up working capital.",
      arch: "Predictive DAX schedule-deviation engine paired with an FSN (Fast, Slow, Non-moving) stock-ledger classification model.",
      impact: "Reduced projected average site delay from 18.2 to 11.4 days and isolated 1.84M EGP in dead stock for clearance."
    },
    ar: {
      title: "برج مراقبة العمليات والتنبؤ بتأخر المشاريع",
      tool: "Power BI · DAX تنبؤي · المخزون",
      desc: "نظام تشغيلي يتنبأ بتأخر تسليم المواقع بناءً على معدلات الانحراف اللحظية، مع تصنيف حركة المخزون (سريع / متوسط / بطيء / راكد).",
      challenge: "اكتشاف تأخيرات المواقع في وقت متأخر، بالتوازي مع تجميد رأس المال في مخزون بطيء وراكد.",
      arch: "محرك DAX تنبؤي لحساب انحراف الجدول الزمني مدمج مع نموذج تصنيف FSN لدفتر المخازن.",
      impact: "تقليص متوسط التأخير المتوقع من 18.2 إلى 11.4 يوماً وحصر 1.84 مليون جنيه مخزون راكد لتصفيته."
    }
  },
  {
    category: "exploratory",
    img: "proj-home-decor.png",
    native: () => makeNativeSalesGeneric("Home Decor — Sales & Payment Analytics", "POWER BI · RETAIL PROFITABILITY", [["Total Profit","37K","Across 17 Categories"],["Total Orders","500","Multi-City Fulfillment"],["COD Share","43.74%","Primary Payment Mode"],["UPI Share","20.61%","Digital Checkout"]]),
    en: {
      title: "Home Decor — Sales & Payment Analytics",
      tool: "Power BI · Interactive Slicers",
      desc: "Retail profitability dashboard analyzing 37K total profit across 500 orders and 17 categories, highlighting COD (43.74%) vs UPI (20.61%) payment share and top cities.",
      challenge: "Retail management needed clear visibility into sub-category profit margins, regional city demand, and payment-mode preferences.",
      arch: "Interactive Power BI data model with multi-dimensional slicers by state, payment method, and product sub-category.",
      impact: "Identified top-performing product lines (Printers & Bookcases) and optimized payment-mode incentives across high-volume cities."
    },
    ar: {
      title: "تحليل مبيعات وطرق دفع التجزئة (Home Decor)",
      tool: "Power BI · فلاتر تفاعلية",
      desc: "لوحة ربحية للتجزئة تحلل 37 ألف صافي ربح عبر 500 طلب و17 فئة، وتقارن الدفع عند الاستلام (43.74%) مقابل الدفع الرقمي (20.61%) وأعلى المدن طلباً.",
      challenge: "حاجة إدارة التجزئة لرؤية واضحة لهوامش الربح حسب الفئات الفرعية وتوزيع الطلب الجغرافي وتفضيلات الدفع.",
      arch: "نموذج بيانات Power BI تفاعلي متعدد الأبعاد مع فلاتر ديناميكية للمدينة وطريقة الدفع والفئة.",
      impact: "تحديد خطوط المنتجات الأعلى ربحية وتحسين حوافز الدفع الرقمي في المدن ذات حجم الطلب المرتفع."
    }
  },
  {
    category: "exploratory",
    img: "proj-vrinda-clothing.png",
    native: () => makeNativeSalesGeneric("Vrinda Clothing Studio — Profit & Orders", "POWER BI · E-COMMERCE TRACKER", [["Total Profit","20M","Net Merchandising Gain"],["Total Orders","28.47K","28.44K Unique Customers"],["Avg Profit / Unit","690.61","Unit Economics KPI"],["Delivered Orders","28,642","Order Fulfillment Health"]]),
    en: {
      title: "Vrinda Clothing Studio — Profit & Orders",
      tool: "Power BI · E-Commerce Analytics",
      desc: "Full e-commerce performance tracker covering 20M profit, 28.47K orders, 690.61 average profit per unit, gender split, size breakdown, and channel attribution.",
      challenge: "E-commerce leadership needed to evaluate channel ROI (Amazon, Myntra, Flipkart) alongside gender, size, and return-rate patterns.",
      arch: "Power BI retail analytics report combining order status funnels, demographic trend lines, and unit-profitability gauges.",
      impact: "Pinpointed highest-converting sizes and top marketplace channels while isolating cancellation and return drivers."
    },
    ar: {
      title: "تحليل أرباح وطلبات التجارة الإلكترونية (Vrinda)",
      tool: "Power BI · تحليلات التجارة الإلكترونية",
      desc: "متتبع شامل لأداء التجارة الإلكترونية يغطي 20 مليون ربح و28.47 ألف طلب ومتوسط ربح للوحدة 690.61 مع توزيع المقاسات وقنوات البيع.",
      challenge: "تقييم عائد قنوات البيع (Amazon و Myntra و Flipkart) بجانب سلوك الشراء حسب الفئة والمقاس ومعدلات الإرجاع.",
      arch: "تقرير Power BI يدمج قمع حالة الطلبات والاتجاهات الديموغرافية ومؤشرات ربحية الوحدة.",
      impact: "تحديد المقاسات والقنوات الأعلى تحويلاً وحصر الأسباب الرئيسية للإلغاء والمرتجعات."
    }
  },
  {
    category: "exploratory",
    img: "proj-x-company.png",
    native: () => makeNativeSalesGeneric("X Company — National Sales & COGS Dashboard", "EXCEL · POWER PIVOT · MAPS", [["Total Sales","2.29M","National Gross Revenue"],["COGS","2.15M","Cost of Goods Sold"],["Total Orders","9,994","793 Active Customers"],["Returns","180.5K","Tracked by Category"]]),
    en: {
      title: "X Company — National Sales & COGS Dashboard",
      tool: "Excel · Power Pivot · Maps",
      desc: "Comprehensive sales overview tracking 2.29M total sales, 2.15M COGS, 9,994 orders, 793 customers, geographic state mapping, and multi-year trends.",
      challenge: "Commercial leadership lacked a consolidated view of national sales, COGS, returns, and top cities across Consumer and Corporate segments.",
      arch: "Dynamic Excel Power Pivot dashboard featuring interactive slicers, Bing geographic mapping, and multi-year sales vs. quantity trends.",
      impact: "Highlighted top 10 revenue cities and product categories while uncovering discount impacts on net profitability."
    },
    ar: {
      title: "لوحة المبيعات القومية وتكلفة البضاعة (COGS)",
      tool: "Excel · Power Pivot · خرائط",
      desc: "نظرة شاملة تتابع 2.29 مليون مبيعات و2.15 مليون تكلفة بضاعة عبر 9,994 طلباً و793 عميلاً مع خرائط جغرافية واتجاهات سنوية.",
      challenge: "غياب عرض موحد للمبيعات وتكلفة البضاعة والمرتجعات وأعلى المدن بين قطاعي الأفراد والشركات.",
      arch: "لوحة Excel Power Pivot ديناميكية بفلاتر تفاعلية وخرائط جغرافية ومقارنات المبيعات مقابل الكميات.",
      impact: "إبراز أعلى 10 مدن وفئات إيراداً وكشف أثر الخصومات المباشر على صافي الربحية."
    }
  },
  {
    category: "exploratory",
    img: "proj-mena-sales.png",
    native: () => makeNativeSalesGeneric("MENA Regional Sales & Profit Dashboard", "EXCEL · REGIONAL PROFITABILITY", [["Total Profit","$39.78M","6 MENA Markets"],["Customers","4,219","Consumer 59% · Corp 41%"],["Products","20 SKUs","Regional Assortment"],["Peak Months","Aug–Dec","Seasonal Profit Surge"]]),
    en: {
      title: "MENA Regional Sales & Profit Dashboard",
      tool: "Excel · Dynamic Dashboards",
      desc: "Regional profitability model across UAE, Saudi Arabia, Egypt, Algeria, Morocco, and Iraq tracking $39.78M total profit, 4,219 customers, and Corporate vs Consumer mix.",
      challenge: "Regional managers needed cross-country profit comparisons across UAE, KSA, Egypt, Algeria, Morocco, and Iraq.",
      arch: "Interactive Excel executive dashboard with country/segment slicers, monthly profit trend bars, and MENA regional heatmaps.",
      impact: "Revealed UAE (28%) and KSA (20%) as primary profit engines and guided Q3–Q4 regional inventory allocation."
    },
    ar: {
      title: "لوحة مبيعات وربحية منطقة الشرق الأوسط (MENA)",
      tool: "Excel · لوحات ديناميكية",
      desc: "نموذج ربحية إقليمي عبر الإمارات والسعودية ومصر والجزائر والمغرب والعراق يتابع 39.78 مليون دولار أرباحاً و4,219 عميلاً.",
      challenge: "حاجة المديرين الإقليميين لمقارنة الأرباح بين 6 أسواق عربية وتوزيع قطاعات الشركات والأفراد.",
      arch: "لوحة Excel تنفيذية بفلاتر الدول والقطاعات ومنحنيات الأرباح الشهرية وخرائط المنطقة.",
      impact: "كشف الإمارات (28%) والسعودية (20%) كمحركين رئيسيين للأرباح وتوجيه توزيع المخزون للربعين الثالث والرابع."
    }
  },
  {
    category: "exploratory",
    img: "proj-spotify-tracks.png",
    native: () => makeNativeSalesGeneric("Spotify Tracks & Audio Features Dashboard", "POWER BI · CUSTOM DARK UI", [["Total Tracks","952","Curated Catalog"],["Energy Score","61K","Cumulative Audio Index"],["Major vs Minor","549 / 403","Musical Key Split"],["Liveness & Speech","27K","Combined Feature Index"]]),
    en: {
      title: "Spotify Tracks & Audio Features Dashboard",
      tool: "Power BI · Custom Dark UI",
      desc: "Interactive music analytics dashboard exploring 952 tracks across energy, speechiness, and liveness trends, Major vs Minor key distribution, and top tracks.",
      challenge: "Visualizing multi-decade audio feature distributions across nearly 1,000 tracks in an intuitive, high-contrast interface.",
      arch: "Custom dark-mode Power BI UI with multi-series area trends, radial key breakdown, and dynamic track/year drill-through filters.",
      impact: "Delivered an engaging exploratory analytics experience highlighting audio feature shifts across release eras."
    },
    ar: {
      title: "تحليل خصائص المقاطع الصوتية — Spotify",
      tool: "Power BI · واجهة داكنة مخصصة",
      desc: "لوحة تفاعلية تستكشف 952 مقطعاً موسيقياً عبر مؤشرات الطاقة والإيقاع والخصائص الصوتية وتوزيع السلالم الموسيقية.",
      challenge: "تصوير توزيعات الخصائص الصوتية عبر عقود مختلفة لقرابة 1,000 مقطع بواجهة بصرية عالية التباين وسهلة الاستكشاف.",
      arch: "واجهة Power BI داكنة مخصصة مع منحنيات متعددة السلاسل وفلاتر تفاعلية حسب السنة والمقطع.",
      impact: "تقديم تجربة تحليل استكشافي جذابة تبرز تحولات الخصائص الصوتية عبر فترات الإصدار."
    }
  },
  {
    category: "exploratory",
    img: "proj-retail-discounts.png",
    native: () => makeNativeSalesGeneric("Retail Revenue & Discount Strategy Dashboard", "EXCEL · CUSTOMER SEGMENTATION", [["Total Revenue","$232.9K","Multi-Season Sales"],["Avg Order Value","$59.8","3.8 Customer Rating"],["Discount Applied","42.96%","Promo Elasticity"],["Subscriptions","26.94%","Recurring Cohort"]]),
    en: {
      title: "Retail Revenue & Discount Strategy Dashboard",
      tool: "Excel · Customer Segmentation",
      desc: "Revenue and promotional analytics tracking $232.9K revenue, $59.8 average order value, 3.8 rating, discount share, shipping preferences, and seasonal income.",
      challenge: "Marketing needed to measure how promotional discounts, subscription status, and shipping options affected order value and seasonal revenue.",
      arch: "Segmented Excel dashboard with gender/category/season slicers, payment-method rankings, and seasonal income curves.",
      impact: "Clarified the revenue split between discounted (42.96%) and full-price orders to refine seasonal promo margins."
    },
    ar: {
      title: "تحليل الإيرادات واستراتيجية الخصومات",
      tool: "Excel · تقسيم العملاء",
      desc: "تحليل إيرادات وعروض ترويجية يتابع 232.9 ألف دولار إيرادات ومتوسط طلب 59.8 دولار ونسبة الخصومات (42.96%) وتفضيلات الشحن والمواسم.",
      challenge: "قياس أثر الخصومات الترويجية والاشتراكات وخيارات الشحن على متوسط قيمة الطلب والإيرادات الموسمية.",
      arch: "لوحة Excel مقسّمة بفلاتر الفئة والموسم وترتيب طرق الدفع ومنحنيات الدخل الموسمي.",
      impact: "توضيح الفجوة بين الطلبات المخفضة (42.96%) والكاملة لتحسين هوامش العروض الموسمية."
    }
  }
];

let activeFilter = 'all';
let filteredProjects = [...PROJECTS];
let cfIdx = 0, cfTimer = null;
const cfStage = $('#cfStage'), cfDots = $('#cfDots');

function getProjCopy(p) {
  return p[siteLang] || p.en;
}

function applyProjectFilter(filterKey) {
  activeFilter = filterKey;
  filteredProjects = filterKey === 'all'
    ? [...PROJECTS]
    : PROJECTS.filter(p => p.category === filterKey);
  cfIdx = 0;

  $$('.pf-pill[data-filter]').forEach(btn => {
    const isAct = btn.dataset.filter === filterKey;
    btn.classList.toggle('active', isAct);
    btn.setAttribute('aria-selected', String(isAct));
  });

  buildCoverFlow();
  startCfAuto();
}

$$('.pf-pill[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => applyProjectFilter(btn.dataset.filter));
});

function buildCoverFlow() {
  if (!cfStage || !cfDots) return;
  cfStage.innerHTML = '';
  cfDots.innerHTML = '';

  filteredProjects.forEach((p, i) => {
    const copy = getProjCopy(p);
    const card = document.createElement('div');
    card.className = 'cf-card';

    if (p.img) {
      const img = document.createElement('img');
      img.className = 'real-shot';
      img.alt = copy.title;
      img.loading = i < 2 ? 'eager' : 'lazy';
      attachSmartImage(img, p.img, () => {
        card.innerHTML = p.native ? p.native() : '';
        scalePbi();
      });
      card.appendChild(img);
    } else if (p.native) {
      card.innerHTML = p.native();
    }

    card.addEventListener('click', () => (i === cfIdx ? openCaseStudy(i) : goCf(i)));
    cfStage.appendChild(card);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Project ${i + 1}`);
    dot.addEventListener('click', () => goCf(i));
    cfDots.appendChild(dot);
  });

  updateCoverFlow();
  requestAnimationFrame(scalePbi);
}

function scalePbi() {
  $$('.pbi-scaler').forEach(sc => {
    const cv = sc.querySelector('.pbi-canvas');
    if (cv) {
      const w = sc.clientWidth || 690;
      cv.style.transform = `scale(${(w / 960).toFixed(4)})`;
    }
  });
}
window.addEventListener('resize', scalePbi);
if (typeof ResizeObserver !== 'undefined') {
  const pbiRO = new ResizeObserver(() => requestAnimationFrame(scalePbi));
  if (cfStage) pbiRO.observe(cfStage);
  if ($('#fsMedia')) pbiRO.observe($('#fsMedia'));
}

function updateCfCaption() {
  const p = filteredProjects[cfIdx];
  if (!p) return;
  const copy = getProjCopy(p);
  if ($('#cfIndex')) $('#cfIndex').textContent = `${String(cfIdx + 1).padStart(2, '0')} / ${String(filteredProjects.length).padStart(2, '0')}`;
  if ($('#cfTool')) $('#cfTool').textContent = copy.tool;
  if ($('#cfCat')) $('#cfCat').textContent = p.category === 'enterprise' ? I18N[siteLang].cat_enterprise : I18N[siteLang].cat_exploratory;
  if ($('#cfTitle')) $('#cfTitle').textContent = copy.title;
  if ($('#cfDesc')) $('#cfDesc').textContent = copy.desc;
}

function updateCoverFlow() {
  const n = filteredProjects.length;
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

function goCf(idx) {
  const n = filteredProjects.length;
  if (!n) return;
  cfIdx = ((idx % n) + n) % n;
  updateCoverFlow();
  startCfAuto();
}

function startCfAuto() {
  clearInterval(cfTimer);
  if (filteredProjects.length <= 1) return;
  cfTimer = setInterval(() => {
    cfIdx = (cfIdx + 1) % filteredProjects.length;
    updateCoverFlow();
  }, 4200);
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

function populateCaseStudyText(i) {
  const p = filteredProjects[i];
  if (!p) return;
  const copy = getProjCopy(p);
  $('#fsTool').textContent = copy.tool;
  $('#fsTitle').textContent = copy.title;
  $('#fsDesc').textContent = copy.desc;
  $('#fsChallenge').textContent = copy.challenge;
  $('#fsArch').textContent = copy.arch;
  $('#fsImpact').textContent = copy.impact;
}

function openCaseStudy(i) {
  const p = filteredProjects[i];
  if (!p) return;
  activeCaseStudyIdx = i;
  populateCaseStudyText(i);

  const media = $('#fsMedia');
  media.innerHTML = '';
  if (p.img) {
    const img = document.createElement('img');
    img.alt = getProjCopy(p).title;
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
    attachSmartImage(img, p.img, () => {
      media.innerHTML = p.native ? p.native() : '';
      requestAnimationFrame(scalePbi);
    });
    media.appendChild(img);
  } else if (p.native) {
    media.innerHTML = p.native();
  }

  openModal('#fsModal');
  clearInterval(cfTimer);
  requestAnimationFrame(() => setTimeout(scalePbi, 40));
}

if ($('#cfExpandBtn')) $('#cfExpandBtn').addEventListener('click', () => openCaseStudy(cfIdx));

buildCoverFlow();
startCfAuto();

/* ===== 6. INTERACTIVE DATA ANALYST LAB MODAL ===== */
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
  const netProfit = Math.round(rev * (m / 100));
  const vs = ((rev - 748) / 748) * 100;

  $('#kpiRev').textContent = '$' + rev + 'K';
  if ($('#kpiProfit')) $('#kpiProfit').textContent = '$' + netProfit + 'K';
  if ($('#kpiMarginSub')) {
    $('#kpiMarginSub').textContent = siteLang === 'ar'
      ? `هامش ${m.toFixed(1)}%`
      : `${m.toFixed(1)}% margin`;
  }
  $('#kpiTarget').textContent = (vs >= 0 ? '+' : '') + vs.toFixed(1) + '%';

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const pts = months.map((_, i) => Math.max(18, Math.min(120, 40 * (1 + Math.sin(i * 0.6) * 0.12 + (i * (g / 100) / 10)))));
  const profPts = pts.map(v => v * (m / 100));
  const tgt = months.map((_, i) => Math.max(18, Math.min(120, 36 * (1 + i * 0.042))));
  const maxV = Math.max(...pts, ...tgt, 90);

  const coords = pts.map((v, i) => `${24 + i * 43},${118 - (v / maxV) * 86}`);
  const profCoords = profPts.map((v, i) => `${24 + i * 43},${118 - (v / maxV) * 86}`);
  const tCoords = tgt.map((v, i) => `${24 + i * 43},${118 - (v / maxV) * 86}`);

  const decRev = ((rev / 12) * (pts[11] / 50)).toFixed(1);
  const decProf = (decRev * (m / 100)).toFixed(1);
  if ($('#chartTelemetry')) $('#chartTelemetry').textContent = `Dec: $${decRev}K · Profit $${decProf}K`;

  $('#simChart').innerHTML = `
    <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38BDF8" stop-opacity=".30"/><stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/></linearGradient></defs>
    <path d="M24,118 L${coords.join(' L')} L497,118 Z" fill="url(#sg)"/>
    <path d="M${tCoords.join(' L')}" fill="none" stroke="#9AA8C0" stroke-width="1.3" stroke-dasharray="4 4" opacity=".55"/>
    <path d="M${profCoords.join(' L')}" fill="none" stroke="#2DD4BF" stroke-width="2" stroke-linecap="round" opacity=".9"/>
    <path d="M${coords.join(' L')}" fill="none" stroke="#F7DC94" stroke-width="2.6" stroke-linecap="round"/>
    ${pts.map((v, i) => {
      const mVal = ((rev / 12) * (v / 50)).toFixed(1);
      const pVal = (mVal * (m / 100)).toFixed(1);
      const x = 24 + i * 43, y = 118 - (v / maxV) * 86;
      return `<g class="sim-pt" data-m="${months[i]}" data-v="$${mVal}K · Profit $${pVal}K" style="cursor:pointer;"><circle cx="${x}" cy="${y}" r="11" fill="transparent"/><circle cx="${x}" cy="${y}" r="3.5" fill="#F7DC94"/><text x="${x}" y="134" text-anchor="middle" fill="#8B97AE" font-size="9" font-family="JetBrains Mono">${months[i]}</text></g>`;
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

function copyTextSafe(text) {
  const fallback = () => new Promise((resolve, reject) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;left:-9999px;top:0;';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (window.getSelection) window.getSelection().removeAllRanges();
      resolve();
    } catch (err) { reject(err); }
  });
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(fallback);
  }
  return fallback();
}

$$('.copy-btn').forEach(b => b.addEventListener('click', () => {
  const target = $(`#code-${b.dataset.copy}`);
  if (!target) return;
  copyTextSafe(target.innerText).then(() => {
    b.textContent = I18N[siteLang].lab_copied;
    setTimeout(() => { b.textContent = I18N[siteLang].lab_copy; }, 1400);
  }).catch(() => {});
}));

/* ===== 7. GENERAL CONTACT EMAIL FORM (GOOGLE APPS SCRIPT -> GMAIL & SHEETS) ===== */
function buildMailtoHref(subject, bodyText) {
  return `mailto:${CV_PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
}
function buildWhatsappHref(text) {
  return `${CV_PROFILE.whatsapp}?text=${encodeURIComponent(text)}`;
}

const contactForm = $('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('#submitBtn');
    const status = $('#formStatus');
    const service = $('#svcSelect').value;
    const name = $('#inpName').value.trim();
    const email = $('#inpEmail').value.trim();
    const message = $('#inpMsg').value.trim();

    if (!name || !email || !message) return;

    btn.disabled = true;
    btn.textContent = siteLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
    status.style.display = 'none';

    const payload = JSON.stringify({ type: 'contact', service, name, email, message });
    let sent = false;

    try {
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
        // Google Apps Script 302 redirect fallback (executes doPost & dispatches Gmail)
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
        const gb = $('#guideBubbleText');
        if (gb) {
          gb.textContent = siteLang === 'ar'
            ? 'تم! طلبك وصل على إيميل محمود وهيتواصل معاك قريباً.'
            : "Done! Your request just landed in Mahmoud's inbox.";
        }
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
    } finally {
      btn.disabled = false;
      btn.textContent = I18N[siteLang].f_send;
    }
  });
}

/* ===== 8. LEVEL 1 SMART LOCAL AI ENGINE (FUZZY + CONTEXT + JD MATCHER + SCOPING + UI ACTIONS) ===== */
const chatPanel = $('#chatPanel'), chatMessages = $('#chatMessages'), chatChips = $('#chatChips');
let chatLang = 'en', chatInitialized = false;
const chatState = { lastTopic: null, mode: 'normal' }; // mode: 'normal' | 'awaiting_jd' | 'awaiting_scope'

const norm = s => s.toLowerCase()
  .replace(/[\u064B-\u065F\u0670]/g, '')
  .replace(/[أإآ]/g, 'ا')
  .replace(/ة/g, 'ه')
  .replace(/ى/g, 'ي')
  .replace(/(.)\1{2,}/g, '$1$1')
  .replace(/[^\w\s\u0600-\u06FF:+]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const calcAge = () => {
  const n = new Date();
  let a = n.getFullYear() - CV_PROFILE.birthYear;
  if (n.getMonth() + 1 < CV_PROFILE.birthMonth || (n.getMonth() + 1 === CV_PROFILE.birthMonth && n.getDate() < CV_PROFILE.birthDay)) a--;
  return a;
};

/* --- Live UI Page Actions Triggered From Chat --- */
window.jumpToSectionFromChat = function(selector) {
  if (chatPanel) chatPanel.classList.remove('open');
  const el = $(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};
window.jumpToProjects = () => window.jumpToSectionFromChat('#proj');

window.openProjectFromChat = function(projectIdx) {
  if (chatPanel) chatPanel.classList.remove('open');
  if (activeFilter !== 'all') applyProjectFilter('all');
  const targetIdx = Math.max(0, Math.min(PROJECTS.length - 1, projectIdx));
  goCf(targetIdx);
  const el = $('#proj');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => openCaseStudy(targetIdx), 320);
};

window.openLabFromChat = function(tabKey = 'sim') {
  if (chatPanel) chatPanel.classList.remove('open');
  $$('.lab-tab[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tabKey));
  $$('.lab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabKey}`));
  openModal('#labModal');
};

let lastScopeDraft = { service: 'Power BI Models & Reports', msg: '' };
window.prefillLastScope = function() {
  window.prefillContactFromChat(lastScopeDraft.service, lastScopeDraft.msg);
};

window.prefillContactFromChat = function(serviceValue, draftMsg) {
  if (chatPanel) chatPanel.classList.remove('open');
  const sel = $('#svcSelect'), msg = $('#inpMsg'), nameInp = $('#inpName');
  if (sel && serviceValue) {
    const match = [...sel.options].find(o => o.value === serviceValue);
    if (match) sel.value = match.value;
  }
  if (msg && draftMsg) msg.value = draftMsg;
  const ct = $('#contact');
  if (ct) ct.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => { if (nameInp) nameInp.focus(); }, 450);
};

/* --- Skill Taxonomy for Recruiter JD Matcher --- */
const SKILL_TAXONOMY = [
  { label: 'Power BI', weight: 14, keys: ['power bi', 'powerbi', 'powrbi', 'pbi', 'باور بي', 'باوربي'], projects: [0, 1, 2, 3] },
  { label: 'DAX & Semantic Models', weight: 12, keys: ['dax', 'semantic', 'star schema', 'data model', 'modeling', 'داكس', 'نمذجه'], projects: [0, 1, 3] },
  { label: 'SQL & Databases', weight: 12, keys: ['sql', 'postgres', 'mysql', 'tsql', 't-sql', 'bigquery', 'database', 'cte', 'etl', 'سكول', 'قواعد بيانات'], projects: [0, 1] },
  { label: 'Power Query / M', weight: 8, keys: ['power query', 'powerquery', 'etl', 'data prep', 'data cleaning', 'تنظيف البيانات'], projects: [1, 3] },
  { label: 'Excel & Power Pivot', weight: 9, keys: ['excel', 'power pivot', 'spreadsheet', 'vba', 'pivot', 'اكسل', 'اكسيل'], projects: [6, 7, 9] },
  { label: 'Python & Data Science', weight: 10, keys: ['python', 'pandas', 'numpy', 'scikit', 'sklearn', 'data scientist', 'data science', 'machine learning', 'ml', 'supervised', 'بايثون', 'علم البيانات', 'تعلم الاله'], projects: [3] },
  { label: 'Business Analytics (CBDA)', weight: 9, keys: ['cbda', 'iiba', 'business analyst', 'business analytics', 'requirements', 'stakeholder', 'تحليل اعمال'], projects: [0, 1] },
  { label: 'KPI Frameworks', weight: 10, keys: ['kpi', 'okr', 'metric', 'executive', 'ceo', 'c-level', 'dashboard', 'مؤشرات اداء', 'لوحه تحكم'], projects: [0, 1, 2] },
  { label: 'Sales & Forecasting', weight: 9, keys: ['sales', 'forecast', 'demand', 'revenue', 'pipeline', 'commercial', 'مبيعات', 'تنبؤ'], projects: [2, 6, 7] },
  { label: 'Finance & Receivables', weight: 9, keys: ['finance', 'financial', 'ar', 'receivable', 'collection', 'cash', 'bad debt', 'contract', 'ماليه', 'تحصيل', 'مديونيات', 'عقود'], projects: [0, 1] },
  { label: 'Marketing & ROAS', weight: 8, keys: ['marketing', 'roas', 'cpl', 'cac', 'meta', 'tiktok', 'ads', 'lead', 'تسويق', 'اعلانات'], projects: [2] },
  { label: 'Operations & Inventory', weight: 8, keys: ['operations', 'inventory', 'supply chain', 'stock', 'delay', 'schedule', 'عمليات', 'مخزون', 'توريد'], projects: [3] },
  { label: 'Automation / Apps Script', weight: 7, keys: ['automation', 'automate', 'apps script', 'google sheets', 'workflow', 'اتمته', 'تلقائي'], projects: [0, 1] },
  { label: 'Team Lead & Mentoring', weight: 10, keys: ['lead', 'senior', 'manager', 'mentor', 'stakeholder', 'strategy', 'leadership', 'قياده', 'اداره فريق'], projects: [0, 1] },
  { label: 'Statistics', weight: 7, keys: ['statistics', 'statistical', 'probability', 'regression', 'ab test', 'احصاء'], projects: [3, 9] }
];

function analyzeJobDescription(raw, lang) {
  const q = norm(raw);
  const matched = [];
  let matchedWeight = 0;
  const projHits = {};

  SKILL_TAXONOMY.forEach(sk => {
    if (sk.keys.some(k => q.includes(norm(k)))) {
      matched.push(sk.label);
      matchedWeight += sk.weight;
      sk.projects.forEach(pi => { projHits[pi] = (projHits[pi] || 0) + sk.weight; });
    }
  });

  if (!matched.length) {
    return lang === 'ar'
      ? `ملقتش مهارات تحليل بيانات واضحة في النص ده. جرب تلصق متطلبات الوظيفة (زي Power BI، SQL، DAX، Python، KPIs، Forecasting) عشان أحسبلك نسبة التطابق بدقة!`
      : `I couldn't spot specific analytics requirements in that text yet. Paste the role's skills/responsibilities (e.g., Power BI, SQL, DAX, Python, KPIs, Forecasting) and I'll calculate an instant fit score!`;
  }

  // Honest scaled score based on matched analytics skills
  const score = Math.min(98, Math.max(58, Math.round(52 + Math.min(46, matchedWeight * 0.72))));
  const topProjIdxs = Object.entries(projHits)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([i]) => Number(i));

  const pillsHtml = matched.slice(0, 7).map(m => `<span class="ai-pill">✓ ${escapeHtml(m)}</span>`).join('');
  const projBtns = topProjIdxs.map(pi => {
    const title = (PROJECTS[pi][lang] || PROJECTS[pi].en).title;
    const shortTitle = title.length > 28 ? title.slice(0, 27) + '…' : title;
    return `<button type="button" class="chat-slot-pick" onclick="openProjectFromChat(${pi})">📊 ${escapeHtml(shortTitle)}</button>`;
  }).join('');

  chatState.lastTopic = 'jd';
  chatState.mode = 'normal';

  return lang === 'ar'
    ? `🎯 <strong>تطابق قوي بنسبة ${score}% مع متطلبات الوظيفة</strong>
       <div class="ai-meter"><div class="ai-meter-fill" style="width:${score}%"></div></div>
       <div class="ai-skill-pills">${pillsHtml}</div>
       محمود يغطي المتطلبات دي بخبرة <strong>+8 سنوات</strong> وقيادة قسم التحليل في PLANSEE. افتح أقرب مشاريع تثبت الخبرة دي:
       <div class="chat-slot-picks">${projBtns}<button type="button" class="chat-slot-pick gold" onclick="openBookingModal()">📅 احجز مقابلة</button></div>`
    : `🎯 <strong>Strong ${score}% Role Fit Detected</strong>
       <div class="ai-meter"><div class="ai-meter-fill" style="width:${score}%"></div></div>
       <div class="ai-skill-pills">${pillsHtml}</div>
       Mahmoud backs these exact requirements with <strong>8+ years</strong> of BI leadership at PLANSEE &amp; 150+ systems. Inspect the closest proof-of-work:
       <div class="chat-slot-picks">${projBtns}<button type="button" class="chat-slot-pick gold" onclick="openBookingModal()">📅 Book Interview</button></div>`;
}

/* --- Smart Client Need / Scoping Recommender --- */
function analyzeClientNeed(raw, lang) {
  const q = norm(raw);
  let service = 'Power BI Models & Reports';
  let serviceAr = 'نماذج وتقارير Power BI';
  let projIdx = 0;

  if (/(forecast|predict|demand|sales|revenue|تنبؤ|مبيعات|ايراد)/.test(q)) {
    service = 'Sales Analysis & Forecasting';
    serviceAr = 'تحليل المبيعات والتنبؤ بالطلب';
    projIdx = 3;
  } else if (/(roas|ads|marketing|meta|tiktok|leads|cpl|تسويق|اعلانات|حملات)/.test(q)) {
    service = 'KPI Frameworks & Tracking';
    serviceAr = 'بناء ومتابعة منظومات KPIs';
    projIdx = 2;
  } else if (/(automat|manual|copy paste|script|sheets|pipeline|اتمته|يدوي|شيتات|تقارير متكرره)/.test(q)) {
    service = 'Automation & Internal Tools';
    serviceAr = 'أتمتة التقارير والأدوات الداخلية';
    projIdx = 1;
  } else if (/(kpi|framework|ceo|executive|board|مؤشرات|اداره عليا)/.test(q)) {
    service = 'KPI Frameworks & Tracking';
    serviceAr = 'بناء ومتابعة منظومات KPIs';
    projIdx = 0;
  } else if (/(consult|advic|audit|review|mentor|استشاره|مراجعه|توجيه)/.test(q)) {
    service = '1-on-1 Data & BI Consulting';
    serviceAr = 'استشارة فردية في البيانات و BI';
    projIdx = 0;
  } else if (/(finance|collection|receivable|debt|cash|ماليه|تحصيل|مديونيات)/.test(q)) {
    service = 'Power BI Models & Reports';
    serviceAr = 'نماذج وتقارير Power BI';
    projIdx = 1;
  }

  const projTitle = (PROJECTS[projIdx][lang] || PROJECTS[projIdx].en).title;
  lastScopeDraft = { service, msg: raw.slice(0, 260).replace(/\s+/g, ' ').trim() };
  chatState.lastTopic = 'scope';
  chatState.mode = 'normal';

  return lang === 'ar'
    ? `🧩 <strong>التوصية الأنسب لاحتياجك:</strong><br>
       • <strong>الخدمة المقترحة:</strong> ${serviceAr}<br>
       • <strong>أقرب نظام مشابه نفّذه محمود:</strong> ${escapeHtml(projTitle)}<br>
       أقدر أفتحلك تفاصيل النظام ده أو أملى لك فورم التواصل تلقائياً بالخدمة المناسبة:
       <div class="chat-slot-picks">
         <button type="button" class="chat-slot-pick" onclick="openProjectFromChat(${projIdx})">📊 عرض المشروع</button>
         <button type="button" class="chat-slot-pick gold" onclick="prefillLastScope()">⚡ ملء فورم التواصل</button>
         <button type="button" class="chat-slot-pick" onclick="openBookingModal()">📅 حجز مكالمة</button>
       </div>`
    : `🧩 <strong>Recommended Solution for Your Challenge:</strong><br>
       • <strong>Best-Fit Service:</strong> ${service}<br>
       • <strong>Closest System Mahmoud Built:</strong> ${escapeHtml(projTitle)}<br>
       Want to inspect that case study or auto-fill the project request form in one click?
       <div class="chat-slot-picks">
         <button type="button" class="chat-slot-pick" onclick="openProjectFromChat(${projIdx})">📊 View Case Study</button>
         <button type="button" class="chat-slot-pick gold" onclick="prefillLastScope()">⚡ Prefill Contact Form</button>
         <button type="button" class="chat-slot-pick" onclick="openBookingModal()">📅 Book 30-Min Call</button>
       </div>`;
}

const CHAT_UI = {
  en: {
    title: "Mahmoud's AI Guide",
    sub: "Smart CV · JD Matcher · BI Advisor",
    langBtn: "عربي",
    ph: "Paste a JD, describe a need, or ask anything...",
    cv: "📄 CV",
    about: "👤 About",
    book: "📅 Reserve Call",
    intro: "Hi! I'm Mahmoud's smart portfolio assistant. You can <strong>paste a Job Description</strong> for an instant match score, <strong>describe a business data problem</strong> to get a recommended BI solution, or ask anything about his CV and projects.",
    voice: "Good day. Welcome to Mahmoud Basha's portfolio. You can match a job description, explore his enterprise Power BI systems, or book a 30-minute consulting call.",
    chips: [
      { l: "🎯 Match a Job (JD)", q: "I want to match a job description" },
      { l: "🧩 Recommend a Solution", q: "Help me pick the right BI service for my company" },
      { l: "📊 Top BI Systems", q: "Show me his top enterprise BI projects" },
      { l: "⚡ Open Data Lab", q: "Show me DAX and SQL samples in the Data Lab" }
    ],
    offTopic: "I'm specialized in <strong>Mahmoud Basha's CV, enterprise BI projects, JD matching, and consulting services</strong>. Try pasting a job description, describing a reporting problem, or asking about his skills &amp; certs!"
  },
  ar: {
    title: "مساعد محمود باشا الذكي",
    sub: "مساعد الـ CV · مطابقة الوظائف · مستشار BI",
    langBtn: "EN",
    ph: "الصق وصف وظيفة، اشرح مشكلتك، أو اسأل عن الـ CV...",
    cv: "📄 الـ CV",
    about: "👤 عن محمود",
    book: "📅 احجز كول",
    intro: "أهلاً بك! أنا مساعد محمود باشا الذكي. تقدر <strong>تلصق وصف وظيفة</strong> عشان أحسبلك نسبة التطابق فوراً، أو <strong>تشرح تحدي البيانات في شركتك</strong> وأرشحلك الحل وأملى لك الفورم، أو تسألني أي حاجة عن خبراته ومشاريعه.",
    voice: "أهلاً بك في بورتفوليو محمود باشا. تقدر تطابق وصف وظيفة، أو تستعرض أنظمة Power BI، أو تحجز مكالمة استشارية مباشرة.",
    chips: [
      { l: "🎯 طابق وصف وظيفة", q: "عايز اطابق وصف وظيفة مع مهارات محمود" },
      { l: "🧩 رشّح لي حل لشركتي", q: "ساعدني اختار الخدمة المناسبة لشركتي" },
      { l: "📊 أهم أنظمة الـ BI", q: "وريني أهم مشاريعه المؤسسية" },
      { l: "⚡ افتح مختبر البيانات", q: "وريني أمثلة DAX و SQL في المختبر" }
    ],
    offTopic: "أنا مخصص للرد عن <strong>محمود باشا، الـ CV، مطابقة الوظائف (JD)، وترشيح حلول الـ BI</strong>. جرب تلصق وصف وظيفة أو تشرح مشكلة تقارير في شركتك!"
  }
};

function appendChat(html, who = 'bot') {
  const d = document.createElement('div');
  d.className = `chat-msg ${who}`;
  d.innerHTML = html;
  chatMessages.appendChild(d);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAiReply(raw) {
  const q = norm(raw);
  const lang = /[\u0600-\u06FF]/.test(raw) ? 'ar' : chatLang;
  const has = l => l.some(k => q.includes(norm(k)));

  // 1. Handle active conversational modes (awaiting JD or awaiting Client Problem)
  if (chatState.mode === 'awaiting_jd') {
    if (has(['cancel', 'back', 'الغاء', 'رجوع'])) {
      chatState.mode = 'normal';
      return lang === 'ar' ? 'تم الإلغاء. كيف أقدر أساعدك؟' : 'Cancelled. How else can I help?';
    }
    return analyzeJobDescription(raw, lang);
  }
  if (chatState.mode === 'awaiting_scope') {
    if (has(['cancel', 'back', 'الغاء', 'رجوع'])) {
      chatState.mode = 'normal';
      return lang === 'ar' ? 'تم الإلغاء. كيف أقدر أساعدك؟' : 'Cancelled. How else can I help?';
    }
    return analyzeClientNeed(raw, lang);
  }

  // 2. Auto-detect pasted Job Description (>= 75 chars with role/requirement signals)
  if (raw.length >= 75 && has(['responsibilities', 'requirements', 'qualifications', 'seeking', 'hiring', 'role', 'candidate', 'power bi', 'sql', 'مطلوب', 'متطلبات', 'المؤهلات', 'وظيفه', 'خبره في'])) {
    return analyzeJobDescription(raw, lang);
  }

  // 3. Explicit JD Matcher trigger
  if (has(['match a job', 'job description', 'jd match', 'fit score', 'طابق وصف', 'وصف وظيفه', 'نسبه التطابق', 'مناسب للوظيفه'])) {
    chatState.mode = 'awaiting_jd';
    return lang === 'ar'
      ? `🎯 ممتاز! <strong>الصق وصف الوظيفة (Job Description)</strong> أو المهارات المطلوبة في الرسالة الجاية، وهحسبلك فوراً نسبة تطابق محمود + أقرب المشاريع اللي تثبت خبرته.`
      : `🎯 Ready! <strong>Paste the Job Description</strong> or key skill requirements in your next message, and I'll score Mahmoud's fit and surface the closest matching case studies.`;
  }

  // 4. Explicit Client Solution Recommender trigger
  if (has(['recommend a solution', 'pick the right', 'right bi service', 'for my company', 'رشح لي حل', 'الخدمه المناسبه', 'لشركتي', 'مشكله بيانات'])) {
    chatState.mode = 'awaiting_scope';
    return lang === 'ar'
      ? `🧩 احكيلي في سطر أو سطرين إيه التحدي اللي عندكم (مثلاً: <em>"تقارير المبيعات في إكسل متلخبطة ومحتاجين داشبورد Power BI"</em> أو <em>"عايزين نقيس ROAS الإعلانات"</em>) وهقولك أنسب خدمة ومشروع مشابه!`
      : `🧩 Tell me in 1–2 sentences what your team is struggling with (e.g., <em>"Messy Excel sales reports that need automated Power BI dashboards"</em> or <em>"Tracking Meta &amp; TikTok ROAS"</em>) and I'll recommend the best service &amp; matching system!`;
  }

  // 5. Auto-detect client problem statement (medium sentence expressing a need)
  if (q.split(' ').length >= 5 && has(['we need', 'our team', 'my company', 'messy', 'struggling', 'automate our', 'build us', 'عايزين', 'محتاجين', 'عندنا مشكله', 'في شركتنا', 'شيتات متلخبطه', 'نعمل داشبورد'])) {
    return analyzeClientNeed(raw, lang);
  }

  // 6. Contextual follow-ups based on lastTopic
  if (chatState.lastTopic === 'projects' && has(['first', '1st', 'radar', 'الاول', 'رادار'])) {
    return lang === 'ar'
      ? `فتحتلك تفاصيل <strong>الرادار التنفيذي للعقود والعملاء (464.29M جنيه)</strong>:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(0)">📊 فتح الـ Case Study الآن</button></div>`
      : `Opening <strong>Executive Radar — Contracts &amp; Clients 2026 (464.29M EGP)</strong>:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(0)">📊 Open Case Study Now</button></div>`;
  }
  if (chatState.lastTopic === 'projects' && has(['second', '2nd', 'finance', 'التاني', 'مالي'])) {
    return lang === 'ar'
      ? `تفاصيل <strong>مركز القيادة المالي ومتابعة العملاء (تحصيل 94.7%)</strong>:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(1)">📊 فتح الـ Case Study الآن</button></div>`
      : `Opening <strong>Executive Client &amp; Financial Command Center (94.7% collection)</strong>:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(1)">📊 Open Case Study Now</button></div>`;
  }
  if (chatState.lastTopic === 'plansee' && has(['how long', 'when', 'duration', 'dates', 'كام سنه', 'امتي', 'من امتي', 'مده'])) {
    return lang === 'ar'
      ? `انضم لـ <strong>PLANSEE</strong> في <strong>أبريل 2025</strong> كـ Senior Data Analyst، وتمت ترقيته إلى <strong>Lead Data Analyst</strong> في <strong>أبريل 2026</strong> وحتى الآن (يقود فريقاً من 5 محللين).`
      : `Mahmoud joined <strong>PLANSEE</strong> in <strong>April 2025</strong> as Senior Data Analyst and was promoted to <strong>Lead Data Analyst</strong> in <strong>April 2026</strong> (Present, leading a team of 5 analysts).`;
  }

  // 7. Data Lab / Live Code Samples Trigger
  if (has(['data lab', 'lab', 'dax sample', 'sql sample', 'what if', 'simulator', 'مختبر', 'امثله dax', 'امثله sql', 'محاكاه'])) {
    const tab = has(['sql']) ? 'sql' : has(['dax']) ? 'dax' : 'sim';
    chatState.lastTopic = 'lab';
    return lang === 'ar'
      ? `⚡ تقدر تجرب محاكي التوقعات (What-If Revenue &amp; Net Profit) وتنسخ أكواد <strong>DAX</strong> و <strong>SQL</strong> الحقيقية مباشرة من مختبر البيانات:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick gold" onclick="openLabFromChat('${tab}')">⚡ فتح مختبر البيانات</button><button type="button" class="chat-slot-pick" onclick="openLabFromChat('dax')">DAX</button><button type="button" class="chat-slot-pick" onclick="openLabFromChat('sql')">SQL</button></div>`
      : `⚡ Try the live What-If Revenue &amp; Net Profit simulator or inspect real production <strong>DAX</strong> &amp; <strong>SQL</strong> queries right inside the Data Lab:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick gold" onclick="openLabFromChat('${tab}')">⚡ Open Data Lab</button><button type="button" class="chat-slot-pick" onclick="openLabFromChat('dax')">DAX</button><button type="button" class="chat-slot-pick" onclick="openLabFromChat('sql')">SQL</button></div>`;
  }

  // 8. Live Cal.com Booking
  if (has(['nearest', 'next available', 'earliest', 'free slot', 'available slot', 'open slot', 'when are you free', 'book', 'reserve', 'schedule', 'appointment', 'call', 'cal.com', 'interview', 'اقرب معاد', 'اقرب ميعاد', 'معاد فاضي', 'ميعاد فاضي', 'مواعيد فاضيه', 'مواعيد متاحه', 'امتي فاضي', 'متاح امتي', 'احجز', 'حجز', 'عايز معاد', 'عايز ميعاد', 'مكالمه', 'كول', 'مقابله', 'انترفيو'])) {
    chatState.lastTopic = 'booking';
    return lang === 'ar'
      ? `كالندر محمود مربوط لحظياً بـ <strong>Google Calendar &amp; Google Meet</strong> عبر Cal.com عشان تختار الميعاد المناسب وتحجز بضغطة واحدة:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick gold" onclick="openBookingModal()">📅 فتح كالندر الحجز المباشر</button><a class="chat-slot-pick" href="${CAL_DIRECT_URL}" target="_blank" rel="noopener" style="text-decoration:none;">رابط Cal.com ↗</a></div>`
      : `Mahmoud's schedule is synced live with <strong>Google Calendar &amp; Google Meet</strong> via Cal.com so you can pick an open slot and book instantly:<div class="chat-slot-picks"><button type="button" class="chat-slot-pick gold" onclick="openBookingModal()">📅 Open Live Calendar</button><a class="chat-slot-pick" href="${CAL_DIRECT_URL}" target="_blank" rel="noopener" style="text-decoration:none;">Cal.com Direct ↗</a></div>`;
  }

  // 9. Greeting
  if (has(['hi', 'hello', 'hey', 'salam', 'اهلا', 'السلام', 'ازيك', 'مرحبا', 'صباح', 'مساء']) && q.split(' ').length <= 4) {
    return lang === 'ar'
      ? "أهلاً بك! 👋 تقدر تسألني عن مشاريع محمود، تلصق وصف وظيفة لمطابقته فوراً، أو تشرح تحدي بيانات في شركتك وأرشحلك الحل."
      : "Hello! 👋 Ask about Mahmoud's enterprise BI systems, paste a Job Description for an instant fit score, or describe your data challenge!";
  }

  const out = [];
  if (has(['price', 'pricing', 'cost', 'rate', 'budget', 'quote', 'fees', 'سعر', 'اسعار', 'تكلفه', 'بكام', 'ميزانيه', 'تسعير'])) {
    chatState.lastTopic = 'pricing';
    out.push(lang === 'ar'
      ? `<strong>التسعير ونطاق العمل:</strong> يعتمد على حجم مصادر البيانات وعدد اللوحات ومستوى الأتمتة. أسرع طريقة هي مكالمة استكشافية 30 دقيقة (أو إرسال ملخص سريع) لتحديد النطاق والتكلفة بدقة.<div class="chat-slot-picks"><button type="button" class="chat-slot-pick gold" onclick="openBookingModal()">📅 احجز مكالمة 30 دقيقة</button><button type="button" class="chat-slot-pick" onclick="prefillContactFromChat('1-on-1 Data & BI Consulting', 'Requesting project scope and pricing estimate.')">⚡ اطلب عرض سعر</button></div>`
      : `<strong>Pricing &amp; Scoping:</strong> Depends on data sources, semantic model complexity, and automation scope. The fastest path is a focused 30-min call or quick brief so Mahmoud can share a clear proposal.<div class="chat-slot-picks"><button type="button" class="chat-slot-pick gold" onclick="openBookingModal()">📅 Reserve 30-Min Call</button><button type="button" class="chat-slot-pick" onclick="prefillContactFromChat('1-on-1 Data & BI Consulting', 'Requesting project scope and pricing estimate.')">⚡ Request Proposal</button></div>`);
  }
  if (has(['available', 'remote', 'relocate', 'hire', 'full time', 'part time', 'contract', 'متاح', 'ريموت', 'عن بعد', 'توظيف', 'شغل'])) {
    out.push(lang === 'ar'
      ? `<strong>التفرغ والعمل:</strong> محمود متاح حالياً للاستشارات الفردية (BI Advisory)، ومشاريع Power BI المتكاملة، وفرص القيادة الاستراتيجية (عن بُعد أو في القاهرة).`
      : `<strong>Availability:</strong> Mahmoud is open to executive BI consulting engagements, end-to-end Power BI system builds, and senior/lead advisory roles (remote globally or Cairo-based).`);
  }
  if (has(['project', 'dashboard', 'portfolio', 'radar', 'roas', 'work sample', 'systems', 'مشاريع', 'مشروع', 'داشبورد', 'لوحات', 'اعمال', 'شغله', 'انظمه'])) {
    chatState.lastTopic = 'projects';
    out.push(lang === 'ar'
      ? `<strong>أبرز 4 أنظمة BI مؤسسية (اضغط لفتح التفاصيل فوراً):</strong><br>• <strong>الرادار التنفيذي للعقود:</strong> 362 مشروعاً · 464.29M جنيه.<br>• <strong>مركز القيادة المالي:</strong> معدل تحصيل 94.7% عبر 877 عقداً.<br>• <strong>مركز قيادة التسويق:</strong> عائد 9.4x على Meta و TikTok.<br>• <strong>توقع تأخر المشاريع والمخزون:</strong> تقليص التأخير من 18.2 إلى 11.4 يوماً.<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(0)">01 الرادار التنفيذي</button><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(1)">02 المالي</button><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(2)">03 التسويق</button><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(3)">04 العمليات</button></div>`
      : `<strong>Top 4 Enterprise BI Systems (click any to open its Case Study):</strong><br>• <strong>Executive Radar:</strong> 362 projects · 464.29M EGP portfolio.<br>• <strong>Financial Command Center:</strong> 94.7% collection rate across 877 contracts.<br>• <strong>Marketing ROAS Center:</strong> 9.4x blended ROAS (Meta &amp; TikTok).<br>• <strong>Operations Delay Forecasting:</strong> Cut avg delay from 18.2 to 11.4 days.<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(0)">01 Radar</button><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(1)">02 Finance</button><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(2)">03 ROAS</button><button type="button" class="chat-slot-pick" onclick="openProjectFromChat(3)">04 Operations</button></div>`);
  }
  if (has(['منين', 'من فين', 'بلده', 'جنسيه', 'مصري', 'مصر', 'عايش', 'ساكن', 'مقيم', 'عنوان', 'القاهره', 'عين شمس', 'where is he from', 'from where', 'nationality', 'egypt', 'cairo', 'location', 'live', 'based', 'background'])) {
    out.push(lang === 'ar'
      ? `<strong>الموقع والجنسية:</strong> محمود <strong>${CV_PROFILE.nationalityAr}</strong>، مقيم في <strong>${CV_PROFILE.locationAr}</strong> وتخرّج من جامعة طنطا.`
      : `<strong>Location &amp; Origin:</strong> Mahmoud is <strong>${CV_PROFILE.nationalityEn}</strong>, based in <strong>${CV_PROFILE.locationEn}</strong> (Tanta University graduate).`);
  }
  if (has(['age', 'old', 'born', 'birth', 'عمر', 'سن', 'مولود', 'مواليد'])) {
    out.push(lang === 'ar'
      ? `<strong>العمر:</strong> مولود في <strong>21 مايو ${CV_PROFILE.birthYear}</strong> (عمره حالياً <strong>${calcAge()} سنة</strong>).`
      : `<strong>Age:</strong> Born <strong>May 21, ${CV_PROFILE.birthYear}</strong> (currently <strong>${calcAge()} years old</strong>).`);
  }
  if (has(['plansee', 'بلان سي'])) {
    chatState.lastTopic = 'plansee';
    out.push(lang === 'ar'
      ? `<strong>PLANSEE:</strong> يعمل حالياً كـ <strong>Lead Data Analyst</strong> (من أبريل 2026) بعد ترقيته من <strong>Senior Data Analyst</strong> (أبريل 2025 – مارس 2026)؛ يقود فريقاً من <strong>5 محللين</strong> وخفّض وقت إعداد التقارير بأكثر من <strong>40%</strong> عبر أنظمة Power BI المركزية.`
      : `<strong>PLANSEE:</strong> Currently <strong>Lead Data Analyst</strong> (Apr 2026 – Present), promoted from <strong>Senior Data Analyst</strong> (Apr 2025 – Mar 2026); leads a <strong>team of 5 analysts</strong> and cut reporting cycle time by <strong>40%+</strong> via centralized Power BI automation.`);
  }
  if (has(['emprator', 'elemprator', 'embrator', 'sammakia', 'الامبراطور', 'سماقيه'])) {
    out.push(lang === 'ar'
      ? `<strong>Embrator — سماقية إخوان (ديسمبر 2023 – يناير 2025):</strong> Data Analyst؛ طوّر تقارير Power BI و Excel ساهمت في <strong>زيادة الصادرات 20%</strong> وتقليل <strong>تكلفة اللوجستيات 15%</strong>.`
      : `<strong>Embrator — Sammakia Bros. Co. (Dec 2023 – Jan 2025):</strong> Data Analyst — built Power BI &amp; Excel sales/forecasting systems driving <strong>+20% export growth</strong> and <strong>-15% logistics cost reduction</strong>.`);
  }
  if (has(['data chart', 'instructor', 'teaching', 'داتا شارت', 'محاضر', 'تدريس'])) {
    out.push(lang === 'ar'
      ? `<strong>Data Chart (02/2024 – الآن):</strong> محاضر تحليل بيانات (SQL, Excel, Power BI, Statistics).`
      : `<strong>Data Chart (02/2024 – Present):</strong> Data Analyst Instructor teaching SQL, Excel, Power BI &amp; Statistics.`);
  }
  if (has(['experience', 'years', 'freelance', 'career', 'history', 'خبره', 'خبرات', 'سنين', 'فريلانس', 'مسيره']) && !has(['plansee', 'emprator', 'embrator', 'data chart'])) {
    chatState.lastTopic = 'experience';
    out.push(lang === 'ar'
      ? `<strong>الخبرات:</strong> خبرة تتجاوز <strong>7–8 سنوات</strong> مع +25 شركة و+150 لوحة تحكم، يقود حالياً فريقاً من 5 محللين في <strong>PLANSEE</strong> (Lead Data Analyst · تقليل وقت التقارير +40%)، ومحاضر في <strong>Data Chart</strong>، وسابقاً في <strong>Embrator</strong> (+20% صادرات / -15% تكلفة لوجستيات).<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="jumpToSectionFromChat('#tl')">🧭 عرض المسيرة المهنية ↓</button></div>`
      : `<strong>Experience:</strong> <strong>7+ years</strong> across 25+ companies &amp; 150+ dashboards — leading 5 analysts at <strong>PLANSEE</strong> (40%+ faster reporting), instructing at <strong>Data Chart</strong>, and driving <strong>+20% exports / -15% logistics costs</strong> at <strong>Embrator</strong>.<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="jumpToSectionFromChat('#tl')">🧭 View Timeline ↓</button></div>`);
  }
  if (has(['education', 'university', 'tanta', 'degree', 'تعليم', 'جامعه', 'طنطا', 'احصاء'])) {
    out.push(lang === 'ar' ? `<strong>التعليم:</strong> ${CV_PROFILE.educationAr}.` : `<strong>Education:</strong> ${CV_PROFILE.educationEn}.`);
  }
  if (has(['cert', 'course', 'iiba', 'cbda', 'datacamp', 'data camp', 'cisco', 'stanford', 'ibm', 'itida', 'amcham', 'شهاده', 'شهادات', 'كورس', 'كورسات', 'اعتماد', 'داتا كامب'])) {
    chatState.lastTopic = 'certs';
    out.push((lang === 'ar' ? '<strong>الشهادات والاعتمادات الدولية:</strong><br>' : '<strong>Accredited Licenses &amp; Certifications:</strong><br>') + CV_PROFILE.certifications.map(c => `• ${c.name} (${c.date})`).join('<br>') + `<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="jumpToSectionFromChat('#certs')">🏅 قسم الشهادات ↓</button></div>`);
  }
  if (has(['skill', 'tool', 'tech', 'stack', 'power bi', 'powerbi', 'powrbi', 'pbi', 'dax', 'sql', 'python', 'excel', 'مهاره', 'مهارات', 'ادوات', 'باور', 'بايثون', 'اكسل', 'اكسيل'])) {
    chatState.lastTopic = 'skills';
    out.push((lang === 'ar' ? '<strong>المهارات الأساسية:</strong> ' : '<strong>Core Stack &amp; Skills:</strong> ') + CV_PROFILE.skills.join(' · ') + `<div class="chat-slot-picks"><button type="button" class="chat-slot-pick" onclick="openLabFromChat('dax')">⚡ DAX &amp; SQL Lab</button></div>`);
  }
  if (has(['cv', 'resume', 'pdf', 'download', 'سي في', 'سيره ذاتيه', 'تحميل'])) {
    out.push(lang === 'ar'
      ? `<a href='Mahmoud Basha.pdf' download='Mahmoud Basha - CV.pdf'><strong>تحميل CV محمود باشا (PDF) ↓</strong></a>`
      : `<a href='Mahmoud Basha.pdf' download='Mahmoud Basha - CV.pdf'><strong>Download Mahmoud Basha CV (PDF) ↓</strong></a>`);
  }
  if (has(['contact', 'email', 'phone', 'whatsapp', 'linkedin', 'github', 'تواصل', 'ايميل', 'رقم', 'واتساب', 'لينكد'])) {
    out.push(
      `• Email: <a href='mailto:${CV_PROFILE.email}'>${CV_PROFILE.email}</a><br>` +
      `• WhatsApp: <a href='${CV_PROFILE.whatsapp}' target='_blank' rel='noopener'>${CV_PROFILE.phone}</a><br>` +
      `• LinkedIn: <a href='${CV_PROFILE.linkedin}' target='_blank' rel='noopener'>linkedin.com/in/mahmoud-basha36</a><br>` +
      `• GitHub: <a href='${CV_PROFILE.github}' target='_blank' rel='noopener'>github.com/Mbasha36</a>`
    );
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
  if (reset) {
    chatState.mode = 'normal';
    chatState.lastTopic = null;
    chatMessages.innerHTML = '';
    appendChat(d.intro, 'bot');
  }
}

function handleAsk(t) {
  const tr = t.trim();
  if (!tr) return;
  appendChat(escapeHtml(tr), 'user');
  setTimeout(() => appendChat(getAiReply(tr), 'bot'), 180);
}

if ($('#chatForm')) {
  $('#chatForm').addEventListener('submit', e => {
    e.preventDefault();
    handleAsk($('#chatInput').value);
    $('#chatInput').value = '';
  });
}
if ($('#chatLangBtn')) {
  $('#chatLangBtn').addEventListener('click', () => {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if ($('#chatVoiceBtn')) $('#chatVoiceBtn').classList.remove('speaking');
    chatLang = chatLang === 'en' ? 'ar' : 'en';
    renderChatUI(true);
  });
}
if ($('#guideBubbleClose')) $('#guideBubbleClose').addEventListener('click', () => $('#guideBubbleWrap').classList.add('hidden'));
if ($('#chatCloseBtn')) {
  $('#chatCloseBtn').addEventListener('click', () => {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if ($('#chatVoiceBtn')) $('#chatVoiceBtn').classList.remove('speaking');
    chatPanel.classList.remove('open');
  });
}
if ($('#guideOrbBtn')) {
  $('#guideOrbBtn').addEventListener('click', () => {
    if (!chatInitialized) { renderChatUI(true); chatInitialized = true; }
    const open = chatPanel.classList.toggle('open');
    if (open && $('#guideBubbleWrap')) $('#guideBubbleWrap').classList.add('hidden');
  });
}
if ($('#chatAboutBtn')) $('#chatAboutBtn').addEventListener('click', () => { chatPanel.classList.remove('open'); openModal('#aboutModal'); });
if ($('#chatBookBtn')) $('#chatBookBtn').addEventListener('click', openBookingModal);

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
    u.pitch = 0.9;
    u.rate = 0.96;
    const done = () => $('#chatVoiceBtn').classList.remove('speaking');
    u.onstart = () => $('#chatVoiceBtn').classList.add('speaking');
    u.onend = done;
    u.onerror = done;
    speechSynthesis.speak(u);
  });
}

/* ===== 9. KEYBOARD NAVIGATION, SAVED LANGUAGE RESTORE & ESCAPE HANDLER ===== */
try {
  const savedLang = localStorage.getItem('mb_lang');
  if (savedLang === 'ar') applySiteLanguage('ar', false);
} catch (e) {}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMenuDropdown();
    ['#labModal', '#aboutModal', '#fsModal'].forEach(closeModal);
    if (chatPanel) chatPanel.classList.remove('open');
    startCfAuto();
  }
  const anyModalOpen = $$('.modal-bg.open').length > 0;
  const inInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
  if (!anyModalOpen && !inInput) {
    if (e.key === 'ArrowRight') goCf(cfIdx + 1);
    else if (e.key === 'ArrowLeft') goCf(cfIdx - 1);
  }
});
