// АСТРА — демо-сайт. Перемикач напрямів, зоряне небо, калькулятори.
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const VS = '︎';
/* ---------- images per direction ---------- */
const IM = {
  hero:{a:'a-milky',b:'b-sun',c:'c-wheel',d:'d-pinkmoon'}, me:{a:'a-woman',b:'b-hands',c:'c-candles',d:'d-woman'},
  natal:{a:'a-wheel',b:'b-crystals',c:'c-engr',d:'d-crown'}, syn:{a:'a-redmoon',b:'b-flowers',c:'c-map',d:'d-peony'},
  year:{a:'a-sea',b:'b-mount',c:'c-observ',d:'d-dawn'}, kid:{a:'a-moon',b:'b-cozy',c:'c-crescent',d:'d-family'},
  date:{a:'a-clouds',b:'b-rays',c:'c-book',d:'d-pearl'}, course:{a:'a-globe',b:'b-tarot',c:'c-notebook',d:'d-tiara'},
  self:{a:'a-moon',b:'b-hands',c:'c-crescent',d:'d-milky'}, family:{a:'a-redmoon',b:'b-flowers',c:'c-map',d:'d-family'},
  biz:{a:'a-globe',b:'b-cozy',c:'c-observ',d:'d-toast'}
};
const NAMES = {d:'Королівська ніжність', a:'Нічне небо', b:'Сонячний ритуал', c:'Обсерваторія'};
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $$('img[data-k]').forEach(i => { const m = IM[i.dataset.k]; if (m) i.src = 'img/' + m[t] + '.jpg'; });
  $$('.ts button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  try { localStorage.setItem('oksana-theme', t); } catch (e) {}
  document.dispatchEvent(new Event('themechange'));
}
let saved = 'd'; try { saved = localStorage.getItem('oksana-theme') || 'd'; } catch (e) {}
const qt = new URLSearchParams(location.search).get('t'); if (qt && IM.hero[qt]) saved = qt;
const ts = document.createElement('div'); ts.className = 'ts';
ts.innerHTML = '<span>Стиль сайту:</span>' + ['d','a','b','c'].map(t =>
  `<button data-t="${t}" title="${NAMES[t]}"><i style="background:${{d:'#f3e4e7;box-shadow:0 0 0 2px #3d2352',a:'#0f1324;box-shadow:0 0 0 2px #c9a45c',b:'#f6efe4;box-shadow:0 0 0 2px #c0623b',c:'#efe9dc;box-shadow:0 0 0 2px #1f3a5f'}[t]}"></i>${t.toUpperCase()}</button>`).join('');
document.body.appendChild(ts);
ts.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setTheme(b.dataset.t); });
setTheme(saved);

/* ---------- burger, reveal ---------- */
const bg = $('.burger'); if (bg) bg.onclick = () => $('.nav').classList.toggle('open');
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
if (location.search.includes('shot')) $$('.rv').forEach(el => el.classList.add('in')); else $$('.rv').forEach(el => io.observe(el));

/* ---------- starry sky (direction A) ---------- */
const cv = document.createElement('canvas'); cv.id = 'sky'; document.body.prepend(cv);
const cx = cv.getContext('2d'); let stars = [];
function sizeSky() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
  stars = Array.from({length: Math.round(innerWidth * innerHeight / 5200)}, () => ({x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.3 + .2, p: Math.random() * 6.28, s: Math.random() * .02 + .004})); }
