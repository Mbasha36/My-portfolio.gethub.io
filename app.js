/* v11 */
/* ==========================================================================
   Mahmoud Basha | Lead Data Analyst — Interactive App Logic
   ========================================================================== */

/* ===== 1. SMART IMAGE RESOLVER (images/ -> root -> fallback) ===== */
function attachSmartImage(imgEl, baseName, onAllFailed) {
  const candidates = [
    `images/${baseName}`,
    baseName,
    `images/${baseName.replace(/\.jpg$/i, '.png')}`,
    `images/${baseName.replace(/\.jpg$/i, '.jpeg')}`,
    `images/${baseName.replace(/\.png$/i, '.jpg')}`
  ];
  let idx = 0;
  imgEl.onerror = () => {
    idx++;
    if (idx < candidates.length) imgEl.src = candidates[idx];
    else if (typeof onAllFailed === 'function') onAllFailed();
  };
  imgEl.src = candidates[0];
}

document.querySelectorAll('.mb-photo').forEach(img => {
  attachSmartImage(img, 'Mahmoud Basha.jpg', () => {
    img.style.display = 'none';
    const fb = document.getElementById('heroFallback');
    if (fb) fb.classList.add('show');
  });
});

/* ===== 2. INTRO DISMISSAL ===== */
const intro = document.getElementById('intro-screen');
function closeIntro() { if (intro) intro.classList.add('done'); }
const skipBtn = document.getElementById('skipIntroBtn');
if (skipBtn) skipBtn.addEventListener('click', closeIntro);
setTimeout(closeIntro, 1950);

/* ===== 3. MOBILE MENU ===== */
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
menuToggle.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileDrawer.classList.remove('open')));

/* ===== 4. LIQUID GLASS MOUSE SHEEN ===== */
document.querySelectorAll('.glass').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

/* ===== 5. DATA ANALYST LAB (WHAT-IF + TELEMETRY + TABS + COPY) ===== */
document.querySelectorAll('.lab-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.lab-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.lab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

const rngGrowth = document.getElementById('rngGrowth');
const rngMargin = document.getElementById('rngMargin');
const telemetryEl = document.getElementById('chartTelemetry');

function updateSim() {
  const g = parseInt(rngGrowth.value, 10);
  const m = parseInt(rngMargin.value, 10);

  document.getElementById('lblGrowth').textContent = (g >= 0 ? '+' : '') + g + '%';
  document.getElementById('lblMargin').textContent = m + '%';

  const baseRev = 733; // $733K base -> at +22% = $894K
  const rev = Math.round(baseRev * (1 + g / 100));
  const targetRev = 748;
  const vsTarget = (((rev - targetRev) / targetRev) * 100);

  document.getElementById('kpiRev').textContent = '$' + rev + 'K';
  document.getElementById('kpiMargin').textContent = m.toFixed(1) + '%';
  document.getElementById('kpiTarget').textContent = (vsTarget >= 0 ? '+' : '') + vsTarget.toFixed(1) + '%';

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const pts = months.map((_, i) => Math.max(18, Math.min(125, 40 * (1 + Math.sin(i * 0.6) * 0.12 + (i * (g / 100) / 10)))));
  const tgt = months.map((_, i) => Math.max(18, Math.min(125, 36 * (1 + i * 0.042))));
  const maxV = Math.max(...pts, ...tgt, 90);
  const coords = pts.map((v, i) => `${24 + i * 43},${124 - (v / maxV) * 90}`);
  const tCoords = tgt.map((v, i) => `${24 + i * 43},${124 - (v / maxV) * 90}`);

  const svg = document.getElementById('simChart');
  svg.innerHTML = `
    <defs>
      <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.38"/>
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.01"/>
      </linearGradient>
    </defs>
    <path d="M24,124 L${coords.join(' L')} L497,124 Z" fill="url(#sg)"/>
    <path d="M${tCoords.join(' L')}" fill="none" stroke="#2DD4BF" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.72"/>
    <path d="M${coords.join(' L')}" fill="none" stroke="#F7DC94" stroke-width="2.8" stroke-linecap="round"/>
    ${pts.map((v, i) => {
      const mVal = ((rev / 12) * (v / 50)).toFixed(1);
      const x = 24 + i * 43;
      const y = 124 - (v / maxV) * 90;
      return `<g class="sim-pt" data-m="${months[i]}" data-v="$${mVal}K" style="cursor:pointer;">
        <circle cx="${x}" cy="${y}" r="12" fill="transparent"/>
        <circle cx="${x}" cy="${y}" r="3.6" fill="#F7DC94" stroke="#05080F" stroke-width="1.2"/>
        <text x="${x}" y="141" text-anchor="middle" fill="#8B97AE" font-size="9" font-family="JetBrains Mono">${months[i]}</text>
      </g>`;
    }).join('')}
  `;

  svg.querySelectorAll('.sim-pt').forEach(pt => {
    const show = () => {
      if (telemetryEl) telemetryEl.textContent = `${pt.dataset.m}: ${pt.dataset.v}`;
    };
    pt.addEventListener('mouseenter', show);
    pt.addEventListener('click', show);
  });
}

[rngGrowth, rngMargin].forEach(el => el.addEventListener('input', updateSim));
updateSim();

document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById(`code-${btn.dataset.copy}`).innerText).then(() => {
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = 'Copy', 1500);
    });
  });
});

