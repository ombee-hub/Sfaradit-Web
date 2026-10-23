/* ===========================================
   ספרדית למתחילים — Shared site script
   =========================================== */

const VOCAB_QOD = [
  ["Abrazar","לחבק"],["Abrigo","מעיל"],["Abrir","לפתוח"],["Alquilar","להשכיר"],
  ["Amarillo","צהוב"],["Arroz","אורז"],["Adiós","להתראות"],["¿Adónde?","איפה?"],
  ["Azul","כחול"],["Bandera","דגל"],["Biblioteca","ספרייה"],["Bicicleta","אופניים"],
  ["Bota","מגף"],["Bolígrafo","עט"],["Batido","מילקשייק"],["Básquetbol","כדורסל"],
  ["Bajo","נמוך"],["Bailar","לרקוד"],["Corazón","לב"],["Con","עם"],
  ["Camello","גמל"],["Cabeza","ראש"],["Cambiar","לשנות"],["Cantar","לשיר"],
  ["Carro","מכונית"],["Casa","בית"],["Contento","שמח"],["Ciudad","עיר"],
  ["Corbata","עניבה"],["Chistoso","מצחיק"],["Charlar","לדבר"],["Chico","ילד"],
  ["Déme","תן לי"],["Diez","עשר"],["Difícil","קשה"],["Dirección","כתובת"],
  ["Delgado","רזה"],["Entre","בין"],["Equipo","קבוצה"],["Elefante","פיל"],
  ["Enfermo","חולה"],["Español","ספרדית"],["Flor","פרח"],["Fútbol","כדורגל"],
  ["Falda","חצאית"],["Fin","סוף"],["Fecha","תאריך"],["Galletita","עוגייה"],
  ["Gordito","שמנמן"],["Gracias","תודה"],["Generoso","נדיב"],["Hablar","לשוחח"],
  ["Hora","שעה"],["¡Hola!","שלום!"],["Hasta mañana","להתראות מחר"],["Gato","חתול"],
  ["Iglesia","כנסייה"],["Izquierda","שמאל"],["Inteligente","אינטליגנט"],
  ["Jabón","סבון"],["Jugar","לשחק"],["Lápiz","עיפרון"],["Lentes","משקפיים"],
  ["Limonada","לימונדה"],["Llevar","ללבוש"],["Menos","פחות"],["Marinero","מַלָּח"],
  ["Mucho gusto","נעים מאד להכיר"],["Museo","מוזיאון"],["Mochila","תיק גב"],
  ["Nueve","תשע"],["Nombre","שֵם"],["Nadador","שחיין"],["Zapatería","חנות נעליים"],
  ["Zorro","שועל"]
];

function renderTopbar(){
  // Decorative colored strip only — no text content
  return `<div class="topbar"></div>`;
}

function renderHeader(active){
  const link = (href, label, key) =>
    `<a href="${href}"${active===key?' class="active"':''}>${label}</a>`;

  const lessonNames = ['uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince'];
  const levelGroup = (levelNum, range, title) => {
    const [a, b] = range;
    const items = [];
    for(let i=a; i<=b; i++){
      items.push(`<a href="lesson${i}.html" class="dd-item"><span class="dd-num">${i}</span><span class="dd-name">שיעור ${i}</span><span class="dd-es">${lessonNames[i-1]}</span></a>`);
    }
    const examNum = a === 1 ? 1 : a === 6 ? 6 : 11;
    items.push(`<a href="examen${examNum}.html" class="dd-item dd-exam"><span class="dd-num">✦</span><span class="dd-name">מבחן <bdi dir="ltr">${a}–${b}</bdi></span></a>`);
    return `
      <div class="dropdown-col">
        <div class="dropdown-col-head">
          <span class="dd-mark">${levelNum}</span>
          <span><strong>${title}</strong><small>שיעורים <bdi dir="ltr">${a}–${b}</bdi></small></span>
        </div>
        <div class="dropdown-col-items">${items.join('')}</div>
      </div>`;
  };

  const lessonsDropdown = `
    <div class="has-dropdown${active==='lessons'?' active':''}">
      <a href="lesson1.html" class="nav-link-dd"${active==='lessons'?' class="active"':''}>
        שיעורים <span class="chev" aria-hidden="true">▾</span>
      </a>
      <div class="dropdown-panel">
        <div class="dropdown-inner">
          ${levelGroup('I',[1,5],'יסודות')}
          ${levelGroup('II',[6,10],'התקדמות')}
          ${levelGroup('III',[11,15],'שליטה')}
        </div>
      </div>
    </div>`;

  return `
<header class="site-header">
  <div class="container nav">
    <button class="menu-toggle" aria-label="פתיחת התפריט" aria-expanded="false" aria-controls="navLinks">☰</button>
    <a class="logo" href="index.html" aria-label="ספרדית למתחילים">
      <img src="img/Spanish%20for%20beginners.webp" alt="ספרדית למתחילים — Español para principiantes" class="logo-img">
    </a>
    <div class="nav-overlay" data-nav-close></div>
    <nav class="nav-links" id="navLinks" aria-label="תפריט ראשי">
      <div class="drawer-head">
        <img src="img/Spanish%20for%20beginners.webp" alt="ספרדית למתחילים" class="drawer-logo">
        <button type="button" class="drawer-close" aria-label="סגירת התפריט" data-nav-close>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      ${link('alfabeto.html','אלפבית','alfabeto')}
      ${lessonsDropdown}
      ${link('dictionary.html','מילון','dictionary')}
      ${link('solutions.html','פתרונות','solutions')}
      <a href="contact.html" class="nav-cta">
        <span>יצירת קשר</span>
        <svg class="plane-ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.5 2.5L2 11l7.5 2.5L12 21l9.5-18.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="M9.5 13.5L21.5 2.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
        </svg>
      </a>
    </nav>
  </div>
</header>`;
}