sizeSky(); addEventListener('resize', sizeSky);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// «Доторкнутися до зірок»: зірки біля курсора з'єднуються в сузір'я
const mouse = {x: -999, y: -999};
addEventListener('pointermove', e => { mouse.x = e.clientX * devicePixelRatio; mouse.y = e.clientY * devicePixelRatio; });
addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
(function draw() {
  const th = document.documentElement.dataset.theme;
  if (th === 'a' || th === 'd') {
    cx.clearRect(0, 0, cv.width, cv.height);
    const col = th === 'a' ? '243,233,207' : '176,138,74', R = 150 * devicePixelRatio, near = [];
    for (const s of stars) { s.p += s.s; const y = ((s.y - scrollY * .15 * devicePixelRatio) % cv.height + cv.height) % cv.height;
      const dd = Math.hypot(s.x - mouse.x, y - mouse.y), boost = dd < R ? 1 - dd / R : 0; if (boost) near.push([s.x, y, boost]);
      cx.globalAlpha = Math.min(1, (th === 'a' ? .35 : .25) + Math.sin(s.p) * .25 + .25 + boost * .8); cx.fillStyle = `rgb(${col})`;
      cx.beginPath(); cx.arc(s.x, y, (s.r + boost * 1.6) * devicePixelRatio * (th === 'd' ? .9 : 1), 0, 6.29); cx.fill(); }
    cx.lineWidth = devicePixelRatio * .8;
    for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) { const [x1, y1, b1] = near[i], [x2, y2, b2] = near[j];
      if (Math.hypot(x1 - x2, y1 - y2) < R * .7) { cx.globalAlpha = Math.min(b1, b2) * .7; cx.strokeStyle = `rgb(${col})`; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); } }
  }
  if (!still) requestAnimationFrame(draw);
})();

/* ---------- astronomy (simplified) ---------- */
const SIGNS = [
 ['♈','Овен','21.03–19.04','Вогонь','сміливість, старт, пряма дія'],['♉','Телець','20.04–20.05','Земля','стабільність, смак, надійність'],
 ['♊','Близнята','21.05–20.06','Повітря','цікавість, слова, легкість'],['♋','Рак','21.06–22.07','Вода','турбота, дім, глибокі почуття'],
 ['♌','Лев','23.07–22.08','Вогонь','щедрість, творчість, сцена'],['♍','Діва','23.08–22.09','Земля','уважність, порядок, служіння'],
 ['♎','Терези','23.09–22.10','Повітря','гармонія, партнерство, естетика'],['♏','Скорпіон','23.10–21.11','Вода','глибина, пристрасть, трансформація'],
 ['♐','Стрілець','22.11–21.12','Вогонь','свобода, сенси, подорожі'],['♑','Козеріг','22.12–19.01','Земля','мета, дисципліна, вершини'],
 ['♒','Водолій','20.01–18.02','Повітря','ідеї, друзі, інакшість'],['♓','Риби','19.02–20.03','Вода','інтуїція, мрії, співчуття']];
const rad = d => d * Math.PI / 180, norm = d => ((d % 360) + 360) % 360;
const jd = date => date.getTime() / 86400000 - 10957.5; // days since J2000.0
function sunLon(d) { const g = rad(357.529 + .98560028 * d), q = 280.459 + .98564736 * d; return norm(q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)); }
function moonLon(d) { const L = 218.316 + 13.176396 * d, M = rad(134.963 + 13.064993 * d), F = rad(93.272 + 13.22935 * d), D = rad(297.85 + 12.190749 * d);
  return norm(L + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D - M) + .658 * Math.sin(2 * D)); }
const PL = {'☿':[.387,252.25,4.09233],'♀':[.723,181.98,1.60213],'♂':[1.524,355.43,.52402],'♃':[5.203,34.35,.08308],'♄':[9.537,50.08,.03346]};
function geo(p, d) { const [a, L0, n] = PL[p], L = rad(L0 + n * d), E = rad(sunLon(d) + 180);
  return norm(Math.atan2(a * Math.sin(L) - Math.sin(E), a * Math.cos(L) - Math.cos(E)) * 180 / Math.PI); }
function asc(d, lat, lon) { const ramc = rad(norm(280.46061837 + 360.98564736629 * d + lon)), e = rad(23.4393), f = rad(lat);
  return norm(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(e) + Math.tan(f) * Math.sin(e))) * 180 / Math.PI); }
const signOf = lon => SIGNS[Math.floor(norm(lon) / 30)];
function sunSignByDate(m, dd) { const b = [[1,20],[2,19],[3,21],[4,20],[5,21],[6,21],[7,23],[8,23],[9,23],[10,23],[11,22],[12,22]];
  // index of sign starting in month m: Aquarius(10) starts Jan 20
  const start = [10,11,0,1,2,3,4,5,6,7,8,9]; const i = m - 1; return SIGNS[dd >= b[i][1] ? start[i] : (start[i] + 11) % 12]; }