/* ===== 6. DASHBOARDS (8 REAL IMAGES + 2 NATIVE POWER BI) ===== */
function makeNativeMarketing() {
  return `<div class="pbi-scaler"><div class="pbi-canvas">
    <div class="pbi-topbar">
      <div style="font-weight:800;font-size:15px;">Marketing & Lead-Gen Command Center — Meta & TikTok</div>
      <div style="font-size:11px;color:#D9AE4F;font-family:JetBrains Mono;">FY 2026 · LIVE ROAS MODEL</div>
    </div>
    <div class="pbi-kpi-row" style="grid-template-columns:repeat(5,1fr);">
      <div class="pbi-kpi"><div class="lbl">Total Ad Spend</div><div class="val" style="color:#F7DC94;">4.82M EGP</div><div class="sub">Meta 68% · TikTok 32%</div></div>
      <div class="pbi-kpi"><div class="lbl">Qualified Leads</div><div class="val" style="color:#38BDF8;">18,420</div><div class="sub">+24.6% MoM</div></div>
      <div class="pbi-kpi"><div class="lbl">Avg Cost / Lead</div><div class="val" style="color:#2DD4BF;">261.7 EGP</div><div class="sub">-11.4% vs Target</div></div>
      <div class="pbi-kpi"><div class="lbl">Closed Deals</div><div class="val">412</div><div class="sub">2.24% Lead-to-Deal</div></div>
      <div class="pbi-kpi"><div class="lbl">Blended ROAS</div><div class="val" style="color:#2DD4BF;">9.4x</div><div class="sub">45.3M Attributed Rev</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1.35fr 1fr;gap:12px;flex:1;">
      <div class="pbi-panel">
        <div class="pbi-panel-title"><span>Monthly Leads vs. CPL Trend</span><span style="color:#2DD4BF;">Meta & TikTok Combined</span></div>
        <svg viewBox="0 0 500 185" style="width:100%;height:185px;">
          ${[72,94,118,108,136,148,162,155].map((h,i)=>`
            <rect x="${22+i*58}" y="${165-h}" width="32" height="${h}" rx="4" fill="${i%2?'#38BDF8':'#D9AE4F'}" opacity="0.88"/>
            <text x="${38+i*58}" y="${159-h}" text-anchor="middle" fill="#E2E8F0" font-size="10">${(1.4+i*0.32).toFixed(1)}K</text>
            <text x="${38+i*58}" y="180" text-anchor="middle" fill="#8B97AE" font-size="10">${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'][i]}</text>
          `).join('')}
        </svg>
      </div>
      <div class="pbi-panel">
        <div class="pbi-panel-title"><span>Campaign Funnel Efficiency</span><span style="color:#F7DC94;">Top Channels</span></div>
        <table class="pbi-table">
          <thead><tr><th>Campaign</th><th>Spend</th><th>Leads</th><th>ROAS</th></tr></thead>
          <tbody>
            <tr><td>Interior Luxury — Meta</td><td>1.95M</td><td>7,410</td><td style="color:#2DD4BF;font-weight:700;">11.2x</td></tr>
            <tr><td>Smart Home IoT — TikTok</td><td>1.14M</td><td>4,890</td><td style="color:#2DD4BF;font-weight:700;">8.9x</td></tr>
            <tr><td>Retargeting Lookalike</td><td>0.88M</td><td>3,620</td><td style="color:#F7DC94;font-weight:700;">10.1x</td></tr>
            <tr><td>Turnkey Finishing Promo</td><td>0.85M</td><td>2,500</td><td style="color:#38BDF8;font-weight:700;">7.4x</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div></div>`;
}

function makeNativeOperations() {
  return `<div class="pbi-scaler"><div class="pbi-canvas">
    <div class="pbi-topbar">
      <div style="font-weight:800;font-size:15px;">Operations & Project Delay Forecasting — PlanSee 2026</div>
      <div style="font-size:11px;color:#2DD4BF;font-family:JetBrains Mono;">INVENTORY & SCHEDULE RISK</div>
    </div>
    <div class="pbi-kpi-row" style="grid-template-columns:repeat(4,1fr);">
      <div class="pbi-kpi"><div class="lbl">Active Site Projects</div><div class="val" style="color:#F7DC94;">133</div><div class="sub">84% On Schedule</div></div>
      <div class="pbi-kpi"><div class="lbl">Projected Avg Delay</div><div class="val" style="color:#F43F5E;">11.4 Days</div><div class="sub">Down from 18.2 Days</div></div>
      <div class="pbi-kpi"><div class="lbl">Fast-Moving Stock</div><div class="val" style="color:#2DD4BF;">64.2%</div><div class="sub">Turnover: 6.8x / yr</div></div>
      <div class="pbi-kpi"><div class="lbl">Dead Stock Exposure</div><div class="val" style="color:#38BDF8;">1.84M EGP</div><div class="sub">Flagged for Clearance</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1.25fr;gap:12px;flex:1;">
      <div class="pbi-panel">
        <div class="pbi-panel-title"><span>Stock Movement Classification</span><span>Ledger Value</span></div>
        <div style="display:grid;gap:12px;margin-top:16px;">
          ${[['Fast Moving (A)','64.2%','#2DD4BF',86],['Medium Moving (B)','21.8%','#38BDF8',54],['Slow Moving (C)','9.4%','#D9AE4F',32],['Dead Stock (D)','4.6%','#F43F5E',18]].map(r=>`
            <div>
              <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;"><span>${r[0]}</span><strong>${r[1]}</strong></div>
              <div style="height:10px;background:rgba(255,255,255,.07);border-radius:99px;overflow:hidden;"><div style="width:${r[3]}%;height:100%;background:${r[2]};"></div></div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="pbi-panel">
        <div class="pbi-panel-title"><span>High-Risk Delay Forecast Watchlist</span><span style="color:#F43F5E;">Deviation Model</span></div>
        <table class="pbi-table">
          <thead><tr><th>Project ID</th><th>Site Lead</th><th>Completion</th><th>Est. Delay</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>PS-2026-041</td><td class="blur-name">Eng. Karim M.</td><td>72%</td><td style="color:#F43F5E;font-weight:700;">+19 Days</td><td>Critical</td></tr>
            <tr><td>PS-2026-089</td><td class="blur-name">Eng. Salma A.</td><td>85%</td><td style="color:#D9AE4F;font-weight:700;">+8 Days</td><td>Watchlist</td></tr>
            <tr><td>PS-2026-104</td><td class="blur-name">Eng. Tarek H.</td><td>91%</td><td style="color:#2DD4BF;font-weight:700;">+2 Days</td><td>On Track</td></tr>
            <tr><td>PS-2026-118</td><td class="blur-name">Eng. Omar S.</td><td>64%</td><td style="color:#F43F5E;font-weight:700;">+15 Days</td><td>Critical</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div></div>`;
}

function makeGenericFallback(p) {
  return `<div class="pbi-scaler"><div class="pbi-canvas" style="justify-content:center;align-items:center;text-align:center;">
    <div style="padding:10px 18px;border-radius:99px;border:1px solid rgba(217,174,79,.4);color:#F7DC94;font-family:JetBrains Mono;font-size:12px;">${p.tool}</div>
    <h3 style="font-size:28px;margin:14px 0 8px;font-family:Bricolage Grotesque;">${p.title}</h3>
    <p style="max-width:560px;color:#9BA9C0;font-size:14px;margin:0 0 18px;">${p.desc}</p>
    <div style="font-family:JetBrains Mono;font-size:12px;color:#2DD4BF;">Upload images/${p.img} to GitHub</div>
  </div></div>`;
}

const PROJECTS = [
  { title: "Executive Radar — Contracts & Clients 2026", tool: "Power BI · DAX · Arabic Executive UI", desc: "CEO radar monitoring 362 total projects, 464.29M total contract value, 27.62M AR receivables, 21 execution-without-contract alerts, and account manager risk scoring.", img: "555726.jpg", masks: [{ left: "4%", top: "30%", width: "8%", height: "25%" }, { left: "11%", top: "64%", width: "26%", height: "31%" }] },
  { title: "Executive Client & Financial Command Center", tool: "Power BI · Financial Modeling", desc: "Command center tracking 462.4M EGP total contract sales, 94.7% collection rate, -24.3M payable accounts, -3.5M bad-debt exposure, and top 25 client concentration matrix.", img: "555727.jpg", masks: [{ left: "4%", top: "69%", width: "11%", height: "23%" }, { left: "6%", top: "33%", width: "51%", height: "25%" }] },
  { title: "Home Decor — Sales & Payment Analytics", tool: "Power BI · Interactive Slicers", desc: "Retail profitability dashboard analyzing 37K total profit across 500 orders and 17 categories, highlighting COD (43.74%) vs UPI (20.61%) payment share and top cities.", img: "Screenshot_20240308_222848.png" },
  { title: "Vrinda Clothing Studio — Profit & Orders", tool: "Power BI · E-Commerce Analytics", desc: "Full e-commerce performance tracker covering 20M profit, 28.47K orders, 690.61 average profit per unit, gender split, size breakdown, and channel attribution.", img: "Screenshot (9).png" },
  { title: "X Company — National Sales & COGS Dashboard", tool: "Excel · Power Pivot · Maps", desc: "Comprehensive sales overview tracking 2.29M total sales, 2.15M COGS, 9,994 orders, 793 customers, geographic state mapping, and multi-year trends.", img: "Screenshot_20240308_222923.png" },
  { title: "MENA Regional Sales & Profit Dashboard", tool: "Excel · Dynamic Dashboards", desc: "Regional profitability model across UAE, Saudi Arabia, Egypt, Algeria, Morocco, and Iraq tracking $39.78M total profit, 4,219 customers, and Corporate vs Consumer mix.", img: "Screenshot_20240308_222939.png" },
  { title: "Spotify Tracks & Audio Features Dashboard", tool: "Power BI · Custom Dark UI", desc: "Interactive music analytics dashboard exploring 952 tracks across energy, speechiness, and liveness trends, Major vs Minor key distribution, and top tracks.", img: "Screenshot_20240501_235357.png" },
  { title: "Retail Revenue & Discount Strategy Dashboard", tool: "Excel · Customer Segmentation", desc: "Revenue and promotional analytics tracking $232.9K revenue, $59.8 average order value, 3.8 rating, discount share, shipping preferences, and seasonal income.", img: "Screenshot_20240606_142917.jpg" },
  { title: "Marketing & Lead-Gen Command Center", tool: "Power BI · Meta & TikTok ROAS", desc: "Executive marketing report built for CEO & Marketing Manager tracking 4.82M EGP spend, 18,420 qualified leads, 261.7 EGP CPL, and 9.4x blended ROAS.", native: makeNativeMarketing },
  { title: "Operations & Project Delay Forecasting", tool: "Power BI · Predictive DAX · Inventory", desc: "Operational control tower projecting final site delays from live schedule deviation rates alongside Fast/Medium/Slow/Dead stock classification.", native: makeNativeOperations }
];

let activeIdx = 0, autoTimer = null;
const stage = document.getElementById('carouselStage');
const dotsWrap = document.getElementById('carouselDots');

function buildCarousel() {
  stage.innerHTML = ''; dotsWrap.innerHTML = '';
  PROJECTS.forEach((p, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide-item';
    if (p.img) {
      const img = document.createElement('img');
      img.className = 'real-shot'; img.alt = p.title;
      attachSmartImage(img, p.img, () => { slide.innerHTML = makeGenericFallback(p); scaleAllPBI(); });
      slide.appendChild(img);
      if (p.masks) p.masks.forEach(m => { const mask = document.createElement('div'); mask.className = 'privacy-mask'; Object.assign(mask.style, m); slide.appendChild(mask); });
    } else if (p.native) slide.innerHTML = p.native();

    slide.addEventListener('click', () => (i === activeIdx ? openFullscreen(i) : goToSlide(i)));
    stage.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'dot'; dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  updateCarousel(); scaleAllPBI();
}

function scaleAllPBI() {
  document.querySelectorAll('.pbi-scaler').forEach(scaler => {
    const canvas = scaler.querySelector('.pbi-canvas');
    if (canvas) canvas.style.transform = `scale(${(scaler.clientWidth || 720) / 960})`;
  });
}
window.addEventListener('resize', scaleAllPBI);

function updateCarousel() {
  const n = PROJECTS.length;
  stage.querySelectorAll('.slide-item').forEach((s, i) => {
    s.classList.remove('active', 'prev', 'next', 'far-prev', 'far-next');
    const diff = (i - activeIdx + n) % n;
    if (diff === 0) s.classList.add('active');
    else if (diff === 1) s.classList.add('next');
    else if (diff === n - 1) s.classList.add('prev');
    else if (diff <= n / 2) s.classList.add('far-next');
    else s.classList.add('far-prev');
  });
  dotsWrap.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === activeIdx));
  const p = PROJECTS[activeIdx];
  const card = document.getElementById('slideInfoCard');
  card.style.animation = 'none'; void card.offsetWidth; card.style.animation = 'popUpCard 0.42s cubic-bezier(.22,1,.36,1)';
  document.getElementById('infoIndex').textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${n}`;
  document.getElementById('infoTool').textContent = p.tool;
  document.getElementById('infoTitle').textContent = p.title;
  document.getElementById('infoDesc').textContent = p.desc;
}

function goToSlide(idx) { activeIdx = (idx + PROJECTS.length) % PROJECTS.length; updateCarousel(); restartAuto(); }
function restartAuto() { clearInterval(autoTimer); autoTimer = setInterval(() => { activeIdx = (activeIdx + 1) % PROJECTS.length; updateCarousel(); }, 3000); }

document.getElementById('prevSlide').addEventListener('click', () => goToSlide(activeIdx - 1));
document.getElementById('nextSlide').addEventListener('click', () => goToSlide(activeIdx + 1));
stage.addEventListener('mouseenter', () => clearInterval(autoTimer));
stage.addEventListener('mouseleave', restartAuto);

let touchStartX = 0;
stage.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; clearInterval(autoTimer); }, { passive: true });
stage.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) goToSlide(activeIdx + (dx < 0 ? 1 : -1)); else restartAuto();
}, { passive: true });



