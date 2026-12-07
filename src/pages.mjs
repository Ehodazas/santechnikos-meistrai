import { company as c } from './company.mjs';
import { pic, callBtn, chat, demo } from './layout.mjs';
import { faults, places } from '../v2/js/faults.js';
import { works } from './works.mjs';
import { services } from './services.mjs';

const radio = (name, value, label, checked, extra = '') =>
  `<label class="opt${extra}"><input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}><span>${label}</span></label>`;
const options = (list, first) => `<option value="">${first}</option>` + list.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');

const field = (id, label, input, { opt = false, hint = '' } = {}) => `
        <div class="field">
          <label for="${id}">${label}${opt ? ' <span class="opt-note">(neprivaloma)</span>' : ''}</label>
          ${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}
          ${input}
          <p class="err" id="${id}-e" data-testid="form-error" hidden></p>
        </div>`;
const text = (id, name, attrs = '') => `<input id="${id}" name="${name}" ${attrs} aria-describedby="${id}-e">`;

const consent = p => `
        <div class="field consent">
          <label for="${p}-sutikimas"><input type="checkbox" id="${p}-sutikimas" name="sutikimas" required data-testid="consent" aria-describedby="${p}-sutikimas-e"><span>Sutinku, kad duomenys būtų naudojami atsakyti į šią užklausą. <a href="privatumo-politika.html">Privatumo politika</a></span></label>
          <p class="err" id="${p}-sutikimas-e" data-testid="form-error" hidden></p>
        </div>`;
const submit = `
        <p class="form-note">Mygtukas paruoš laišką jūsų el. pašto programoje. Užklausą gausime, kai jį išsiųsite.</p>
        <button class="btn" type="submit">Paruošti laišką</button>`;
const result = `
      <div class="done" data-testid="form-ready" data-email="${c.email}" tabindex="-1" hidden>
        <h3>Laiškas paruoštas, bet dar neišsiųstas</h3>
        <p>Jei el. pašto programa neatsidarė, nukopijuokite tekstą ir išsiųskite adresu <a href="mailto:${c.email}">${c.email}</a>${demo} arba paskambinkite.</p>
        <pre data-testid="mail-text" tabindex="0" role="region" aria-label="Laiško tekstas"></pre>
        <div class="row"><button class="btn" type="button" data-copy>Kopijuoti tekstą</button><button class="link" type="button" data-edit>Taisyti užklausą</button></div>
        <p class="sr" role="status" data-copied></p>
      </div>`;

// Įrengimo sritys: naudoja pradžia ir įrengimo puslapis.
const rooms = [
  { id: 'vonia', title: 'Vonia ir tualetas', photo: 'vonia', alt: 'Vonios kambarys su pakabinamu klozetu ir rausvu praustuvu', text: 'Vamzdžių vietas reikia žinoti prieš klijuojant plyteles, todėl kreipkitės dar iki apdailos.', works: ['Praustuvas ir maišytuvas', 'Pastatomas klozetas', 'Pakabinamas klozetas su rėmu', 'Dušo kabina ar padėklas', 'Vonia', 'Gyvatukas', 'Skalbimo mašinos prijungimas'] },
  { id: 'virtuve', title: 'Virtuvė', photo: 'plautuve', alt: 'Balta plautuvė ir chromuotas maišytuvas ant medinio stalviršio', text: 'Pasakykite, kur stovės plautuvė ir indaplovė. Jei jos keičia vietą, gali tekti pailginti vandens ir nuotekų vamzdžius.', works: ['Plautuvė ir maišytuvas', 'Indaplovės prijungimas', 'Vandens filtras'] },
  { id: 'sildymas', title: 'Šildymas ir karštas vanduo', photo: 'radiatorius', alt: 'Baltas sekcijinis radiatorius prie žalios sienos', text: 'Daugiabučio šildymo sistemos pakeitimus reikia derinti su namo administratoriumi ar bendrija.', works: ['Radiatorių keitimas', 'Grindinis šildymas', 'Katilo prijungimas', 'Vandens šildytuvas', 'Sistemos praplovimas ir balansavimas'] },
  { id: 'vamzdynas', title: 'Vamzdynai', photo: 'siena', alt: 'Nauji vamzdžiai atidengtoje mūrinėje sienoje', text: 'Senus metalinius vamzdžius patogiausia keisti per remontą, kol sienos atidengtos.', works: ['Senų vamzdžių keitimas', 'Vandens įvadas ir skaitiklio mazgas', 'Kanalizacijos vamzdynas', 'Filtrai ir slėgio reduktorius'] },
];