/* ---------- quick sign calculator (home) ---------- */
const qf = $('#qsign');
if (qf) qf.addEventListener('submit', e => { e.preventDefault(); const v = $('#qdate').value; if (!v) return;
  const [y, m, d] = v.split('-').map(Number); const s = sunSignByDate(m, d);
  const dt = new Date(Date.UTC(y, m - 1, d, 10)); const mo = signOf(moonLon(jd(dt)));
  $('#qres').innerHTML = `<div class="glyph">${s[0]}${VS}</div><p class="eyebrow">Ваш знак Сонця</p><h3>${s[1]}</h3><p class="mute">${s[3]} · ${s[4]}</p>
   <p class="mute" style="font-size:15px">Місяць того дня, ймовірно, у знаку <b>${mo[1]}</b> ${mo[0]}${VS} — він про емоції та відчуття безпеки.</p>
   <a class="btn" href="natalna-karta.html?d=${v}">Побудувати карту</a>`; });

/* ---------- moon phase ---------- */
function moonPhase(date = new Date()) { const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14);
  return (((date - ref) / 86400000) % syn + syn) % syn / syn; }
function drawMoon(c, ph) { const x = c.getContext('2d'), s = c.width = c.height = 168, r = 70, m = s / 2;
  const st = getComputedStyle(document.documentElement), lit = st.getPropertyValue('--acc').trim(), dark = st.getPropertyValue('--bg3').trim();
  x.clearRect(0, 0, s, s); x.fillStyle = dark; x.beginPath(); x.arc(m, m, r, 0, 6.29); x.fill();
  x.fillStyle = lit; x.beginPath(); const w = Math.cos(ph * 2 * Math.PI) * r;
  if (ph < .5) { x.arc(m, m, r, -Math.PI / 2, Math.PI / 2); x.ellipse(m, m, Math.abs(w), r, 0, Math.PI / 2, -Math.PI / 2, w > 0); }
  else { x.arc(m, m, r, Math.PI / 2, -Math.PI / 2); x.ellipse(m, m, Math.abs(w), r, 0, -Math.PI / 2, Math.PI / 2, w > 0); }
  x.fill(); }
const PH = ['Молодик','Молодий місяць','Перша чверть','Зростаючий місяць','Повня','Спадний місяць','Остання чверть','Старий місяць'];
const ADV = ['час намірів і тиші','починайте маленькі справи','перші перешкоди — перевірка рішень','доводьте почате до кінця','емоції на піку, бережіть стосунки','діліться, дякуйте, віддавайте','відпускайте зайве','відпочинок і підсумки'];
function renderMoon() { $$('.moon').forEach(b => { const p = moonPhase(), i = Math.round(p * 8) % 8, d = new Date();
  drawMoon($('canvas', b), p); const ml = signOf(moonLon(jd(d)));
  $('.mtxt', b).innerHTML = `<p class="eyebrow">Місяць сьогодні · ${d.toLocaleDateString('uk-UA', {day:'numeric', month:'long'})}</p><h3>${PH[i]} у знаку ${ml[1]} ${ml[0]}${VS}</h3><p class="mute">${ADV[i][0].toUpperCase() + ADV[i].slice(1)}.</p>`; }); }
renderMoon(); document.addEventListener('themechange', renderMoon);

/* ---------- horoscopes ---------- */
const HT = [
 ['Енергії багато — направте її в одну справу, а не в п\'ять.','Скажіть прямо, чого хочете: вас почують.','Добрий тиждень для старту нового проєкту.'],
 ['Сповільніться й подбайте про тіло — це дасть ресурс.','Маленькі жести турботи важать більше за слова.','Гроші люблять порядок: перегляньте підписки.'],
 ['Багато розмов — фільтруйте, що справді важливо.','Легкий флірт і листування піднімуть настрій.','Вдалий час для переговорів і навчання.'],
 ['Хочеться тиші й дому — дозвольте собі це.','Відкрийте серце, але не рятуйте всіх.','Рішення приймайте не на емоціях, а з ранку.'],
 ['Вас помічають — не ховайте свій талант.','Романтика поруч, якщо дати їй місце в календарі.','Покажіть свою роботу публічно.'],
 ['Наведіть лад в одній зоні життя — стане легше всюди.','Критику залиште, додайте теплоти.','Деталі вирішують: перевірте документи.'],
 ['Шукайте баланс між «хочу» і «треба».','Чесна розмова про очікування зблизить.','Партнерство буде вигіднішим, ніж соло.'],
 ['Глибокий тиждень: те, що приховане, виходить на світло.','Довіряйте, але не розчиняйтеся.','Час завершити старе, щоб звільнити місце.'],
 ['Плануйте подорож чи курс — горизонт кличе.','Свобода в парі — не загроза, а ресурс.','Велика мета розкладається на малі кроки.'],
 ['Ви сильні, але не мусите тягти все самі.','Покажіть м\'якість — це не слабкість.','Добрий час для довгих планів і кар\'єри.'],
 ['Ідеї летять — запишіть їх, не відкидайте.','Друзі стануть опорою.','Спробуйте нестандартний підхід у старій задачі.'],
 ['Інтуїція підказує вірно — слухайте тіло й сни.','Не ідеалізуйте — дивіться на вчинки.','Творчі задачі вдаються краще за рутину.']];