const fsModal = document.getElementById('fsModal');
function openFullscreen(i) {
  const p = PROJECTS[i];
  document.getElementById('fsTool').textContent = p.tool;
  document.getElementById('fsTitle').textContent = p.title;
  document.getElementById('fsDesc').textContent = p.desc;
  const media = document.getElementById('fsMedia'); media.innerHTML = '';
  if (p.img) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;background:#090C12;';
    const img = document.createElement('img');
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
    attachSmartImage(img, p.img, () => { media.innerHTML = makeGenericFallback(p); scaleAllPBI(); });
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
  } else if (p.native) media.innerHTML = p.native();
  fsModal.classList.add('open'); clearInterval(autoTimer); setTimeout(scaleAllPBI, 40);
}
document.getElementById('openFullscreenBtn').addEventListener('click', () => openFullscreen(activeIdx));
document.getElementById('closeFsModal').addEventListener('click', () => { fsModal.classList.remove('open'); restartAuto(); });
fsModal.addEventListener('click', e => { if (e.target === fsModal) { fsModal.classList.remove('open'); restartAuto(); } });

buildCarousel(); restartAuto();

/* ===== 7. INTERACTIVE RULE-BASED AVATAR CHAT ASSISTANT (EN / AR) ===== */
const guideBubbleWrap = document.getElementById('guideBubbleWrap');
const guideBubbleText = document.getElementById('guideBubbleText');
const guideBubbleClose = document.getElementById('guideBubbleClose');
const guideOrbBtn = document.getElementById('guideOrbBtn');
const avatarArm = document.getElementById('avatar-arm');