/* ---------- Pradžia ---------- */
// Ikonos iš tos pačios storo vamzdžio formos kaip logotipas; šviesesnis tonas rodo, kas negerai.
const icon = {
  bega: '<path d="M3 11h15a9 9 0 0 1 9 9v3"/><path d="M12 11V5M7 5h10"/><path class="hint-tone" d="M27 29.500v6"/>',
  uzsikimso: '<path d="M8 4v17a8.500 8.500 0 0 0 17 0v-3a6 6 0 0 1 6-6h6"/><path class="hint-tone" d="M11.500 27.500a8.500 8.500 0 0 0 10 0"/>',
  nesyla: '<path d="M7 20v13M16 20v13M25 20v13M34 20v13"/><path class="hint-tone" d="M7 7v8M16 7v8M25 7v8M34 7v8"/>',
  kvapas: '<path d="M4 6h32"/><path d="M11 6v12M20 6v20M29 6v8"/><path class="hint-tone" d="M11 24v3M20 32v4M29 20v3"/>',
  srove: '<path d="M20 4v7M8 19a12 8 0 0 1 24 0z"/><path class="hint-tone" d="M13 26v3M20 26v9M27 26v3"/>',
};
const home = `
    <section class="hero">
      <div class="hero-photo">${pic('meistras', 'Santechnikas tvarko vamzdžius vonios kambaryje, šalia įrankių dėžė', '(min-width: 900px) 62vw, 125vw', { eager: true })}</div>
      <div class="hero-text">
        <h1><span>Santechnikas</span> <span>Vilniuje ir rajone</span></h1>
        <p class="lead">Šaliname gedimus, montuojame prietaisus ir keičiame vamzdynus butuose bei namuose.</p>
        ${callBtn('primary-cta')}
      </div>
    </section>

    <section class="diag" id="diagnostika" data-diag data-step="1" data-tel="${c.phoneHref}" data-testid="diag" aria-labelledby="diag-h">
      <h2 id="diag-h">Kas nutiko namuose?</h2>
      <div class="diag-main">
        <div data-panel="1">
          <ul class="faults-row">
            ${faults.map(f => `<li><button type="button" data-fault="${f.id}" aria-pressed="false"><svg viewBox="0 0 40 40" aria-hidden="true">${icon[f.id]}</svg><span>${f.short}</span></button></li>`).join('\n            ')}
          </ul>
          <p class="diag-alt">Nieko nesugedo, planuojate naujus darbus? <a href="irengimas.html">Pasirinkite, ką įrengti</a></p>
        </div>
        <div class="step" data-panel="2" hidden>
          <h3 tabindex="-1" data-testid="where"></h3>
          <ul class="places-row">
            ${Object.entries(places).map(([id, p]) => `<li><button type="button" data-place="${id}" aria-pressed="false">${p.label}</button></li>`).join('\n            ')}
          </ul>
          <button class="link back" type="button" data-back>Atgal</button>
        </div>
        <div class="step" data-panel="3" data-testid="answer" hidden>
          <div>
            <h3 tabindex="-1" data-testid="sentence"></h3>
            <p class="verdict"><strong data-verdict></strong> <span data-note></span></p>
            <div class="row"><a class="btn" data-testid="answer-main" data-main href="tel:${c.phoneHref}">Skambinti meistrui</a><a class="link" data-testid="answer-more" data-more href="gedimai.html#forma">Palikti užklausą</a></div>
          </div>
          <div>
            <ul class="todo" data-steps></ul>
            <p class="avoid" data-avoid></p>
            <div class="row back"><button class="link" type="button" data-back>Atgal</button><button class="link" type="button" data-restart>Pradėti iš naujo</button></div>
          </div>
        </div>
        <noscript><p>Patarimus visiems gedimams rasite puslapyje <a href="gedimai.html">Gedimai</a>.</p></noscript>
      </div>
    </section>

    <section class="fix">
      <div class="fix-photo">${pic('klozetas', 'Meistras tvirtina klozeto nuleidimo mygtuką vonioje', '(min-width: 900px) 42vw, 100vw')}</div>
      <div class="fix-text">
        <h2>Taisome, kas sugedo</h2>
        <p>Meistras randa priežastį ir pasako kainą. Darbą pradeda tik jums sutikus, o baigęs kartu su jumis patikrina sandarumą.</p>
        <ul>
          ${services.filter(s => s.kind === 'taisome').map(s => `<li><a href="${s.file}">${s.title}</a></li>`).join('\n          ')}
          <li><a href="kaina.html">Kainos</a></li>
        </ul>
      </div>
    </section>

    <section class="build">
      <div class="build-text">
        <h2>Santechnika naujai voniai ar virtuvei</h2>
        <p>Pažymėkite, ką reikės įrengti, ir pagal jūsų sąrašą paruošime pasiūlymą.</p>
        <a class="btn" href="irengimas.html">Sudaryti darbų sąrašą</a>
      </div>
      <div class="build-photo">${pic('vonia', 'Vonios kambarys su pakabinamu klozetu ir rausvu praustuvu', '(min-width: 900px) 58vw, 100vw')}</div>
    </section>

    <section class="cases" data-testid="works-home">
      <div class="cases-head"><h2>Darbų pavyzdžiai${demo}</h2><a class="link" href="darbai.html">Visi darbai</a></div>
      <div class="strip">
        ${works.slice(0, 3).map((w, i) => `<a class="case" href="darbai.html#${w.photo}"><span>${pic(w.photo, w.alt, i ? '(min-width: 600px) 34vw, 50vw' : '(min-width: 600px) 42vw, 100vw')}</span><strong>${w.title}</strong><small>${w.brief}</small></a>`).join('\n        ')}
      </div>
    </section>`;

