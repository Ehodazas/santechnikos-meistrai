import { levels, faultById, sentence } from './faults.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const store = { // privatus režimas gali drausti saugyklą
  get: k => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* sąrašas tiesiog neišliks */ } },
};

/* ---------- Meniu ---------- */
const toggle = $('.toggle'), menu = $('#meniu');
const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); };
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});
document.addEventListener('click', e => { if (!e.target.closest('.top')) setMenu(false); });

/* ---------- Viršaus skambučio nuoroda telefone pasirodo tik nuslinkus nuo hero mygtuko ---------- */
const quiet = $('.top-call.quiet');
if (quiet) new IntersectionObserver(([e]) => quiet.classList.toggle('quiet', e.isIntersecting)).observe($('.hero .btn'));

/* ---------- Diagnostika: problema → vieta → ką daryti ---------- */
const diag = $('[data-diag]');
if (diag) {
  const panels = $$('[data-panel]', diag);
  const params = new URLSearchParams(location.search);
  const state = { fault: faultById(params.get('gedimas')), place: null };
  if (state.fault?.places.includes(params.get('vieta'))) state.place = params.get('vieta');

  const answer = (f, p) => {
    const level = levels[f.level], q = `?gedimas=${f.id}&vieta=${p}`;
    $('[data-testid=sentence]', diag).textContent = sentence(f, p);
    $('[data-verdict]', diag).textContent = `${level.verdict}.`;
    $('[data-note]', diag).textContent = level.note;
    $('[data-steps]', diag).replaceChildren(...[f.first[p], ...f.steps].map(t => Object.assign(document.createElement('li'), { textContent: t })));
    $('[data-avoid]', diag).textContent = f.avoid;

    const call = { href: `tel:${diag.dataset.tel}`, text: 'Skambinti meistrui' };
    const write = { href: `gedimai.html${q}#forma`, text: 'Palikti užklausą' };
    const [main, more] = f.level === 'skubu' ? [call, write] : [write, call];
    for (const [sel, a] of [['[data-main]', main], ['[data-more]', more]]) { const el = $(sel, diag); el.href = a.href; el.textContent = a.text; }
  };

  const press = (attr, value) => $$(`[data-${attr}]`, diag).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[attr] === value)));
  let grow;
  const show = (user, back = false) => {
    const { fault: f, place: p } = state, step = !f ? 1 : !p ? 2 : 3;
    const was = user ? diag.offsetHeight : 0;
    diag.dataset.step = step;
    press('fault', f?.id);
    press('place', p);
    if (f) {
      $('[data-testid=where]', diag).textContent = `Kur ${f.phrase}?`;
      $$('[data-place]', diag).forEach(b => { b.parentElement.hidden = !f.places.includes(b.dataset.place); });
    }
    if (step === 3) answer(f, p);
    // Pasirinkimai lieka matomi, kitas žingsnis išsiskleidžia po jais.
    panels.forEach(n => { n.hidden = +n.dataset.panel > step; });
    if (!user) return;

    const q = new URLSearchParams(location.search);
    q.delete('gedimas'); q.delete('vieta');
    if (f) q.set('gedimas', f.id);
    if (p) q.set('vieta', p);
    history.replaceState(null, '', `${location.pathname}${q.size ? `?${q}` : ''}${location.hash}`);

    // Fokusas – ant naujo žingsnio antraštės, kad jį perskaitytų ir ekrano skaitytuvas.
    const panel = panels[step - 1], top = diag.getBoundingClientRect().top;
    (step === 1 ? $('[data-fault]', panel) : $('h3', panel)).focus({ preventScroll: true });
    if (top < 0) diag.scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' });
    if (calm.matches) return;
    grow?.cancel();
    const now = diag.offsetHeight;
    if (was !== now) grow = diag.animate([{ height: `${was}px` }, { height: `${now}px` }], { duration: 420, easing: OUT });
    if (!back && step > 1) panel.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 80, easing: OUT, fill: 'backwards' });
  };

  diag.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.fault) { state.fault = faultById(b.dataset.fault); state.place = null; show(true); }
    else if (b.dataset.place) { state.place = b.dataset.place; show(true); }
    else if ('restart' in b.dataset) { state.fault = state.place = null; show(true, true); }
    else if ('back' in b.dataset) { if (state.place) state.place = null; else state.fault = null; show(true, true); }
  });
  show(false);
}