const chatPanel = document.getElementById('chatPanel');
const chatMessages = document.getElementById('chatMessages');
const chatChips = document.getElementById('chatChips');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatLangBtn = document.getElementById('chatLangBtn');
const chatCloseBtn = document.getElementById('chatCloseBtn');
const chatVoiceBtn = document.getElementById('chatVoiceBtn');

let chatLang = 'en'; // Default English, toggleable to Arabic
let bubbleMuted = false;
let chatInitialized = false;

const CHAT_DATA = {
  en: {
    title: "Mahmoud's Assistant",
    sub: "Instant Portfolio Guide",
    langBtn: "عربي",
    placeholder: "Ask about skills, pricing, CV...",
    cvBtn: "📄 CV",
    summaryBtn: "📋 Summary",
    contactBtn: "✉️ Contact",
    intro: "Hi! I'm Mahmoud Basha's portfolio guide. I'm a Lead Data Analyst at PlanSee (Cairo) specializing in Power BI, DAX, SQL, Excel & Python. Pick a quick question below or type your own!",
    voiceIntro: "Good day. Analytics interface online. Welcome to Mahmoud Basha's executive portfolio. Mahmoud is a Lead Data Analyst specializing in Power BI, DAX, SQL, and automated reporting systems. All dashboards are ready for inspection. How may I assist you?",
    chips: [
      { label: "Experience & Role", q: "What is your experience?" },
      { label: "Skills & Tools", q: "What tools and skills do you use?" },
      { label: "Pricing & Timeline", q: "How much does a project cost and how long does it take?" },
      { label: "Availability", q: "Are you open to opportunities?" },
      { label: "Download CV", q: "Can I download your CV?" }
    ],
    fallback: "I can answer questions about Mahmoud's experience, skills, dashboards, pricing, availability, or CV. For a custom question, <a href='#contact' onclick='closeChatToContact()'>send a message directly here</a>."
  },
  ar: {
    title: "مساعد محمود باشا",
    sub: "دليل البورتفوليو التفاعلي",
    langBtn: "EN",
    placeholder: "اسأل عن الخبرات، الأسعار، الـ CV...",
    cvBtn: "📄 الـ CV",
    summaryBtn: "📋 ملخص",
    contactBtn: "✉️ تواصل",
    intro: "أهلاً بك! أنا المساعد التفاعلي لبورتفوليو محمود باشا (Lead Data Analyst في PlanSee). اختر سؤالاً سريعاً من الأسفل أو اكتب سؤالك عن الخبرات، الأدوات، الأسعار أو تحميل الـ CV.",
    voiceIntro: "أهلاً بك. تم تفعيل نظام المساعد الذكي لبورتفوليو محمود باشا، قائد فريق تحليل البيانات. جميع لوحات التحكم جاهزة للاستعراض. كيف يمكنني مساعدتك اليوم؟",
    chips: [
      { label: "الخبرات والعمل", q: "ايه خبراتك السابقة؟" },
      { label: "الأدوات والمهارات", q: "ايه الأدوات اللي بتشتغل بيها؟" },
      { label: "الأسعار والمدة", q: "الأسعار والمدة بتتحدد إزاي؟" },
      { label: "متاح للشغل؟", q: "هل متاح لفرص عمل؟" },
      { label: "تحميل الـ CV", q: "ممكن أحمل الـ CV؟" }
    ],
    fallback: "أقدر أجاوبك عن خبرات محمود، المهارات، الداشبوردات، الأسعار، التفرغ، أو تحميل الـ CV. لو عندك سؤال محدد، <a href='#contact' onclick='closeChatToContact()'>ابعت رسالة مباشرة من هنا</a>."
  }
};