/* ---------- Darbai ---------- */
const darbai = `
    <div class="plan-head">
      <h1>Darbų pavyzdžiai</h1>
      <p class="lead">${c.demo ? 'Svetainė demonstracinė: darbai pavyzdiniai, nuotraukos iliustracinės. Čia bus tikri įmonės objektai.' : 'Ką padarėme ir kaip atrodo dabar.'}</p>
    </div>
    <div class="works">
      ${works.map((w, i) => `<article class="work-item" id="${w.photo}" data-testid="work-item">
        <div class="wi-photo">${pic(w.photo, w.alt, '(min-width: 900px) 46vw, 88vw', { eager: i === 0 || (i === 1 && 'plain') })}</div>
        <div class="wi-text">
          <h2>${w.title}${demo}</h2>
          <ul>${w.scope.map(t => `<li>${t}</li>`).join('')}</ul>
          <a class="link" href="irengimas.html#${w.link}">Pasirinkti panašius darbus</a>
        </div>
      </article>`).join('\n      ')}
    </div>`;

/* ---------- Gedimai ---------- */
const gedimai = `
    <div class="fault-head">
      <div class="fh-text">
        <h1>Ką daryti, kol atvyks santechnikas</h1>
        <p class="lead">Jei bėga vanduo, pirmiausia jį užsukite, tada skambinkite.</p>
        ${callBtn('primary-cta')}
      </div>
      <section class="shutoff">
        <h2>Kur užsukti vandenį</h2>
        <dl>
          <div><dt>Prie prietaiso</dt><dd>Maži ventiliai po plautuve, po praustuvu ar prie klozeto bakelio. Sukite pagal laikrodžio rodyklę, ne jėga.</dd></div>
          <div><dt>Bute</dt><dd>Sklendės prie vandens skaitiklių: dažniausiai tualete, vonioje ar virtuvėje už durelių. Šaltam ir karštam vandeniui jos atskiros.</dd></div>
          <div><dt>Name</dt><dd>Sklendė ten, kur įeina vandens vamzdis: rūsyje, katilinėje ar techninėje patalpoje.</dd></div>
        </dl>
        <p>Svirtinė sklendė uždaryta, kai svirtis stovi skersai vamzdžio.</p>
      </section>
    </div>

    <div class="faults">
      <nav class="fault-nav" aria-label="Gedimai">
        ${faults.map(f => `<a href="#${f.id}">${f.title}</a>`).join('\n        ')}
      </nav>
      <div class="fault-list">
        ${faults.map(f => `<article id="${f.id}" data-level="${f.level}">
          <header><h2>${f.title}</h2><p class="level">${f.level === 'skubu' ? 'Skubu, skambinkite' : 'Dažniausiai gali palaukti'}</p></header>
          <details${f.id === 'bega' ? ' open' : ''}><summary>Pirmas žingsnis pagal vietą</summary><dl class="where">
            ${f.places.map(p => `<div><dt>${places[p].label}</dt><dd>${f.first[p]}</dd></div>`).join('\n            ')}
          </dl></details>
          <ul>${f.steps.map(s => `<li>${s}</li>`).join('')}</ul>
          <p class="avoid">${f.avoid}</p>
          <p class="work"><strong>Ką darome atvykę.</strong> ${f.work}</p>
          <a class="link" href="?gedimas=${f.id}#forma" data-pick="${f.id}">Pranešti apie šį gedimą</a>
        </article>`).join('\n        ')}
      </div>
    </div>

    <section class="form-wrap dark" id="forma">
      <div class="form-intro">
        <h2>Pranešti apie gedimą</h2>
        <p>Jei bėga vanduo ar kyla nuotekos, skambinkite: laišką galime pamatyti ne iškart.</p>
        ${callBtn()}
      </div>
      <div class="form-box">
      <form novalidate data-testid="fault-form" data-form="gedimas">
        <div class="two">${field('g-gedimas', 'Kas nutiko', `<select id="g-gedimas" name="gedimas" required aria-describedby="g-gedimas-e">${options([...faults.map(f => [f.id, f.title]), ['kita', 'Kita']], 'Pasirinkite')}</select>`)}${field('g-vieta', 'Kur', `<select id="g-vieta" name="vieta" required aria-describedby="g-vieta-e">${options(Object.entries(places).map(([id, p]) => [id, p.label]), 'Pasirinkite')}</select>`)}</div>
        <div class="two">${field('g-vardas', 'Vardas', text('g-vardas', 'vardas', 'autocomplete="name" required'))}${field('g-telefonas', 'Telefono numeris', text('g-telefonas', 'telefonas', 'type="tel" autocomplete="tel" required placeholder="+370 600 00000"'))}</div>${field('g-adresas', 'Adresas', text('g-adresas', 'adresas', 'autocomplete="street-address" required'))}${field('g-pastaba', 'Ką dar svarbu žinoti', `<textarea id="g-pastaba" name="pastaba" rows="3" aria-describedby="g-pastaba-e"></textarea>`, { opt: true })}${consent('g')}${submit}
      </form>${result}
      </div>
    </section>`;