const sg = $('#signs');
if (sg) { sg.innerHTML = SIGNS.map((s, i) => `<button class="sign" data-i="${i}"><span class="g">${s[0]}${VS}</span><b>${s[1]}</b><small>${s[2]}</small></button>`).join('');
  let cur = 7, tab = 0;
  const show = () => { $$('.sign', sg).forEach((b, i) => b.classList.toggle('on', i === cur)); const s = SIGNS[cur];
    $('#hbox').innerHTML = `<div class="glyph">${s[0]}${VS}</div><div><div class="tabs">${['Загальне','Любов','Робота й гроші'].map((t, i) => `<button data-tab="${i}" class="${i === tab ? 'on' : ''}">${t}</button>`).join('')}</div>
      <p class="eyebrow">${s[1]} · ${s[3]} · тиждень 24–30 листопада</p><h3 style="margin:10px 0 12px;font-size:34px">${HT[cur][tab]}</h3><p class="mute">Ключові слова знаку: ${s[4]}. Це загальний прогноз для Сонця — персональний залежить від усієї карти.</p>
      <a class="btn ghost" style="margin-top:20px" href="zapys.html?s=year">Персональний прогноз</a></div>`; };
  sg.onclick = e => { const b = e.target.closest('.sign'); if (b) { cur = +b.dataset.i; show(); $('#hbox').scrollIntoView({behavior: 'smooth', block: 'nearest'}); } };
  $('#hbox').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { tab = +b.dataset.tab; show(); } };
  show(); }