const KB_RULES = [
  {
    keys: ['experience', 'work', 'job', 'plansee', 'emprator', 'elemprator', 'instructor', 'data chart', 'history', 'career', 'خبرة', 'خبرات', 'شغل', 'عمل', 'شركة', 'شركات', 'وظيفة'],
    en: "<strong>Experience:</strong><br>• <strong>Lead Data Analyst</strong> at PLANSEE (Jan 2026 – Present), promoted from Senior Data Analyst (Mar–Dec 2025).<br>• <strong>Data Analyst Instructor</strong> at Data Chart (Feb 2024 – Present) teaching SQL, Excel, Power BI & Statistics.<br>• <strong>Data Analyst</strong> at ELEMPRATOR (Dec 2023 – Jan 2025) in Sales Analytics & Forecasting.",
    ar: "<strong>الخبرات العملية:</strong><br>• <strong>Lead Data Analyst</strong> في شركة PLANSEE (يناير 2026 – حتى الآن)، بعد ترقيته من Senior Data Analyst (مارس – ديسمبر 2025).<br>• <strong>محاضر تحليل بيانات</strong> في Data Chart (فبراير 2024 – حتى الآن) لتدريس SQL و Excel و Power BI والإحصاء.<br>• <strong>Data Analyst</strong> في شركة ELEMPRATOR (ديسمبر 2023 – يناير 2025) لتحليل المبيعات والتنبؤ."
  },
  {
    keys: ['skill', 'tool', 'tech', 'stack', 'power bi', 'dax', 'sql', 'python', 'excel', 'sheets', 'مهارة', 'مهارات', 'أدوات', 'ادوات', 'برامج', 'باور بي اي'],
    en: "<strong>Core Stack:</strong> Power BI, DAX, Power Query, SQL, Excel, Google Sheets (Apps Script), and Python — plus Data Modeling, KPI Design, Performance Management, and Team Leadership.",
    ar: "<strong>الأدوات والمهارات الأساسية:</strong> Power BI و DAX و Power Query و SQL و Excel و Google Sheets (Apps Script) و Python، بالإضافة إلى Data Modeling وتصميم الـ KPIs وإدارة الأداء وقيادة فرق التحليل."
  },
  {
    keys: ['price', 'cost', 'rate', 'budget', 'hour', 'time', 'timeline', 'long', 'duration', 'how much', 'سعر', 'اسعار', 'أسعار', 'بكام', 'تكلفة', 'مدة', 'وقت', 'ساعة', 'ساعات', 'مشروع'],
    en: "<strong>Pricing & Timeline:</strong> Both pricing and delivery time are determined based on your specific request and scope. Work can be structured <strong>per project or hourly</strong>, agreed upon transparently before starting. <a href='#contact' onclick='closeChatToContact()'>Send your project details here →</a>",
    ar: "<strong>الأسعار ومدة التنفيذ:</strong> يتم تحديد السعر والمدة بناءً على تفاصيل الطلب وحجم البيانات. الشغل بيكون إما <strong>بالمشروع أو بعدد الساعات</strong> ويتم الاتفاق عليها بوضوح قبل البدء. <a href='#contact' onclick='closeChatToContact()'>ابعت تفاصيل مشروعك من هنا ←</a>"
  },
  {
    keys: ['available', 'hire', 'open', 'opportunity', 'freelance', 'full-time', 'full time', 'remote', 'متاح', 'فرصة', 'فرص', 'فريلانس', 'توظيف'],
    en: "<strong>Availability:</strong> Yes! Mahmoud is <strong>open to any opportunity</strong> — including Full-time roles, Remote positions, Consulting, and Freelance projects. <a href='#contact' onclick='closeChatToContact()'>Let's connect →</a>",
    ar: "<strong>التفرغ والفرص:</strong> نعم، محمود <strong>متاح لأي فرصة عمل مناسبة</strong> سواء دوام كامل (Full-time)، عمل عن بُعد (Remote)، استشارات، أو مشاريع Freelance. <a href='#contact' onclick='closeChatToContact()'>تواصل معي من هنا ←</a>"
  },
  {
    keys: ['cv', 'resume', 'pdf', 'download', 'سيرة', 'ذاتية', 'تحميل', 'سي في'],
    en: "You can download Mahmoud's latest CV directly here: <a href='Mahmoud Basha.pdf' download='Mahmoud Basha - CV.pdf'><strong>Download Mahmoud Basha CV (PDF) ↓</strong></a>",
    ar: "تقدر تحمل أحدث نسخة من الـ CV مباشرة من هنا: <a href='Mahmoud Basha.pdf' download='Mahmoud Basha - CV.pdf'><strong>تحميل CV محمود باشا (PDF) ↓</strong></a>"
  },
  {
    keys: ['education', 'university', 'degree', 'college', 'tanta', 'certificate', 'course', 'تعليم', 'جامعة', 'طنطا', 'شهادة', 'شهادات', 'كورسات'],
    en: "<strong>Education & Certs:</strong> BSc in <strong>Statistics</strong>, Faculty of Science, Tanta University (2018–2022). Certified by <strong>CISCO</strong> (Data Analysis), <strong>Stanford Online</strong> (Machine Learning), <strong>IBM</strong> (Data Analysis), and <strong>ITIDA</strong>.",
    ar: "<strong>التعليم والشهادات:</strong> بكالوريوس علوم – <strong>قسم الإحصاء</strong>، جامعة طنطا (2018–2022). حاصل على شهادات معتمدة من <strong>CISCO</strong> و <strong>Stanford Online</strong> (Machine Learning) و <strong>IBM</strong> و <strong>ITIDA</strong>."
  },
  {
    keys: ['contact', 'email', 'phone', 'whatsapp', 'linkedin', 'reach', 'call', 'تواصل', 'ايميل', 'إيميل', 'رقم', 'واتساب', 'لينكد'],
    en: "<strong>Contact Mahmoud:</strong><br>• Email: <a href='mailto:Mahmoudbasha746@gmail.com'>Mahmoudbasha746@gmail.com</a><br>• Phone / WhatsApp: <a href='https://wa.me/qr/ZAJNCNO4USKLD1' target='_blank'>+20 102 134 3697</a><br>• Or use the <a href='#contact' onclick='closeChatToContact()'>Contact Form</a> directly.",
    ar: "<strong>بيانات التواصل:</strong><br>• الإيميل: <a href='mailto:Mahmoudbasha746@gmail.com'>Mahmoudbasha746@gmail.com</a><br>• الهاتف / واتساب: <a href='https://wa.me/qr/ZAJNCNO4USKLD1' target='_blank'>+20 102 134 3697</a><br>• أو من خلال <a href='#contact' onclick='closeChatToContact()'>فورم التواصل المباشر</a>."
  },
  {
    keys: ['dashboard', 'project', 'portfolio', 'sample', 'داشبورد', 'مشاريع', 'بروجيكت', 'أعمال', 'اعمال'],
    en: "Mahmoud has built executive Power BI radars (464M+ contracts & AR tracking), Meta/TikTok ROAS dashboards, inventory movement systems, and automated Sheets tools. <a href='#work' onclick='closeChatToWork()'>Jump to Dashboards →</a>",
    ar: "محمود صمّم لوحات تحكم تنفيذية بـ Power BI (متابعة عقود بـ 464M ومديونيات)، تحليلات تسويق Meta/TikTok، تصنيف مخزون، وأنظمة أتمتة. <a href='#work' onclick='closeChatToWork()'>شاهد المشاريع الآن ←</a>"
  },
  {
    keys: ['hi', 'hello', 'hey', 'salam', 'اهلا', 'أهلا', 'سلام', 'ازيك', 'مرحبا'],
    en: "Hello! 👋 How can I help you explore Mahmoud Basha's portfolio today?",
    ar: "أهلاً بك! 👋 إزاي أقدر أساعدك النهاردة في بورتفوليو محمود باشا؟"
  }
];

