/* ===========================================
   ספרדית למתחילים — Accessibility widget
   Loaded by site.js. Settings persist in localStorage.
   =========================================== */
(function(){
  const STORE = 'sfaradit-a11y';
  const prefix = (document.currentScript && document.currentScript.dataset.prefix) || '';

  const svg = body => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    contrast:   svg('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>'),
    links:      svg('<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>'),
    text:       svg('<path d="M3 7V5h10v2M8 5v14M6 19h4"/><path d="M14 11v-1h7v1M17.5 10v9M16 19h3"/>'),
    spacing:    svg('<path d="M8 12h8" stroke-dasharray="2 2.5"/><path d="M6 9l-3 3 3 3M18 9l3 3-3 3"/>'),
    motion:     svg('<circle cx="12" cy="12" r="9" stroke-dasharray="2 2.6"/><path d="M10 9v6M14 9v6"/>'),
    images:     svg('<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M3 17l4-4 4 4 2.5-2.5L17 18"/><path d="M17 2l5 5M22 2l-5 5"/>'),
    dyslexia:   `<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="17.5" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="currentColor">Df</text></svg>`,
    cursor:     svg('<path d="M5 3l14 7.5-6.5 1.5L9.5 19z"/>'),
    tips:       svg('<path d="M5 4h14a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-7l-4 3v-3H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M12 10v4M12 7.5v.01"/>'),
    lineheight: svg('<path d="M11 6h10M11 10h10M11 14h10M11 18h10"/><path d="M5 4v16M3 6l2-2 2 2M3 18l2 2 2-2"/>'),
    align:      svg('<path d="M4 6h16M9 10h11M4 14h16M9 18h11"/>'),
    saturation: svg('<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="currentColor"/>'),
    reset:      svg('<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 21v-5h-5"/>'),
    close:      svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    person:     `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="3.6" r="2.1"/><path d="M4.2 7.1c-.6-.2-.9-.8-.7-1.4.2-.5.8-.8 1.3-.7 2.4.7 4.8 1 7.2 1s4.8-.3 7.2-1c.5-.1 1.1.2 1.3.7.2.6-.1 1.2-.7 1.4-1.9.6-3.9.9-5.8 1.1v3.4l2.4 8.7c.2.6-.2 1.2-.8 1.4-.6.1-1.2-.2-1.3-.8L12.1 15h-.2l-2 5.9c-.2.6-.8.9-1.3.8-.6-.2-1-.8-.8-1.4l2.4-8.7V8.2c-2-.2-4-.5-6-1.1z"/></svg>`,
  };

  // levels: one label per step (no levels = on/off toggle)
  const FEATURES = [
    {key:'contrast',   label:'ניגודיות +',       levels:['ניגודיות גבוהה','ניגודיות הפוכה']},
    {key:'links',      label:'הדגשת קישורים'},
    {key:'text',       label:'טקסט גדול',        levels:['טקסט גדול','טקסט גדול מאוד','טקסט ענק']},
    {key:'spacing',    label:'ריווח טקסט',       levels:['ריווח קל','ריווח בינוני','ריווח גדול']},
    {key:'motion',     label:'ביטול הנפשות'},
    {key:'images',     label:'הסתרת תמונות'},
    {key:'dyslexia',   label:'תמיכה בדיסלקציה',  info:'גופן פשוט וקריא עם ריווח מוגדל בין אותיות ומילים'},
    {key:'cursor',     label:'סמן',              levels:['סמן גדול שחור','סמן גדול לבן']},
    {key:'tips',       label:'תיאורים',          info:'הצגת התיאור של תמונות, כפתורים וקישורים במעבר עכבר או בפוקוס'},
    {key:'lineheight', label:'גובה שורה',        levels:['גובה שורה מוגדל','גובה שורה כפול']},
    {key:'align',      label:'יישור טקסט',       levels:['יישור לימין','יישור למרכז','יישור לשמאל']},
    {key:'saturation', label:'רוויה',            levels:['רוויה נמוכה','רוויה גבוהה','שחור-לבן']},
  ];
  const FILTERS = {
    contrast:   ['contrast(1.5)', 'invert(1) hue-rotate(180deg)'],
    saturation: ['saturate(.5)', 'saturate(2)', 'grayscale(1)'],
  };

  let state = {};
  try{ state = JSON.parse(localStorage.getItem(STORE)) || {}; }catch(e){}
  const save = () => { try{ localStorage.setItem(STORE, JSON.stringify(state)); }catch(e){} };
  const maxLevel = f => f.levels ? f.levels.length : 1;

  function apply(){
    const html = document.documentElement;
    const filters = [];
    FEATURES.forEach(f => {
      for(let i=1; i<=maxLevel(f); i++) html.classList.remove(`a11y-${f.key}-${i}`);
      const lvl = state[f.key] || 0;
      if(lvl){
        html.classList.add(`a11y-${f.key}-${lvl}`);
        if(FILTERS[f.key]) filters.push(FILTERS[f.key][lvl-1]);
      }
    });
    // Filter on the root element keeps position:fixed/sticky working
    html.style.filter = filters.join(' ');
  }
  apply();

  const tile = f => `
    <button type="button" class="a11y-tile" data-key="${f.key}" aria-pressed="false">
      ${f.info ? `<span class="a11y-info" title="${f.info}" aria-hidden="true">i</span>` : ''}
      <span class="a11y-ico">${ICONS[f.key]}</span>
      <span class="a11y-label">${f.label}</span>
      ${f.levels ? `<span class="a11y-dots">${f.levels.map(() => '<i></i>').join('')}</span>` : ''}
      ${f.info ? `<span class="a11y-sr">${f.info}</span>` : ''}
    </button>`;

  const root = document.createElement('div');
  root.className = 'a11y';
  root.id = 'a11y';
  root.innerHTML = `
    <button type="button" class="a11y-fab" aria-label="תפריט נגישות" aria-expanded="false" aria-controls="a11yPanel">${ICONS.person}</button>
    <div class="a11y-panel" id="a11yPanel" role="dialog" aria-label="תפריט נגישות" hidden>
      <div class="a11y-head">
        <strong>תפריט נגישות</strong>
        <button type="button" class="a11y-close" aria-label="סגירת תפריט הנגישות">${ICONS.close}</button>
      </div>
      <div class="a11y-grid">${FEATURES.map(tile).join('')}</div>
      <button type="button" class="a11y-reset"><span class="a11y-ico">${ICONS.reset}</span>איפוס את כל הגדרות הנגישות</button>
      <div class="a11y-foot">
        <a href="${prefix}accessibility.html">הצהרת נגישות</a>
        <a href="${prefix}privacy.html">מדיניות פרטיות</a>
      </div>
    </div>
    <div class="a11y-tip" role="tooltip" hidden></div>`;
  document.body.appendChild(root);

  const fab = root.querySelector('.a11y-fab');
  const panel = root.querySelector('.a11y-panel');
  const tip = root.querySelector('.a11y-tip');

  function render(){
    FEATURES.forEach(f => {
      const t = root.querySelector(`[data-key="${f.key}"]`);
      const lvl = state[f.key] || 0;
      t.classList.toggle('is-on', !!lvl);
      t.setAttribute('aria-pressed', lvl ? 'true' : 'false');
      t.querySelector('.a11y-label').textContent = lvl && f.levels ? f.levels[lvl-1] : f.label;
      t.querySelectorAll('.a11y-dots i').forEach((d, i) => d.classList.toggle('on', i < lvl));
    });
  }
  render();

  function setOpen(open){
    panel.hidden = !open;
    fab.setAttribute('aria-expanded', open);
    if(open) panel.querySelector('.a11y-close').focus();
  }

  fab.addEventListener('click', () => setOpen(panel.hidden));
  root.querySelector('.a11y-close').addEventListener('click', () => { setOpen(false); fab.focus(); });

  root.querySelector('.a11y-grid').addEventListener('click', e => {
    const t = e.target.closest('.a11y-tile');
    if(!t) return;
    const f = FEATURES.find(x => x.key === t.dataset.key);
    state[f.key] = ((state[f.key] || 0) + 1) % (maxLevel(f) + 1);
    save(); apply(); render();
  });

  root.querySelector('.a11y-reset').addEventListener('click', () => {
    FEATURES.forEach(f => delete state[f.key]);
    save(); apply(); render();
  });

  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && !panel.hidden){ setOpen(false); fab.focus(); }
  });
  document.addEventListener('click', e => {
    if(!panel.hidden && !root.contains(e.target)) setOpen(false);
  });

  // "תיאורים": show alt / aria-label / title of the hovered or focused element
  function describe(el){
    const t = el && el.closest && el.closest('img[alt], [aria-label], [title]');
    if(!t || root.contains(t)) return null;
    return { el:t, text:(t.getAttribute('alt') || t.getAttribute('aria-label') || t.getAttribute('title') || '').trim() };
  }
  function showTip(e){
    if(!state.tips) return;
    const d = describe(e.target);
    if(!d || !d.text){ tip.hidden = true; return; }
    tip.textContent = d.text;
    tip.hidden = false;
    const r = d.el.getBoundingClientRect();
    tip.style.top = Math.max(8, r.top - tip.offsetHeight - 8) + 'px';
    tip.style.left = Math.min(window.innerWidth - tip.offsetWidth - 8, Math.max(8, r.left + r.width/2 - tip.offsetWidth/2)) + 'px';
  }
  document.addEventListener('mouseover', showTip);
  document.addEventListener('focusin', showTip);
  document.addEventListener('mouseout', () => { tip.hidden = true; });
  window.addEventListener('scroll', () => { tip.hidden = true; }, {passive:true});

  // Used by the button on the accessibility statement page
  // (deferred so the same click doesn't reach the outside-click handler and close it)
  window.SfaraditA11y = { open(){ setTimeout(() => setOpen(true)); } };
})();