/* ---------- Įrengimas ---------- */
const irengimas = `
    <div class="plan-head">
      <h1>Ką norite įrengti?</h1>
      <p class="lead">Pažymėkite darbus, ir pagal sąrašą paruošime pasiūlymą.</p>
    </div>

    <div class="plan">
      <div class="rooms">
        ${rooms.map((r, i) => `<section class="room" id="${r.id}">
          <div class="room-photo">${pic(r.photo, r.alt, '(min-width: 900px) 30vw, 70vw', { eager: i === 0 })}</div>
          <div class="room-body">
            <h2>${r.title}</h2>
            <p>${r.text}</p>
            <fieldset><legend class="sr">${r.title}: darbai</legend>
              ${r.works.map(w => `<label class="work-opt"><input type="checkbox" value="${w}" data-testid="work"><span>${w}</span></label>`).join('\n              ')}
            </fieldset>
          </div>
        </section>`).join('\n        ')}
      </div>
      <section class="list" aria-labelledby="sarasas" data-testid="work-list">
        <h2 id="sarasas">Jūsų darbų sąrašas</h2>
        <p data-empty>Dar nieko nepažymėjote. Jei nežinote, ko reikia, aprašykite savo žodžiais.</p>
        <ul data-list></ul>
        <a class="btn" href="#forma">Aprašyti objektą</a>
        <p class="sr" role="status" data-list-status></p>
      </section>
    </div>
    <a class="list-bar" href="#forma" data-bar data-testid="list-bar" hidden><span data-count></span><strong>Aprašyti objektą</strong></a>

    <section class="form-wrap" id="forma">
      <div class="form-intro">
        <h2>Papasakokite apie objektą</h2>
        <p>Kuo tiksliau aprašysite, tuo mažiau klausimų liks prieš pasiūlymą. Planą ir nuotraukas galėsite pridėti prie paruošto laiško.</p>
      </div>
      <div class="form-box">
      <form novalidate data-testid="plan-form" data-form="irengimas">
        <div class="field"><p class="label">Pažymėti darbai</p><p class="chosen" data-chosen data-testid="chosen">Nepažymėta. Aprašykite darbus žemiau.</p></div>
        <fieldset class="field"><legend>Objektas</legend>
          <div class="opts small">${['Butas', 'Namas', 'Komercinės patalpos'].map((t, i) => radio('objektas', t, t, i === 0)).join('')}</div>
        </fieldset>
        <div class="two">${field('i-etapas', 'Kokia būklė dabar', `<select id="i-etapas" name="etapas" required aria-describedby="i-etapas-e">${options(['Tik planuoju', 'Sienos atidengtos, vyksta remontas', 'Apdaila baigta', 'Nauja statyba'].map(t => [t, t]), 'Pasirinkite')}</select>`)}${field('i-pradzia', 'Kada pradėti', text('i-pradzia', 'pradzia', 'placeholder="Pvz., kovo pradžioje"'), { opt: true })}</div>${field('i-aprasymas', 'Aprašymas', `<textarea id="i-aprasymas" name="aprasymas" rows="5" aria-describedby="i-aprasymas-h i-aprasymas-e"></textarea>`, { hint: 'Patalpos dydis, kas keičia vietą, ar prietaisai jau nupirkti.' })}
        <div class="two">${field('i-vardas', 'Vardas', text('i-vardas', 'vardas', 'autocomplete="name" required'))}${field('i-telefonas', 'Telefono numeris', text('i-telefonas', 'telefonas', 'type="tel" autocomplete="tel" required placeholder="+370 600 00000"'))}</div>
        <div class="two">${field('i-pastas', 'El. paštas', text('i-pastas', 'pastas', 'type="email" autocomplete="email"'), { opt: true })}${field('i-vietove', 'Vietovė', text('i-vietove', 'vietove', 'autocomplete="address-level2" required'))}</div>${consent('i')}${submit}
      </form>${result}
      </div>
    </section>`;