function closeChatToContact() {
  chatPanel.classList.remove('open');
  const form = document.getElementById('contactForm');
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  form.classList.add('highlight');
  setTimeout(() => form.classList.remove('highlight'), 2000);
}
window.closeChatToContact = closeChatToContact;

function closeChatToWork() {
  chatPanel.classList.remove('open');
  document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
}
window.closeChatToWork = closeChatToWork;

function appendMsg(htmlContent, who = 'bot') {
  const div = document.createElement('div');
  div.className = `chat-msg ${who}`;
  div.innerHTML = htmlContent;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(query) {
  const q = query.toLowerCase();
  const isArabicInput = /[\u0600-\u06FF]/.test(q);
  const replyLang = isArabicInput ? 'ar' : chatLang;
  for (const rule of KB_RULES) {
    if (rule.keys.some(k => q.includes(k))) {
      return rule[replyLang];
    }
  }
  return CHAT_DATA[replyLang].fallback;
}

function handleUserQuestion(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  appendMsg(trimmed.replace(/</g, '&lt;'), 'user');
  const reply = getBotReply(trimmed);
  setTimeout(() => appendMsg(reply, 'bot'), 260);
}

function renderChatUI(resetIntro = false) {
  const d = CHAT_DATA[chatLang];
  chatPanel.classList.toggle('rtl', chatLang === 'ar');
  document.getElementById('chatTitle').textContent = d.title;
  document.getElementById('chatSub').textContent = d.sub;
  chatLangBtn.textContent = d.langBtn;
  chatInput.placeholder = d.placeholder;
  document.getElementById('chatCvBtn').textContent = d.cvBtn;
  document.getElementById('openSummaryBtn').textContent = d.summaryBtn;
  document.getElementById('jumpContactBtn').textContent = d.contactBtn;

  chatChips.innerHTML = '';
  d.chips.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chat-chip';
    b.textContent = c.label;
    b.addEventListener('click', () => handleUserQuestion(c.q));
    chatChips.appendChild(b);
  });

  if (resetIntro) {
    chatMessages.innerHTML = '';
    appendMsg(d.intro, 'bot');
  }
}

