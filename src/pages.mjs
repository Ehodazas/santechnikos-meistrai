import { company as c } from './company.mjs';
import { pic, callBtn, demo } from './layout.mjs';
import { faults, places, levels } from '../v2/js/faults.js';
import { works } from './works.mjs';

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

/* ---------- Pradžia ---------- */
const f0 = faults[0], p0 = 'virtuveje';
const home = `
    <div class="hero" data-level="${f0.level}" data-selector data-tel="${c.phoneHref}" data-phone="${c.phone}">
      <div class="hero-ask">
        <h1>Kas nutiko namuose?</h1>
        <p class="lead">Santechnikas butams, namams ir patalpoms. <span class="nb">${c.area}${demo}</span> <span class="nb">${c.hours}${demo}</span></p>
        <form data-testid="selector">
          <fieldset>
            <legend class="sr">Kas nutiko</legend>
            <div class="opts what">
              ${faults.map(f => radio('gedimas', f.id, f.option, f === f0, f.level === 'planas' ? ' later' : '')).join('\n              ')}
            </div>
          </fieldset>
          <fieldset>
            <legend class="sr">Kurioje vietoje</legend>
            <div class="opts small where-opts">
              ${Object.entries(places).map(([id, p]) => radio('vieta', id, p.short || p.label, id === p0)).join('\n              ')}
            </div>
          </fieldset>
        </form>
      </div>
      <div class="hero-photo" data-photo data-animate>${pic(places[p0].photo, places[p0].alt, '(min-width: 900px) 42vw, 100vw', { eager: true })}</div>
      <section class="sheet" data-testid="answer" data-animate aria-labelledby="sakinys">
        <h2 class="sentence" id="sakinys" data-testid="sentence"><span class="roll" data-word="place"><span>${places[p0].label}</span></span> <span class="roll" data-word="fault"><span>${f0.phrase}</span></span></h2>
        <div class="sheet-do">
          <div data-swap>
            <p class="step" data-step>${f0.first[p0]}</p>
            <p class="avoid" data-avoid>${f0.avoid}</p>
          </div>
          <div class="row">
            <a class="btn" data-testid="answer-main" data-main href="tel:${c.phoneHref}">Skambinti ${c.phone}</a>
            <a class="link" data-testid="answer-more" data-more href="gedimai.html?gedimas=${f0.id}&amp;vieta=${p0}#forma">Palikti užklausą</a>
          </div>
        </div>
        <p class="sr" role="status" data-status></p>
      </section>
      <noscript><p class="noscript">Patarimus visiems gedimams rasite puslapyje <a href="gedimai.html">Gedimai</a>.</p></noscript>
    </div>

    <section class="works-home" data-testid="works-home">
      <div class="wh-text">
        <h2>Darbų pavyzdžiai${demo}</h2>
        <p>Kas buvo, ką padarėme ir kaip atrodo dabar.</p>
        <a class="link" href="darbai.html">Visi darbų pavyzdžiai</a>
      </div>
      ${works.slice(0, 3).map((w, i) => `<a class="wh wh-${i + 1}" href="darbai.html#${w.photo}"><span class="elbow">${pic(w.photo, w.alt, i ? '(min-width: 900px) 30vw, 60vw' : '(min-width: 900px) 48vw, 88vw')}</span><span class="cap">${w.title}</span><span class="wh-did">${w.did}</span></a>`).join('\n      ')}
    </section>

    <div class="home-end">
      <section>
        <h2>Ne gedimas, o nauja vonia?</h2>
        <p>Susižymėkite, ką norite įrengti, ir gausite pasiūlymą pagal tikslų darbų sąrašą.</p>
        <a class="btn" href="irengimas.html">Susidėti darbų sąrašą</a>
      </section>
      <section>
        <h2>Kainą sutariame prieš pradėdami</h2>
        <p>Pamatę nuotraukas ar vietą, įvardijame darbus, medžiagas ir kainą. Jei paaiškėja, kad reikia daugiau, pirma pasitariame.</p>
        <a class="link" href="kaina.html">Nuo ko priklauso kaina</a>
      </section>
    </div>`;