/* ---------- Gedimų puslapio rodyklė ---------- */
const faultNav = $('.fault-nav');
if (faultNav) {
  const links = new Map($$('a', faultNav).map(a => [a.hash.slice(1), a]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.removeAttribute('aria-current'));
    links.get(e.target.id).setAttribute('aria-current', 'true');
  }), { rootMargin: '-20% 0px -70%' });
  links.forEach((_, id) => io.observe(document.getElementById(id)));
}

/* ---------- Darbų sąrašas ---------- */
const KEY = 'sm-darbai';
const works = $$('[data-testid=work]');
const chosen = () => works.filter(w => w.checked).map(w => w.value);
const plural = n => (n % 10 === 1 && n % 100 !== 11 ? 'darbas' : n % 10 > 1 && (n % 100 < 11 || n % 100 > 19) ? 'darbai' : 'darbų');
if (works.length) {
  const list = $('[data-list]'), btn = $('.list .btn'), bar = $('[data-bar]');
  const say = t => { $('[data-list-status]').textContent = t; };

  const drawList = animate => {
    const now = chosen();
    const tops = new Map([...list.children, btn].map(n => [n.dataset.work || 'btn', n.getBoundingClientRect().top]));
    const existing = new Map([...list.children].map(li => [li.dataset.work, li]));
    list.replaceChildren(...now.map(w => existing.get(w) || makeItem(w)));
    $('[data-empty]').hidden = now.length > 0;
    $('[data-count]').textContent = `${now.length} ${plural(now.length)} sąraše`;
    bar.hidden = now.length === 0;
    $('[data-chosen]').textContent = now.length ? now.join(', ') : 'Nepažymėta. Aprašykite darbus žemiau.';
    store.set(KEY, JSON.stringify(now));
    if (!animate || calm.matches) return;
    for (const n of [...list.children, btn]) {
      const was = tops.get(n.dataset.work || 'btn');
      if (was === undefined) n.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: 380, easing: OUT });
      else { const d = was - n.getBoundingClientRect().top; if (d) n.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 280, easing: OUT }); }
    }
  };
  const makeItem = w => {
    const li = document.createElement('li');
    li.dataset.work = w;
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Išimti' });
    b.setAttribute('aria-label', `Išimti: ${w}`);
    b.addEventListener('click', () => {
      const i = [...list.children].indexOf(li);
      works.find(x => x.value === w).checked = false;
      drawList(true);
      (list.children[Math.min(i, list.children.length - 1)]?.querySelector('button') || btn).focus({ preventScroll: true });
      say(`Išimta: ${w}`);
    });
    li.append(w, b);
    return li;
  };

  let saved = [];
  try { saved = JSON.parse(store.get(KEY)) || []; } catch { /* sugadintas įrašas */ }
  works.forEach(w => {
    w.checked = saved.includes(w.value);
    w.addEventListener('change', () => { drawList(true); say(`${w.checked ? 'Įdėta' : 'Išimta'}: ${w.value}`); });
  });
  drawList(false);

  // Kol matoma forma, apatinė juosta nereikalinga ir dengtų laukus.
  new IntersectionObserver(([e]) => { bar.hidden = e.isIntersecting || !chosen().length; }).observe($('#forma'));
}