chatLangBtn.addEventListener('click', () => {
  stopJarvisVoice();
  chatLang = chatLang === 'en' ? 'ar' : 'en';
  renderChatUI(true);
});

/* ===== JARVIS AUDIO ENGINE (HUD CHIME + MP3 PRIORITY + BRITISH MALE TTS) ===== */
let audioCtx = null;
let cachedVoices = [];
let activeAudioEl = null;
let isSpeaking = false;

function loadVoices() {
  if ('speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }
}
loadVoices();
if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

// Synthesize crisp JARVIS-style sci-fi HUD activation chime via Web Audio API
function playJarvisChime() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 1046.5]; // C5 -> E5 -> C6 clean HUD triad
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.065 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.28);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.3);
    });
  } catch (e) {}
}

function pickJarvisVoice(lang) {
  if (!cachedVoices.length) loadVoices();
  if (lang === 'ar') {
    return cachedVoices.find(v => /ar/i.test(v.lang) && /male|maged|tarik|hamed/i.test(v.name))
        || cachedVoices.find(v => /ar/i.test(v.lang))
        || null;
  }
  // Prefer crisp British Male voices (closest system match to J.A.R.V.I.S.)
  const preferred = [
    v => /en-GB/i.test(v.lang) && /google uk english male|ryan|daniel|arthur|george|oliver|male/i.test(v.name),
    v => /en-GB/i.test(v.lang),
    v => /en/i.test(v.lang) && /male|david|mark|alex|daniel/i.test(v.name),
    v => /en/i.test(v.lang)
  ];
  for (const test of preferred) {
    const match = cachedVoices.find(test);
    if (match) return match;
  }
  return null;
}

function setSpeakingUI(state) {
  isSpeaking = state;
  chatVoiceBtn.classList.toggle('speaking', state);
  chatVoiceBtn.textContent = state ? '⏹ Stop' : '🔊 Voice';
}

function stopJarvisVoice() {
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl.currentTime = 0;
    activeAudioEl = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  setSpeakingUI(false);
}