function renderFooter(prefix=''){
  const p = prefix;
  return `
<footer>
  <div class="container">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="logo" href="${p}index.html" aria-label="ספרדית למתחילים">
          <img src="${p}img/Spanish%20for%20beginners.webp" alt="ספרדית למתחילים" class="logo-img" style="height:48px">
        </a>
        <p style="margin-top:1rem">קורס ספרדית פתוח וחינמי בעברית: שיעורים, תרגילים, מילון ומבחנים.</p>
      </div>
      <div>
        <h5>הקורס</h5>
        <ul>
          <li><a href="${p}alfabeto.html">אלפבית</a></li>
          <li><a href="${p}lesson1.html">שיעורים <bdi dir="ltr">1–5</bdi></a></li>
          <li><a href="${p}lesson6.html">שיעורים <bdi dir="ltr">6–10</bdi></a></li>
          <li><a href="${p}lesson11.html">שיעורים <bdi dir="ltr">11–15</bdi></a></li>
        </ul>
      </div>
      <div>
        <h5>כלים</h5>
        <ul>
          <li><a href="${p}dictionary.html">מילון</a></li>
          <li><a href="${p}solutions.html">פתרונות</a></li>
          <li><a href="${p}examen1.html">מבחן <bdi dir="ltr">1–5</bdi></a></li>
          <li><a href="${p}examen6.html">מבחן <bdi dir="ltr">6–10</bdi></a></li>
        </ul>
      </div>
      <div>
        <h5>קשר</h5>
        <ul>
          <li><a href="${p}contact.html">יצירת קשר</a></li>
          <li><a href="${p}index.html#about">אודות</a></li>
          <li><a href="${p}privacy.html">מדיניות פרטיות</a></li>
          <li><a href="${p}accessibility.html">הצהרת נגישות</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© 2004-<span class="cur-year">2026</span> כל הזכויות שמורות לאורן גדיאל - ספרדית למתחילים</span>
      <a href="https://ombee.co.il" target="_blank" rel="noopener" class="foot-credit">
        <span>עיצוב ובנייה ע״י</span>
        <img src="${p}img/ombee-logo.webp" alt="OMBee — Graphic Design And UI/UX" class="ombee-logo">
      </a>
    </div>
  </div>
</footer>`;
}

const COOKIE_KEY = 'sfaradit-cookie-consent';