/* ---------- Paslaugos ---------- */
const priceTable = (rows, caption) => `<table class="prices"><caption>${caption}${demo}</caption><thead class="sr"><tr><th scope="col">Darbas</th><th scope="col">Kaina</th></tr></thead><tbody>${rows.map(([w, p]) => `<tr><th scope="row">${w}</th><td>${p}</td></tr>`).join('')}</tbody></table>`;
const paslaugos = `
    <div class="plan-head">
      <h1>Santechnikos paslaugos</h1>
      <p class="lead">Nuo lašančio čiaupo iki viso buto vamzdyno. Jei nerandate savo darbo, paskambinkite ir paklauskite.</p>
    </div>
    ${[['taisome', 'Remontas', 'gedimai.html', 'Ką daryti įvykus gedimui'], ['irengiame', 'Įrengimas', 'irengimas.html', 'Sudaryti darbų sąrašą']].map(([k, t, href, go]) => `<section class="services ${k}">
      <div><h2>${t}</h2><a class="link" href="${href}">${go}</a></div>
      <ul>
        ${services.filter(s => s.kind === k).map(s => `<li><a href="${s.file}"><strong>${s.title}</strong><span>${s.lead}</span></a></li>`).join('\n        ')}
      </ul>
    </section>`).join('\n    ')}
    <section class="for-firms">
      <h2>Bendrijoms ir įmonėms${demo}</h2>
      <p>Keičiame stovus, tvarkome bendro naudojimo vamzdynus, prižiūrime biurų ir prekybos patalpų santechniką. Darbų laiką deriname taip, kad netrukdytume gyventojams ar klientams.</p>
      <a class="link" href="kontaktai.html">Aptarti darbus</a>
    </section>`;

const service = s => `
    <article class="service ${s.kind}">
      <div class="sv-head">
        <p><a class="link" href="paslaugos.html">Visos paslaugos</a></p>
        <h1>${s.title}</h1>
        <p class="lead">${s.lead}</p>
        <div class="row">${callBtn('primary-cta')}<a class="link" href="${s.go[0]}">${s.go[1]}</a></div>
      </div>
      <div class="sv-photo">${pic(s.photo, s.alt, '(min-width: 900px) 42vw, 100vw', { eager: true })}</div>
      <section class="sv-when"><h2>Kada kreiptis</h2><ul>${s.when.map(t => `<li>${t}</li>`).join('')}</ul></section>
      <section class="sv-does"><h2>Ką padarome</h2><ol>${s.does.map(t => `<li>${t}</li>`).join('')}</ol></section>
      <p class="sv-note">${s.note}</p>
      <div class="sv-price">${priceTable(s.prices, 'Orientacinės kainos be medžiagų')}<a class="link" href="kaina.html">Nuo ko priklauso kaina</a></div>
    </article>`;