/* ---------- Formos: paruošia laišką, nieko nesiunčia ---------- */
const messages = {
  gedimas: 'Pasirinkite, kas nutiko.', vieta: 'Pasirinkite, kurioje vietoje.', vardas: 'Įrašykite vardą.',
  telefonas: 'Įrašykite telefono numerį, pvz., +370 600 00000.', adresas: 'Įrašykite adresą, kuriuo atvykti.',
  etapas: 'Pasirinkite, kokia būklė dabar.', vietove: 'Įrašykite miestą ar gyvenvietę.',
  pastas: 'Įrašykite visą el. pašto adresą, pvz., vardas@gmail.com.', aprasymas: 'Pažymėkite bent vieną darbą arba trumpai aprašykite, ko reikia.',
  sutikimas: 'Pažymėkite sutikimą, kad galėtume atsakyti.',
};
const invalid = el => {
  const v = el.value.trim();
  if (el.name === 'aprasymas') return !v && !chosen().length;
  if (el.type === 'checkbox') return !el.checked;
  if (el.required && !v) return true;
  if (el.name === 'telefonas') { const d = v.replace(/\D/g, ''); return !/^[+\d\s()-]+$/.test(v) || d.length < 8 || d.length > 15; }
  if (el.name === 'pastas') return !!v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  return false;
};
const mark = (el, bad) => {
  const e = document.getElementById(`${el.id}-e`);
  e.textContent = bad ? messages[el.name] : '';
  e.hidden = !bad;
  if (bad) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
};

$$('form[data-form]').forEach(form => {
  const kind = form.dataset.form, done = form.parentElement.querySelector('.done');
  const fields = $$('input[id], select, textarea', form);
  const val = n => form.elements[n].value.trim();
  const label = n => form.elements[n].selectedOptions[0].textContent;

  if (kind === 'gedimas') {
    const params = new URLSearchParams(location.search);
    for (const n of ['gedimas', 'vieta']) { const el = form.elements[n], v = params.get(n); if ([...el.options].some(o => o.value === v)) el.value = v; }
    $$('[data-pick]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      form.elements.gedimas.value = a.dataset.pick;
      mark(form.elements.gedimas, false);
      $('#forma').scrollIntoView();
      form.elements.vieta.focus({ preventScroll: true });
    }));
  }

  const compose = () => {
    const rows = kind === 'gedimas'
      ? [['Gedimas', label('gedimas')], ['Vieta', label('vieta')], ['Vardas', val('vardas')], ['Telefonas', val('telefonas')], ['Adresas', val('adresas')], ['Papildomai', val('pastaba')]]
      : [['Darbai', chosen().join(', ')], ['Objektas', form.elements.objektas.value], ['Būklė', val('etapas')], ['Pradžia', val('pradzia')], ['Aprašymas', val('aprasymas')], ['Vardas', val('vardas')], ['Telefonas', val('telefonas')], ['El. paštas', val('pastas')], ['Vietovė', val('vietove')]];
    return {
      subject: kind === 'gedimas' ? `Gedimas: ${label('gedimas')}, ${val('adresas')}` : `Planuojami darbai, ${val('vietove')}`,
      text: rows.filter(r => r[1]).map(r => r.join(': ')).join('\n'),
    };
  };

  form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid')) mark(e.target, invalid(e.target)); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = fields.filter(el => { const b = invalid(el); mark(el, b); return b; });
    if (bad.length) return bad[0].focus();
    const { subject, text } = compose();
    $('pre', done).textContent = text;
    $('[data-copied]', done).textContent = '';
    $('[data-copy]', done).textContent = 'Kopijuoti tekstą';
    form.hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
    done.scrollIntoView({ block: 'center' });
    location.href = `mailto:${done.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
  });

  $('[data-edit]', done).addEventListener('click', () => { done.hidden = true; form.hidden = false; fields[0].focus(); });
  $('[data-copy]', done).addEventListener('click', async e => {
    const pre = $('pre', done);
    let msg = 'Nukopijuota';
    try { await navigator.clipboard.writeText(pre.textContent); } catch {
      getSelection().selectAllChildren(pre);
      msg = 'Tekstas pažymėtas, nukopijuokite jį';
    }
    e.target.textContent = msg;
    $('[data-copied]', done).textContent = msg;
  });
});