/* ---------- Darbai ---------- */
const darbai = `
    <div class="plan-head">
      <h1>Darbų pavyzdžiai</h1>
      <p class="lead">${c.demo ? 'Svetainė demonstracinė: darbai išgalvoti, nuotraukos iliustracinės. Čia bus tikri įmonės objektai.' : 'Kas buvo, ką padarėme ir kaip atrodo dabar.'}</p>
    </div>
    <div class="works">
      ${works.map((w, i) => `<article class="work-item" id="${w.photo}" data-testid="work-item">
        <div class="elbow">${pic(w.photo, w.alt, '(min-width: 900px) 46vw, 88vw', { eager: i === 0 })}</div>
        <div class="wi-text">
          <h2>${w.title}${demo}</h2>
          <p>${w.place}</p>
          <dl><div><dt>Kas buvo</dt><dd>${w.was}</dd></div><div><dt>Ką padarėme</dt><dd>${w.did}</dd></div></dl>
          <a class="link" href="irengimas.html#${w.link}">Reikia panašaus darbo</a>
        </div>
      </article>`).join('\n      ')}
    </div>`;

/* ---------- Gedimai ---------- */
const real = faults.filter(f => f.level !== 'planas');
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
          <div><dt>Prie prietaiso</dt><dd>Maži ventiliai po plautuve, po praustuvu ar prie klozeto bakelio. Sukite pagal laikrodžio rodyklę.</dd></div>
          <div><dt>Bute</dt><dd>Sklendės prie vandens skaitiklių: dažniausiai tualete, vonioje ar virtuvėje už durelių. Šaltam ir karštam vandeniui jos atskiros.</dd></div>
          <div><dt>Name</dt><dd>Sklendė ten, kur įeina vandens vamzdis: rūsyje, katilinėje ar techninėje patalpoje.</dd></div>
        </dl>
        <p>Svirtinė sklendė uždaryta, kai svirtis stovi skersai vamzdžio.</p>
      </section>
    </div>

    <div class="faults">
      <nav class="fault-nav" aria-label="Gedimai">
        ${real.map(f => `<a href="#${f.id}">${f.title}</a>`).join('\n        ')}
      </nav>
      <div class="fault-list">
        ${real.map(f => `<article id="${f.id}" data-level="${f.level}">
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
        <p>Jei bėga vanduo ar kyla nuotekos, geriau skambinkite: laišką galime pamatyti ne iškart.</p>
        ${callBtn()}
      </div>
      <div class="form-box">
      <form novalidate data-testid="fault-form" data-form="gedimas">
        <div class="two">${field('g-gedimas', 'Kas nutiko', `<select id="g-gedimas" name="gedimas" required aria-describedby="g-gedimas-e">${options([...real.map(f => [f.id, f.title]), ['kita', 'Kita']], 'Pasirinkite')}</select>`)}${field('g-vieta', 'Kur', `<select id="g-vieta" name="vieta" required aria-describedby="g-vieta-e">${options(Object.entries(places).map(([id, p]) => [id, p.label]), 'Pasirinkite')}</select>`)}</div>
        <div class="two">${field('g-vardas', 'Vardas', text('g-vardas', 'vardas', 'autocomplete="name" required'))}${field('g-telefonas', 'Telefono numeris', text('g-telefonas', 'telefonas', 'type="tel" autocomplete="tel" required placeholder="+370 600 00000"'))}</div>${field('g-adresas', 'Adresas', text('g-adresas', 'adresas', 'autocomplete="street-address" required'))}${field('g-pastaba', 'Ką dar svarbu žinoti', `<textarea id="g-pastaba" name="pastaba" rows="3" aria-describedby="g-pastaba-e"></textarea>`, { opt: true })}${consent('g')}${submit}
      </form>${result}
      </div>
    </section>`;

/* ---------- Įrengimas ---------- */
const rooms = [
  { id: 'vonia', title: 'Vonia ir tualetas', photo: 'vonia', alt: 'Vonios kambarys su pakabinamu klozetu ir rausvu praustuvu', text: 'Vamzdžių vietas reikia žinoti prieš klijuojant plyteles, todėl kreipkitės dar iki apdailos.', works: ['Praustuvas ir maišytuvas', 'Pastatomas klozetas', 'Pakabinamas klozetas su rėmu', 'Dušo kabina ar padėklas', 'Vonia', 'Gyvatukas', 'Skalbimo mašinos prijungimas'] },
  { id: 'virtuve', title: 'Virtuvė', photo: 'plautuve', alt: 'Balta plautuvė ir chromuotas maišytuvas ant medinio stalviršio', text: 'Pasakykite, kur stovės plautuvė ir indaplovė. Jei jos keičia vietą, gali tekti pailginti vandens ir nuotekų vamzdžius.', works: ['Plautuvė ir maišytuvas', 'Indaplovės prijungimas', 'Vandens filtras'] },
  { id: 'sildymas', title: 'Šildymas ir karštas vanduo', photo: 'radiatorius', alt: 'Baltas sekcijinis radiatorius prie žalios sienos', text: 'Daugiabučio šildymo sistemos pakeitimus reikia derinti su namo administratoriumi ar bendrija.', works: ['Radiatorių keitimas', 'Grindinis šildymas', 'Katilo prijungimas', 'Vandens šildytuvas', 'Sistemos praplovimas ir balansavimas'] },
  { id: 'vamzdynas', title: 'Vamzdynai', photo: 'vamzdziai', alt: 'Variniai vamzdžiai atidengtoje medinėje sienoje', text: 'Senus metalinius vamzdžius patogiausia keisti per remontą, kol sienos atidengtos.', works: ['Senų vamzdžių keitimas', 'Vandens įvadas ir skaitiklio mazgas', 'Kanalizacijos vamzdynas', 'Filtrai ir slėgio reduktorius'] },
];
const irengimas = `
    <div class="plan-head">
      <h1>Ką norite įrengti?</h1>
      <p class="lead">Pažymėkite darbus. Iš jų susidės sąrašas, pagal kurį paruošime pasiūlymą.</p>
    </div>

    <div class="plan">
      <div class="rooms">
        ${rooms.map((r, i) => `<section class="room" id="${r.id}">
          <div class="room-photo elbow">${pic(r.photo, r.alt, '(min-width: 900px) 30vw, 70vw', { eager: i === 0 })}</div>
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
        <p data-empty>Dar nieko nepažymėjote. Jei nežinote, ko reikia, tiesiog aprašykite mintį.</p>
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

/* ---------- Kaina ---------- */
const kaina = `
    <article class="price">
      <h1>Nuo ko priklauso kaina</h1>
      <div class="price-photo">${pic('ciaupas', 'Ranka atsuka varinį čiaupą', '(min-width: 900px) 58vw, 100vw', { eager: true })}</div>
      <p class="lead">Kainą įvardijame, kai žinome, ką reikia padaryti. Darbus pradedame tik jums pritarus.</p>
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
        <p>Dirbame ir su įmonėmis. Dėl sąskaitų ir darbų laiko susitariame atskirai.</p>
        <div class="row"><a class="btn" href="irengimas.html">Susidėti darbų sąrašą</a><a class="link" href="gedimai.html#forma">Pranešti apie gedimą</a></div>
      </section>
    </article>`;

/* ---------- Kontaktai ---------- */
const kontaktai = `
    <div class="contact">
      <div class="contact-photo">${pic('tualetas', 'Tualetas su mažu praustuvu ir variniu sifonu', '(min-width: 900px) 34vw, 100vw', { eager: 'plain' })}</div>
      <div class="contact-body">
        <h1>Kontaktai</h1>
        <p><a class="big-tel" href="tel:${c.phoneHref}">${c.phone}</a>${demo}</p>
        <dl>
          <div><dt>Darbo laikas</dt><dd>${c.hours}${demo}</dd></div>
          <div><dt>Teritorija</dt><dd>${c.area}${demo} Jei esate toliau, paskambinkite: pasakysime, ar galime atvykti.</dd></div>
          <div><dt>El. paštas</dt><dd><a href="mailto:${c.email}">${c.email}</a>${demo}</dd></div>
          <div><dt>Rekvizitai</dt><dd>${c.legal}${demo}</dd></div>
        </dl>
        <div class="ways">
          <a class="way urgent" href="gedimai.html#forma"><strong>Pranešti apie gedimą</strong><span>Trumpa forma: kas, kur ir jūsų numeris.</span></a>
          <a class="way" href="irengimas.html"><strong>Susidėti darbų sąrašą</strong><span>Voniai, virtuvei, šildymui ar vamzdynams.</span></a>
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
      <h2>Slapukai ir kitos svetainės</h2>
      <p>Analitikos ir reklamos slapukų nėra. Šriftai, nuotraukos ir programinis kodas laikomi šioje svetainėje. Svetainė talpinama „GitHub Pages“, todėl jos serveriai mato jūsų IP adresą.</p>
      <h2>Jūsų teisės</h2>
      <p>Galite susipažinti su savo duomenimis, juos ištaisyti, ištrinti, apriboti jų tvarkymą, atšaukti sutikimą ir pateikti skundą Valstybinei duomenų apsaugos inspekcijai (<a href="https://vdai.lrv.lt/">vdai.lrv.lt</a>).</p>
      <p>Atnaujinta 2026-12-06.</p>
    </article>`;

const notFound = `
    <div class="nf">
      <h1>Šio puslapio nėra</h1>
      <p class="lead">Nuoroda pasenusi arba adresas įvestas su klaida.</p>
      <div class="row"><a class="btn" href="index.html">Grįžti į pradžią</a><a class="link" href="gedimai.html">Ką daryti įvykus gedimui</a></div>
    </div>`;

const ld = `
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Plumber', name: c.name, url: c.siteUrl, areaServed: c.area, image: `${c.siteUrl}img/virtuve-1200.webp` })}</script>`;

const brand = ' | Santechnikos meistrai';
export const pages = [
  { file: 'index.html', title: 'Santechnikas Vilniuje: gedimai ir įrengimas', description: 'Bėga vanduo, užsikimšo ar nešyla? Pasirinkite, kas nutiko, ir sužinokite, ką daryti dabar ir ar skambinti santechnikui.', body: home, ld },
  { file: 'gedimai.html', title: 'Santechnikos gedimai: ką daryti' + brand, description: 'Kur užsukti vandenį ir ką daryti, kai bėga vanduo, užsikimšo kanalizacija, nešyla radiatorius ar nusilpo vandens srovė.', body: gedimai },
  { file: 'irengimas.html', title: 'Santechnikos įrengimas' + brand, description: 'Vonios, virtuvės, šildymo ir vamzdynų darbai. Pažymėkite, ką norite įrengti, ir gaukite pasiūlymą pagal darbų sąrašą.', body: irengimas, ogImage: 'vonia-1200.webp' },
  { file: 'darbai.html', title: 'Santechnikos darbų pavyzdžiai' + brand, description: 'Vonios, virtuvės, šildymo ir vamzdynų darbų pavyzdžiai: kas buvo prieš darbus ir kas padaryta.', body: darbai, ogImage: 'dusas-1200.webp' },
  { file: 'kaina.html', title: 'Santechniko darbų kaina' + brand, description: 'Nuo ko priklauso santechnikos darbų kaina, kas perka medžiagas ir kokios nuotraukos padeda greičiau gauti pasiūlymą.', body: kaina, ogImage: 'ciaupas-1200.webp' },
  { file: 'kontaktai.html', title: 'Kontaktai' + brand, description: 'Santechnikos meistrų telefonas, el. paštas, darbo laikas ir aptarnaujama teritorija. Praneškite apie gedimą ar planuojamus darbus.', body: kontaktai, ogImage: 'tualetas-1200.webp' },
  { file: 'privatumo-politika.html', title: 'Privatumo politika' + brand, description: 'Kokius duomenis gauname, kai kreipiatės dėl santechnikos gedimo ar darbų, kam juos naudojame ir kiek laiko saugome.', body: privatumas },
  { file: '404.html', title: 'Puslapis nerastas' + brand, description: 'Šio puslapio nėra. Grįžkite į Santechnikos meistrų svetainės pradžią arba atsidarykite gedimų patarimus.', body: notFound, noindex: true },
];