/* ---------- Apie ---------- */
const faq = [
  c.warranty && ['Ar suteikiate garantiją?', `Taip, atliktiems darbams ${c.warranty}. Prietaisams galioja gamintojo garantija.`],
  ['Ar kaina gali pasikeisti darbų metu?', 'Tik jums sutikus. Jei atidarius sieną ar išmontavus prietaisą paaiškėja, kad reikia daugiau, sustojame ir suderiname naują kainą.'],
  ['Ar išrašote sąskaitą?', 'Taip, ir gyventojams, ir įmonėms. Joje darbai ir medžiagos surašyti atskirai.'],
  ['Ar medžiagas galiu nusipirkti iš anksto?', 'Galite. Prieš pirkdami atsiųskite modelį, kad patikrintume, ar tiks prie jūsų išvadų.'],
  ['Ar dirbate vakarais ir savaitgaliais?', `Dirbame ${c.hours} Jei reikia kito laiko, paskambinkite ir susitarsime, kada galime atvykti.`],
  ['Ar po darbų sutvarkote?', 'Taip. Išsinešame senas detales ir pakuotes, nuvalome darbo vietą. Dėl didelių prietaisų, pavyzdžiui, vonios, išvežimo susitariame iš anksto.'],
].filter(Boolean);
const apie = `
    <div class="about">
      <div class="ab-head">
        <h1>Kaip dirbame</h1>
        <p class="who-say">${c.master ? `Jūsų meistras – ${c.master}. ` : ''}Meistras, kuris įvertina darbą, jį ir atlieka, todėl nereikia visko aiškinti iš naujo.${demo}</p>
        <p>Prieš pradėdami pasakome kainą ir kiek truks. Jei darbą geriau atidėti ar užtenka pigesnio sprendimo, taip ir pasakome.${demo}</p>
        ${callBtn()}
      </div>
      <section class="ab-facts">
        <h2>Ką gaunate po darbo</h2>
        <dl>
          ${c.warranty ? `<div><dt>Garantija</dt><dd>${c.warranty} atliktiems darbams${demo}</dd></div>` : ''}
          <div><dt>Patikra</dt><dd>Kartu patikriname, ar viskas veikia ir sandaru${demo}</dd></div>
          <div><dt>Sąskaita</dt><dd>Darbai ir medžiagos surašyti atskirai${demo}</dd></div>
          <div><dt>Nuotraukos</dt><dd>Kur eina vamzdžiai, jei siena dar neuždaryta${demo}</dd></div>
        </dl>
      </section>
    </div>
    <section class="faq" id="klausimai" data-testid="faq">
      <h2>Dažni klausimai${demo}</h2>
      <div>${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n      ')}</div>
    </section>`;

/* ---------- Kaina ---------- */
const kaina = `
    <article class="price">
      <h1>Kiek kainuoja santechniko darbai</h1>
      <div class="price-photo">${pic('siena', 'Nauji vamzdžiai atidengtoje mūrinėje sienoje', '(min-width: 900px) 58vw, 100vw', { eager: true })}</div>
      <p class="lead">Lentelėje – mažiausios kainos. Tikslią pasakome įvertinę vietą ir darbą pradedame tik jums sutikus.</p>
      <div class="price-list">
        ${priceTable(services.flatMap(s => s.prices).filter(([, p]) => p.startsWith('nuo')), 'Orientacinės kainos be medžiagų')}
      </div>
      <div class="factors">
        <section><h2>Kaip prieinama prie vamzdžių</h2><p>Jungtis spintelėje po plautuve ir jungtis už plytelių yra du skirtingi darbai, nors detalė ta pati.</p></section>
        <section><h2>Kas jau yra vietoje</h2><p>Nauji prietaisai ne visada tinka prie senų išvadų. Kartais užtenka perėjimo, kartais tenka keisti atkarpą.</p></section>
        <section><h2>Kas perka medžiagas</h2><p>Galime atvežti mes: jų kainą pasiūlyme nurodome atskirai. Jei perkate patys, pasitarkite prieš pirkdami.</p></section>
        <section><h2>Kiek trunka darbas</h2><p>Vieno prietaiso montavimas dažnai telpa į vieną apsilankymą. Vonios santechnika ar vamzdynų keitimas gali trukti kelias dienas ar ilgiau. Terminą nurodome pasiūlyme.</p></section>
      </div>
      <section class="price-firm">
        <h2>Kas padeda greičiau gauti kainą</h2>
        <ul>
          <li>Bendra patalpos nuotrauka ir dar viena iš arti.</li>
          <li>Prietaiso modelis arba nuoroda, jei jau išsirinkote.</li>
          <li>Namo metai ir ar vamzdžiai kada nors keisti.</li>
        </ul>
        <p>Dirbame ir su įmonėmis bei bendrijomis.</p>
        <div class="row"><a class="btn" href="irengimas.html">Sudaryti darbų sąrašą</a><a class="link" href="gedimai.html#forma">Pranešti apie gedimą</a></div>
      </section>
    </article>`;