/* ---------- natal wheel ---------- */
const CITIES = {kyiv:[50.45,30.52,'Київ'],lviv:[49.84,24.03,'Львів'],odesa:[46.48,30.72,'Одеса'],kharkiv:[49.99,36.23,'Харків'],dnipro:[48.46,35.05,'Дніпро'],warsaw:[52.23,21.01,'Варшава']};
function wheel(el, d, a) {
  const C = 260, P = (lon, r) => { const t = rad(180 + lon - a); return [C + r * Math.cos(t), C - r * Math.sin(t)]; };
  let s = `<svg viewBox="0 0 520 520"><g fill="none" stroke="var(--line)" stroke-width="1"><circle cx="260" cy="260" r="250" stroke="var(--acc)" opacity=".6"/><circle cx="260" cy="260" r="205"/><circle cx="260" cy="260" r="120"/></g>`;
  for (let i = 0; i < 12; i++) { const l = i * 30, [x1, y1] = P(l, 205), [x2, y2] = P(l, 250), [gx, gy] = P(l + 15, 228);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--line)"/><text x="${gx}" y="${gy}" fill="var(--acc-txt)" font-size="22" text-anchor="middle" dominant-baseline="central">${SIGNS[i][0]}${VS}</text>`; }
  for (let h = 0; h < 12; h++) { const l = a + h * 30, [x1, y1] = P(l, 120), [x2, y2] = P(l, 205), [nx, ny] = P(l + 15, 132);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--line)" ${h % 3 === 0 ? 'stroke-width="2" stroke="var(--acc)"' : ''}/><text x="${nx}" y="${ny}" fill="var(--mute)" font-size="10" text-anchor="middle" dominant-baseline="central">${h + 1}</text>`; }
  const pts = [['☉', sunLon(d)], ['☽', moonLon(d)], ...Object.keys(PL).map(p => [p, geo(p, d)])];
  const asp = [[0,'var(--acc)'],[60,'#6fa0c8'],[90,'#c86f6f'],[120,'#6fa0c8'],[180,'#c86f6f']];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { let df = Math.abs(pts[i][1] - pts[j][1]); df = Math.min(df, 360 - df);
    const hit = asp.find(([g]) => g && Math.abs(df - g) < 6); if (hit) { const [x1, y1] = P(pts[i][1], 118), [x2, y2] = P(pts[j][1], 118);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${hit[1]}" stroke-width="1.2" opacity=".75"/>`; } }
  const used = []; pts.forEach(([g, l]) => { let r = 175; while (used.some(u => Math.abs(u[0] - l) < 9 && u[1] === r)) r -= 26; used.push([l, r]);
    const [x, y] = P(l, r), [tx, ty] = P(l, 205); s += `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="var(--acc)" opacity=".35"/><circle cx="${x}" cy="${y}" r="15" fill="var(--bg2)" stroke="var(--acc)"/><text x="${x}" y="${y + 1}" fill="var(--ink)" font-size="17" text-anchor="middle" dominant-baseline="central">${g}${VS}</text>`; });
  const [ax, ay] = P(a, 250); s += `<text x="${ax - 30}" y="${ay}" fill="var(--acc-txt)" font-size="12" text-anchor="end" dominant-baseline="central">ASC</text></svg>`;
  el.innerHTML = s; return pts; }
const nf = $('#natal');
if (nf) { const pd = new URLSearchParams(location.search).get('d'); if (pd) $('#ndate').value = pd;
  const NM = {'☉':'Сонце — ядро особистості','☽':'Місяць — емоції й безпека','☿':'Меркурій — мислення','♀':'Венера — любов і цінності','♂':'Марс — дія й бажання','♃':'Юпітер — зростання','♄':'Сатурн — уроки й межі'};
  const run = () => { const v = $('#ndate').value || '1994-05-14', t = $('#ntime').value || '12:00', c = CITIES[$('#ncity').value];
    const [y, m, dd] = v.split('-').map(Number), [hh, mm] = t.split(':').map(Number);
    const tz = (m > 3 && m < 11) ? 3 : 2; const d = jd(new Date(Date.UTC(y, m - 1, dd, hh - tz, mm)));
    const a = asc(d, c[0], c[1]); const pts = wheel($('#wheel'), d, a);
    $('#legend').innerHTML = `<div><i>↑</i>Асцендент — у знаку <b>&nbsp;${signOf(a)[1]}</b></div>` + pts.map(([g, l]) => `<div><i>${g}${VS}</i>${NM[g].split(' — ')[0]} — <b>&nbsp;${signOf(l)[1]}</b>&nbsp;${Math.floor(l % 30)}°</div>`).join('');
    $('#ntitle').textContent = `Карта: ${new Date(y, m - 1, dd).toLocaleDateString('uk-UA', {day:'numeric', month:'long', year:'numeric'})}, ${t}, ${c[2]}`; };
  nf.addEventListener('submit', e => { e.preventDefault(); run(); $('#wheel').scrollIntoView({behavior: 'smooth', block: 'center'}); });
  run(); }

/* ---------- blog filter ---------- */
const ch = $('.chips');
if (ch) ch.onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('button', ch).forEach(x => x.classList.toggle('on', x === b));
  $$('.post').forEach(p => p.style.display = (b.dataset.f === 'all' || p.dataset.f === b.dataset.f) ? '' : 'none'); };

/* ---------- booking ---------- */
const bk = $('#book');
if (bk) { const ps = new URLSearchParams(location.search).get('s'); if (ps) { const r = $(`input[name=service][value=${ps}]`); if (r) r.checked = true; }
  const upd = () => { const s = $('input[name=service]:checked'), f = $('input[name=format]:checked');
    const price = +s.dataset.p + (f.value === 'video' ? 0 : -300 * (+s.dataset.p > 1500));
    $('#sum-s').textContent = s.dataset.n; $('#sum-f').textContent = f.dataset.n; $('#sum-t').textContent = price.toLocaleString('uk-UA') + ' грн'; };
  bk.addEventListener('change', upd); upd();
  bk.addEventListener('submit', e => { e.preventDefault(); bk.style.display = 'none'; $('.ok').style.display = 'block'; $('.ok').scrollIntoView({behavior: 'smooth', block: 'center'}); }); }
})();
