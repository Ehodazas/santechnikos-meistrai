import { places, levels, planAnchor, faultById, sentence } from './faults.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const INOUT = 'cubic-bezier(0.77, 0, 0.175, 1)';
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

/* ---------- Sakinio rinkiklis ---------- */
const hero = $('[data-selector]');
if (hero) {
  const words = { place: $('[data-word=place]', hero), fault: $('[data-word=fault]', hero) };
  const photo = $('[data-photo]', hero);
  const radios = name => $$(`input[name=${name}]`, hero);
  const params = new URLSearchParams(location.search);
  const state = { fault: 'bega', place: 'virtuveje' };
  const radioValue = name => radios(name).find(r => r.checked)?.value;

  // Žodis persirita savo eilutėje; kitas žodis pasislenka į naują vietą.
  const roll = (box, next) => {
    const old = box.lastElementChild;
    if (old.textContent === next) return;
    $$('.out', box).forEach(n => n.remove());
    const fresh = document.createElement('span');
    fresh.textContent = next;
    if (calm.matches) return old.replaceWith(fresh);
    old.classList.add('out');
    old.setAttribute('aria-hidden', 'true');
    box.append(fresh);
    old.animate([{ transform: 'none' }, { transform: 'translateY(-125%)' }], { duration: 420, easing: INOUT, fill: 'forwards' }).finished.then(() => old.remove(), () => {});
    fresh.animate([{ transform: 'translateY(125%)' }, { transform: 'none' }], { duration: 420, easing: INOUT });
  };
  const setSentence = (f, p) => {
    const was = words.fault.getBoundingClientRect();
    roll(words.place, places[p].label);
    const is = words.fault.getBoundingClientRect();
    if (!calm.matches && (was.left !== is.left || was.top !== is.top)) {
      words.fault.animate([{ transform: `translate(${was.left - is.left}px, ${was.top - is.top}px)` }, { transform: 'none' }], { duration: 420, easing: INOUT });
    }
    roll(words.fault, f.phrase);
  };

  let photoTurn = 0;
  const setPhoto = async p => {
    const turn = ++photoTurn, { photo: name, alt } = places[p];
    const next = photo.lastElementChild.cloneNode(true);
    const swap = s => s.replace(/img\/[a-z]+-/g, `img/${name}-`);
    const img = $('img', next);
    // Lėtame įrenginyje decode() gali užtrukti: atsisiuntus laukiame jo ne ilgiau kaip 400 ms.
    const loaded = new Promise(done => img.addEventListener('load', () => setTimeout(done, 400), { once: true }));
    $$('source, img', next).forEach(n => { n.srcset = swap(n.srcset); });
    img.src = swap(img.getAttribute('src'));
    img.alt = alt;
    await Promise.race([img.decode().catch(() => {}), loaded]);
    if (turn !== photoTurn) return; // jau pasirinkta kita vieta
    const below = [...photo.children];
    next.style.animation = 'none';
    photo.append(next);
    if (!calm.matches) await next.animate([{ clipPath: 'circle(0 at 0 100%)' }, { clipPath: 'circle(150% at 0 100%)' }], { duration: 700, easing: INOUT }).finished.catch(() => {});
    below.forEach(n => n.remove());
  };

  const render = (first = false) => {
    const f = faultById(state.fault);
    if (!f.places.includes(state.place)) state.place = f.places[0];
    const p = state.place, level = levels[f.level], q = `?gedimas=${f.id}&vieta=${p}`;

    radios('gedimas').forEach(r => { r.checked = r.value === f.id; });
    radios('vieta').forEach(r => { r.checked = r.value === p; r.closest('.opt').hidden = !f.places.includes(r.value); });
    hero.dataset.level = f.level;
    setSentence(f, p);
    if (!$(`img[src*="${places[p].photo}-"]`, photo.lastElementChild)) setPhoto(p); else photoTurn++;

    $('[data-steps]', hero).replaceChildren(...[f.first[p], ...f.steps].map(s => Object.assign(document.createElement('li'), { textContent: s })));
    $('[data-avoid]', hero).textContent = f.avoid;
    $('[data-verdict]', hero).textContent = level.verdict;
    $('[data-note]', hero).textContent = level.note;

    const call = { href: `tel:${hero.dataset.tel}`, text: `Skambinti ${hero.dataset.phone}` };
    const write = { href: `gedimai.html${q}#forma`, text: 'Palikti užklausą' };
    const [main, more] = {
      skubu: [call, write],
      palauks: [write, call],
      planas: [{ href: `irengimas.html#${planAnchor[p]}`, text: 'Žymėti darbus' }, call],
    }[f.level];
    for (const [sel, a] of [['[data-main]', main], ['[data-more]', more]]) { const el = $(sel, hero); el.href = a.href; el.textContent = a.text; }

    if (first) return;
    if (!calm.matches) $('[data-swap]', hero).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: OUT });
    $('[data-status]', hero).textContent = `${sentence(f, p)}. ${level.verdict}.`;
    history.replaceState(null, '', q + location.hash);
  };

  radios('gedimas').forEach(r => r.addEventListener('change', () => { state.fault = r.value; render(); }));
  radios('vieta').forEach(r => r.addEventListener('change', () => { state.place = r.value; render(); }));

  // Būsena iš nuorodos arba iš to, ką naršyklė atkūrė grįžus atgal.
  const pick = (v, ok, fallback) => (ok(v) ? v : fallback);
  state.fault = pick(params.get('gedimas'), v => !!faultById(v), state.fault);
  state.place = pick(params.get('vieta'), v => v in places, state.place);
  render(true);
  addEventListener('pageshow', e => {
    if (!e.persisted && (radioValue('gedimas') !== state.fault || radioValue('vieta') !== state.place)) render(true);
  });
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