function renderCookieBanner(prefix=''){
  return `
<div class="cookie-banner" id="cookieBanner" role="region" aria-label="הודעה על שימוש בעוגיות">
  <svg class="cookie-ico" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M24 4a20 20 0 1 0 20 20a6 6 0 0 1-7-6a6 6 0 0 1-6-7a6 6 0 0 1-7-7z" fill="#d99a1f"/>
    <path d="M24 4a20 20 0 1 0 20 20a6 6 0 0 1-7-6a6 6 0 0 1-6-7a6 6 0 0 1-7-7z" fill="none" stroke="#f4b942" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="15" cy="18" r="2.6" fill="#6b3f1d"/>
    <circle cx="24" cy="27" r="2.2" fill="#6b3f1d"/>
    <circle cx="14" cy="31" r="2" fill="#6b3f1d"/>
    <circle cx="32" cy="34" r="2.6" fill="#6b3f1d"/>
    <circle cx="22" cy="38" r="1.5" fill="#6b3f1d"/>
    <circle cx="20" cy="12" r="1.4" fill="#6b3f1d"/>
  </svg>
  <p>אתר זה משתמש בעוגיות (Cookies) כדי לשפר את חוויית הגלישה שלך. לפרטים נוספים ניתן לעיין ב<a href="${prefix}privacy.html">מדיניות הפרטיות</a>.</p>
  <div class="cookie-actions">
    <button type="button" class="btn btn-primary btn-sm" data-consent="accepted">מאשר/ת</button>
    <button type="button" class="btn btn-ghost btn-sm" data-consent="declined">ביטול</button>
  </div>
</div>`;
}

function mountCookieBanner(prefix){
  // Shown on every load of the home page; the choice is still recorded for this visit
  document.body.insertAdjacentHTML('beforeend', renderCookieBanner(prefix));
  const banner = document.getElementById('cookieBanner');
  // Line the accessibility button up with the banner, or lift it above when they'd overlap
  const root = document.documentElement.style;
  const FAB = 56, EDGE = 16;
  const lift = () => {
    const r = banner.getBoundingClientRect();
    const overlaps = r.left < EDGE + FAB + 12;
    const bottom = overlaps ? window.innerHeight - r.top + 12 : window.innerHeight - r.bottom + (r.height - FAB) / 2;
    root.setProperty('--a11y-bottom', bottom + 'px');
  };
  lift();
  window.addEventListener('resize', lift);
  banner.querySelectorAll('[data-consent]').forEach(btn => btn.addEventListener('click', () => {
    try{ sessionStorage.setItem(COOKIE_KEY, btn.dataset.consent); }catch(e){}
    banner.remove();
    window.removeEventListener('resize', lift);
    root.removeProperty('--a11y-bottom');
  }));
}

function mountNavDrawer(){
  const nav = document.getElementById('navLinks');
  const toggle = document.querySelector('.menu-toggle');
  if(!nav || !toggle) return;
  const setOpen = open => {
    nav.classList.toggle('open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open);
  };
  toggle.addEventListener('click', () => {
    setOpen(true);
    nav.querySelector('.drawer-close').focus();
  });
  document.querySelectorAll('[data-nav-close]').forEach(el => el.addEventListener('click', () => {
    setOpen(false);
    toggle.focus();
  }));
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && nav.classList.contains('open')){ setOpen(false); toggle.focus(); }
  });
  window.addEventListener('resize', () => { if(window.innerWidth > 960) setOpen(false); });
}

function loadA11y(prefix){
  const s = document.createElement('script');
  s.src = `${prefix}assets/a11y.js`;
  s.dataset.prefix = prefix;
  document.body.appendChild(s);
}

function mount(opts={}){
  const { active='', prefix='' } = opts;
  // Replace any logo paths in nav header if prefix is needed
  const top = document.getElementById('site-topbar');
  const head = document.getElementById('site-header');
  const foot = document.getElementById('site-footer');
  if(top) top.outerHTML = renderTopbar();
  if(head){
    let html = renderHeader(active);
    if(prefix){
      // Adjust links and image sources to include prefix (e.g. "../" for pages in a subfolder)
      html = html.replace(/href="(?!https?:|mailto:|#)([^"]+)"/g, (m, h) => `href="${prefix}${h}"`);
      html = html.replace(/src="(?!https?:|data:)([^"]+)"/g, (m, s) => `src="${prefix}${s}"`);
    }
    head.outerHTML = html;
  }
  if(foot) foot.outerHTML = renderFooter(prefix);
  mountNavDrawer();
  if(active === 'home') mountCookieBanner(prefix);
  loadA11y(prefix);

  // Set year
  document.querySelectorAll('.cur-year').forEach(el => el.textContent = new Date().getFullYear());

  // Mobile dropdown toggle: tap "שיעורים" toggles its panel instead of navigating
  document.addEventListener('click', e => {
    if(window.innerWidth > 960) return;
    const trigger = e.target.closest('.nav-link-dd');
    if(!trigger) return;
    e.preventDefault();
    trigger.closest('.has-dropdown').classList.toggle('is-open');
  });
}

window.SfaraditSite = { renderTopbar, renderHeader, renderFooter, mount, VOCAB_QOD };