/* ---------- Kontaktai ---------- */
const kontaktai = `
    <div class="contact">
      <div class="contact-photo">${pic('sildytuvas', 'Replėmis veržiama vandens šildytuvo jungtis', '(min-width: 900px) 66vw, 100vw', { eager: 'plain' })}</div>
      <div class="contact-body">
        <h1>Kontaktai</h1>
        <p><a class="big-tel" href="tel:${c.phoneHref}">${c.phone}</a>${demo}</p>
        <div><p>Gedimo nuotrauką patogu atsiųsti žinute.</p><div class="row">${chat}</div></div>
        <dl>
          <div><dt>Darbo laikas</dt><dd>${c.hours}${demo}</dd></div>
          <div><dt>Teritorija</dt><dd>${c.area}${demo} Jei esate toliau, paskambinkite: pasakysime, ar galime atvykti.</dd></div>
          <div><dt>El. paštas</dt><dd><a href="mailto:${c.email}">${c.email}</a>${demo}</dd></div>
          <div><dt>Rekvizitai</dt><dd>${c.legal}${demo}</dd></div>
        </dl>
        <div class="ways">
          <a class="way urgent" href="gedimai.html#forma"><strong>Pranešti apie gedimą</strong><span>Kas nutiko, kur ir jūsų numeris.</span></a>
          <a class="way" href="irengimas.html"><strong>Sudaryti darbų sąrašą</strong><span>Voniai, virtuvei, šildymui ar vamzdynams.</span></a>
        </div>
      </div>
    </div>`;

/* ---------- Privatumas, 404 ---------- */
const privatumas = `
    <article class="legal">
      <h1>Privatumo politika</h1>
      <p class="lead">Pavyzdinis tekstas su pavyzdiniais įmonės duomenimis.${demo}</p>
      <h2>Duomenų valdytojas</h2>
      <p>${c.legal}. Kontaktai: <a href="mailto:${c.email}">${c.email}</a>, ${c.phone}.</p>
      <h2>Kokius duomenis gauname</h2>
      <p>Vardą, telefono numerį, adresą ar vietovę, el. pašto adresą (jei nurodote) ir tai, ką parašote apie gedimą ar darbus. Juos gauname tik tada, kai paskambinate arba išsiunčiate laišką.</p>
      <p>Svetainės formos pačios nieko nesiunčia: jos paruošia laišką jūsų el. pašto programoje. Pažymėtų darbų sąrašas laikomas tik jūsų naršyklėje ir dingsta uždarius kortelę.</p>
      <h2>Kam juos naudojame</h2>
      <p>Atsakyti į užklausą, paruošti pasiūlymą ir, jums sutikus, atlikti darbus. Teisinis pagrindas: jūsų sutikimas ir veiksmai prieš sudarant sutartį (BDAR 6 str. 1 d. a ir b punktai).</p>
      <h2>Kiek laiko saugome</h2>
      <p>Ne ilgiau kaip 12 mėnesių nuo paskutinio bendravimo${demo}, nebent įstatymai reikalauja ilgiau, pavyzdžiui, buhalterinius dokumentus.</p>
      <h2>Kam perduodame</h2>
      <p>Duomenų neparduodame. Juos gali matyti tik paslaugų teikėjai, be kurių negalime dirbti, pavyzdžiui, el. pašto paslaugos teikėjas, ir institucijos, kai to reikalauja įstatymai.</p>
      <p>Jei rašote per „WhatsApp“ ar „Viber“, jūsų žinutes ir numerį pagal savo taisykles tvarko ir šios programos.</p>
      <h2>Slapukai ir kitos svetainės</h2>
      <p>Analitikos ir reklamos slapukų nėra. Šriftai, nuotraukos ir programinis kodas laikomi šioje svetainėje. Svetainė talpinama „GitHub Pages“, todėl jos serveriai mato jūsų IP adresą.</p>
      <h2>Jūsų teisės</h2>
      <p>Galite susipažinti su savo duomenimis, juos ištaisyti, ištrinti, apriboti jų tvarkymą, atšaukti sutikimą ir pateikti skundą Valstybinei duomenų apsaugos inspekcijai (<a href="https://vdai.lrv.lt/">vdai.lrv.lt</a>).</p>
      <p>Atnaujinta 2026-12-07.</p>
    </article>`;