function speakWithBrowserTTS(text, lang) {
  if (!('speechSynthesis' in window)) {
    appendMsg(lang === 'ar'
      ? '⚠️ المتصفح الحالي لا يدعم نطق الصوت — افتح الموقع من Chrome أو Safari على GitHub.'
      : '⚠️ Browser speech is blocked in this preview — it works live on Chrome/Safari via GitHub Pages.', 'bot');
    setSpeakingUI(false);
    return;
  }
  window.speechSynthesis.cancel();
  if (window.speechSynthesis.paused) window.speechSynthesis.resume();

  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickJarvisVoice(lang);
  if (voice) utter.voice = voice;
  utter.lang = voice ? voice.lang : (lang === 'ar' ? 'ar-EG' : 'en-GB');
  // JARVIS-like calm British cadence & deeper tone
  utter.pitch = lang === 'ar' ? 0.92 : 0.86;
  utter.rate = lang === 'ar' ? 0.98 : 0.95;
  utter.volume = 1.0;

  utter.onstart = () => setSpeakingUI(true);
  utter.onend = () => setSpeakingUI(false);
  utter.onerror = () => setSpeakingUI(false);

  setSpeakingUI(true);
  window.speechSynthesis.speak(utter);
}

function triggerJarvisVoice() {
  if (isSpeaking) {
    stopJarvisVoice();
    return;
  }
  playJarvisChime();

  // Priority 1: If user uploaded a custom AI JARVIS audio file (audio/jarvis-en.mp3 or audio/jarvis-ar.mp3), play it!
  const customFile = chatLang === 'ar' ? 'audio/jarvis-ar.mp3' : 'audio/jarvis-en.mp3';
  const audio = new Audio(customFile);
  audio.volume = 1.0;
  let fellBack = false;

  const fallbackToTTS = () => {
    if (fellBack) return;
    fellBack = true;
    activeAudioEl = null;
    speakWithBrowserTTS(CHAT_DATA[chatLang].voiceIntro, chatLang);
  };

  audio.addEventListener('error', fallbackToTTS, { once: true });
  audio.addEventListener('ended', () => {
    activeAudioEl = null;
    setSpeakingUI(false);
  }, { once: true });

  setSpeakingUI(true);
  activeAudioEl = audio;
  audio.play().catch(fallbackToTTS);
}

chatVoiceBtn.addEventListener('click', triggerJarvisVoice);

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  handleUserQuestion(chatInput.value);
  chatInput.value = '';
});

guideBubbleClose.addEventListener('click', e => {
  e.stopPropagation();
  bubbleMuted = true;
  guideBubbleWrap.classList.add('hidden');
});

chatCloseBtn.addEventListener('click', () => {
  stopJarvisVoice();
  chatPanel.classList.remove('open');
  if (!bubbleMuted) guideBubbleWrap.classList.remove('hidden');
});

guideOrbBtn.addEventListener('click', () => {
  if (!chatInitialized) {
    renderChatUI(true);
    chatInitialized = true;
  }
  const isOpen = chatPanel.classList.toggle('open');
  if (isOpen) guideBubbleWrap.classList.add('hidden');
  else if (!bubbleMuted) guideBubbleWrap.classList.remove('hidden');
});

function pointArmToward(el) {
  const av = guideOrbBtn.getBoundingClientRect();
  const t = el.getBoundingClientRect();
  const dy = (t.top + t.height / 2) - (av.top + av.height / 2);
  const dx = (t.left + t.width / 2) - (av.left + av.width / 2);
  const deg = Math.max(-42, Math.min(42, Math.atan2(dy, Math.abs(dx)) * (180 / Math.PI)));
  avatarArm.style.transform = `rotate(${deg}deg)`;
}

document.querySelectorAll('[data-guide]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    guideBubbleText.textContent = el.dataset.guide;
    if (!bubbleMuted && !chatPanel.classList.contains('open')) guideBubbleWrap.classList.remove('hidden');
    pointArmToward(el);
  });
});

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.target.dataset.guide) {
        guideBubbleText.textContent = entry.target.dataset.guide;
        pointArmToward(entry.target);
      }
    });
  }, { threshold: 0.45 });
  document.querySelectorAll('[data-guide]').forEach(el => io.observe(el));
}

document.getElementById('jumpContactBtn').addEventListener('click', closeChatToContact);

const summaryModal = document.getElementById('summaryModal');
document.getElementById('openSummaryBtn').addEventListener('click', () => { chatPanel.classList.remove('open'); summaryModal.classList.add('open'); });
document.getElementById('closeSummaryModal').addEventListener('click', () => summaryModal.classList.remove('open'));
summaryModal.addEventListener('click', e => { if (e.target === summaryModal) summaryModal.classList.remove('open'); });
document.getElementById('summaryToWork').addEventListener('click', () => { summaryModal.classList.remove('open'); document.getElementById('work').scrollIntoView({ behavior: 'smooth' }); });
document.getElementById('summaryToContact').addEventListener('click', () => { summaryModal.classList.remove('open'); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); });

/* ===== 8. CONTACT FORM (FORMSUBMIT -> mahmoudbasha746@gmail.com) ===== */
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const status = document.getElementById('formStatus');
  const formData = new FormData(contactForm);

  btn.disabled = true;
  btn.textContent = 'Sending...';
  status.style.display = 'none';

  try {
    const res = await fetch('https://formsubmit.co/ajax/mahmoudbasha746@gmail.com', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: formData
    });
    if (res.ok) {
      status.style.display = 'block';
      status.style.color = 'var(--teal)';
      status.textContent = '✓ Request sent successfully! I will reply to your email shortly.';
      guideBubbleText.textContent = 'Done! Your request just landed in Mahmoud\'s inbox.';
      contactForm.reset();
    } else {
      contactForm.submit();
    }
  } catch (err) {
    contactForm.submit();
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Request →';
  }
});