const notFound = `
    <div class="nf">
      <h1>Šio puslapio nėra</h1>
      <p class="lead">Nuoroda pasenusi arba adresas įvestas su klaida.</p>
      <div class="row"><a class="btn" href="index.html">Grįžti į pradžią</a><a class="link" href="gedimai.html">Ką daryti įvykus gedimui</a></div>
    </div>`;

const ld = `
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Plumber', name: c.name, url: c.siteUrl, areaServed: c.area, image: `${c.siteUrl}img/meistras-1200.webp` })}</script>`;

const brand = ' | Santechnikos meistrai';
export const pages = [
  { file: 'index.html', title: 'Santechnikas Vilniuje: gedimai ir įrengimas', description: 'Bėga vanduo, užsikimšo ar nešyla? Pasirinkite, kas nutiko, ir sužinokite, ką daryti dabar ir ar skambinti santechnikui.', body: home, ld, home: true },
  { file: 'paslaugos.html', title: 'Santechnikos paslaugos Vilniuje' + brand, description: 'Nuotėkių šalinimas, kanalizacijos atkimšimas, prietaisų montavimas, šildymo, vandens šildytuvų ir vamzdynų darbai Vilniuje.', body: paslaugos },
  ...services.map(s => ({ file: s.file, title: `${s.title} Vilniuje` + brand, description: s.description, body: service(s), ogImage: `${s.photo}-1200.webp` })),
  { file: 'apie.html', title: 'Apie mus ir dažni klausimai' + brand, description: 'Kaip dirbame, ką gaunate po darbo ir atsakymai į dažnus klausimus apie santechniko iškvietimą, kainą ir medžiagas.', body: apie },
  { file: 'gedimai.html', title: 'Santechnikos gedimai: ką daryti' + brand, description: 'Kur užsukti vandenį ir ką daryti, kai bėga vanduo, užsikimšo kanalizacija, nešyla radiatorius ar nusilpo vandens srovė.', body: gedimai },
  { file: 'irengimas.html', title: 'Santechnikos įrengimas' + brand, description: 'Vonios, virtuvės, šildymo ir vamzdynų darbai. Pažymėkite, ką norite įrengti, ir gaukite pasiūlymą pagal darbų sąrašą.', body: irengimas, ogImage: 'vonia-1200.webp' },
  { file: 'darbai.html', title: 'Santechnikos darbų pavyzdžiai' + brand, description: 'Vonios, virtuvės, šildymo ir vamzdynų darbų pavyzdžiai su nuotraukomis ir trumpu padarytų darbų aprašymu.', body: darbai, ogImage: 'dusas-1200.webp' },
  { file: 'kaina.html', title: 'Santechniko darbų kaina' + brand, description: 'Orientacinės santechnikos darbų kainos, nuo ko jos priklauso, kas perka medžiagas ir kokios nuotraukos padeda greičiau gauti pasiūlymą.', body: kaina, ogImage: 'siena-1200.webp' },
  { file: 'kontaktai.html', title: 'Kontaktai' + brand, description: 'Santechnikos meistrų telefonas, el. paštas, darbo laikas ir aptarnaujama teritorija. Praneškite apie gedimą ar planuojamus darbus.', body: kontaktai, ogImage: 'sildytuvas-1200.webp' },
  { file: 'privatumo-politika.html', title: 'Privatumo politika' + brand, description: 'Kokius duomenis gauname, kai kreipiatės dėl santechnikos gedimo ar darbų, kam juos naudojame ir kiek laiko saugome.', body: privatumas },
  { file: '404.html', title: 'Puslapis nerastas' + brand, description: 'Šio puslapio nėra. Grįžkite į Santechnikos meistrų svetainės pradžią arba atsidarykite gedimų patarimus.', body: notFound, noindex: true },
];
