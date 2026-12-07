# DESIGN.md – Santechnikos meistrai v2

> Vienintelis v2 tiesos šaltinis. v1 (šaknis: index.html, css/, js/) nekeičiama, žyma `v1.0`. v2 gyvena `v2/`, adresas `/santechnikos-meistrai/v2/`.

## Business
- Santechnikas Vilniuje ir rajone [DEMO]: gedimai ir planuojami įrengimo darbai butuose, namuose, patalpose.
- Tikslas: skambučiai (gedimai) ir aprašytos užklausos (įrengimas). Pagrindinis CTA: „Skambinti“.
- Lankytojas: telefone, stresas („bėga vanduo, ką daryti?“) arba ramiai planuoja vonią ir nežino, ką parašyti.
- Turi skirtis nuo: ehodazas.github.io/elektros-meistrai/ ir /v2/ (žr. „Auditas“).
- Turinys: demo (telefonas, paštas, teritorija, laikas, rekvizitai; nuotraukos iliustracinės). qa mode: demo.

## Auditas: kuo v1 sutapo su Elektros meistrais
| Sritis | Elektros meistrai v2 | Santechnika v1 | v2 sprendimas |
|---|---|---|---|
| Hero | pilkas, siaura antraštė per visą plotį ir skydas, be nuotraukos | tamsus, tekstas kairėje, nuotrauka dešinėje | nuotrauka kairėje iki krašto (7/12), antraštė, sakinys ir vienas mygtukas |
| Skeletas | paslaugos → gedimai → darbai → 4 žingsniai → DUK → CTA | tas pats | 3 blokai pradžioje, visa kita puslapiuose pagal situaciją |
| Žymėjimas | „01 / Paslaugos“, mono etiketės | „1 Turiu gedimą“, numeruotos eilutės | jokių sekcijų numerių ir etikečių virš antraščių |
| Gedimo įrankis | 3 žingsnių vedlys radijo kortelėje | skirtukai + forma šalia | klausimai be kortelių: „Kur bėga vanduo?“ → „Virtuvėje bėga vanduo“; kyla vandens lygis |
| Tipografija | Manrope + Inter | Archivo + Figtree | Times New Roman |
| Judesys | jungiklis → laidas → nuotrauka užsidega | GSAP reveal visur | vandens lygis diagnostikoje, alkūnė nuotraukoms |

## Business functionality
| Feature | Behaviour | Data | Test tag |
|---|---|---|---|
| Hero | viena nuoroda „Skambinti meistrui“; telefone viršaus „Skambinti“ pasirodo tik nuslinkus | `src/company.mjs` | @hero |
| Diagnostika | problema → vieta → ką daryti ir susisiekti; matomas vienas žingsnis, „Atgal“, „Pradėti iš naujo“; būsena URL | `v2/js/faults.js` | @selector |
| Gedimo forma | trumpa, užpildoma iš rinkiklio | mailto juodraštis + kopijavimas | @fault-form |
| Darbų sąrašas | pažymėti darbai kaupiasi ir patenka į įrengimo formą | sessionStorage | @work-list |
| Įrengimo forma | išsamesnė, reikia bent vieno darbo arba aprašymo | mailto juodraštis + kopijavimas | @plan-form |
| Darbų pavyzdžiai | 3 pradžioje, visi `darbai.html`; kiekvienas veda į tinkamą įrengimo skiltį | `src/works.mjs` [DEMO] | @works |
| Paslaugos | 6 puslapiai: kada kreiptis, ką padarome, kainos, tinkama užklausa | `src/services.mjs` [DEMO] | @services |
| Dažni klausimai | `apie.html`, `<details>` | `src/pages.mjs` [DEMO] | @faq |
| Žinutės | „WhatsApp“ ir „Viber“ nuorodos kontaktuose ir poraštėje | `src/company.mjs` [DEMO] | @chat |
| Navigacija | meniu, mobilus meniu, inkarai | – | @navigation |

Formos niekada nerodo „išsiųsta“: tik „laiškas paruoštas, dar neišsiųstas“.

## Concept
- **Pokalbis su meistru.** Hero pasako, ką darome. Diagnostika klausia taip, kaip klaustų meistras telefonu: „Kas nutiko?“, „Kur bėga vanduo?“, ir pakartoja: „Virtuvėje bėga vanduo“.
- Signatūra: diagnostika su kylančiu vandens lygiu. Klausimas, į kurį atsako: „Ar skambinti dabar, ir ką daryti, kol lauksiu?“
- Formos kalba: **alkūnė** – vienas didelis ketvirčio apskritimo kampas (vamzdžio posūkis). Kiekviena nuotrauka ir lapas turi tik vieną tokį kampą, kiti statūs.
- Gedimai ir įrengimas atskirti spalva ir veiksmu: gedimai – kreminė ir žalsva, klausimai ir skambutis; įrengimas – grafitas, interjeras ir darbų sąrašas.
- Pasirinkimai yra tekstas, ne kortelės ar rėmeliai. Viename bloke – vienas pagrindinis mygtukas.

## Tokens
| Token | Value | Note |
|---|---|---|
| --krem / --porc | #FAF2E0 / #FFFCF4 | fonas / lapai, mygtukas ant tamsaus |
| --graf | #262B29 | tekstas, įrengimo blokas, poraštė |
| --jura / --jura-2 | #21493E / #17362E | žalia: mygtukai, pasirinkimai, skubūs lapai |
| --glaz | #D6E0D3 | vandens lygis, „gali palaukti“ |
| --ink-2 | #56605B | antrinis tekstas |
| Display / body | Times New Roman; „Android“ – Tinos (tie patys matmenys) | užsakovo pasirinkimas |
| Alkūnė | clamp(72px, 13vw, 200px) | vienas kampas |

## Art direction
- Nuotraukos: tikros patalpos dienos šviesoje, be darbuotojų klišės: varinis čiaupas, rausvas praustuvas, siauras tualetas, radiatorius prie žalios sienos, variniai vamzdžiai atidengtoje sienoje. 4:5 vertikalios, fokusas – mazgas, apie kurį kalbama.
- Kompozicija: 12 kolonų, kiekviena sekcija kitokia: hero 7/5, diagnostika 4/8, įrengimas 6/6 iki krašto, darbai 8/4 ir po jais du pasislinkę. Tekstas niekur necentruojamas.
- Hero telpa pirmame ekrane nuo 360×640 iki 1920×950. Ten tik antraštė, aprašymas, vienas mygtukas ir nuotrauka (be lazy, `fetchpriority="high"`).
- „Prieš ir po“ nenaudojame, kol nėra dviejų to paties objekto nuotraukų.

## Motion plan (principas: ramu; juda tai, ką pakeitė lankytojas)
| Animation | Purpose | Trigger | Tool | Reduced motion |
|---|---|---|---|---|
| Vandens lygis pakyla su kiekvienu žingsniu; lygis neina per tekstą | parodo eigą, vienintelis vandens motyvas | diagnostikos žingsnis | CSS transition (transform) | keičiasi iškart |
| Naujas žingsnis pakyla, „Atgal“ – nusileidžia | kryptis | pasirinkimas | WAAPI 320 ms | keičiasi iškart |
| Nuotraukų kampas užsiapvalina įslenkant | formos kalba | scroll | CSS view() | galutinė forma |
| Sekcijų tekstas pakyla 28 px, be skaidrumo | natūralus atsiradimas | scroll | CSS view() | statiška |
| Darbo nuotrauka priartėja 2,5 % | grįžtamasis ryšys | užvedimas | CSS | nėra |
| Puslapių perėjimas | tęstinumas | navigacija | @view-transition | nėra |
| Darbas įsideda į sąrašą | grįžtamasis ryšys | pažymėjimas | WAAPI FLIP | iškart |

Hero neturi įkėlimo animacijos.

## Pages
- `index.html` – hero; diagnostika; įrengimas; 3 darbų pavyzdžiai; kaip sutariame dėl kainos. `darbai.html` – 6 pavyzdžiai. `paslaugos.html` + 6 paslaugų puslapiai. `apie.html` – meistras, garantija, klausimai.
- `gedimai.html` – užsukti vandenį, 5 gedimai, trumpa forma. `irengimas.html` – 4 sritys su darbais, sąrašas, forma.
- `kaina.html` – nuo ko priklauso, medžiagos, terminai, įmonėms. `kontaktai.html`, `privatumo-politika.html`, `404.html`.
- Šaltinis: `src/pages.mjs` + `src/layout.mjs` → `npm run build` → `v2/`. Įmonės duomenys: `src/company.mjs`.

## Decisions log
- 2026-12-06 – v2 aplanke `v2/`, ne vietoje v1 – užsakovas prašė išsaugoti dabartinę.
- 2026-12-06 – koncepcija fiksuota iš detalios užduoties, be antro eskizo.
- 2026-12-06 – be DUK, atsiliepimų, 4 žingsnių: kartojasi registre.
- 2026-12-07 – užsakovo prašymu: hero viename ekrane, darbų pavyzdžių skiltis [DEMO], šriftas Times New Roman.
- 2026-12-07 – pagal konkurentų palyginimą pridėta: paslaugų puslapiai, kainos „nuo“, garantija, meistras, klausimai, žinutės. Visi faktai [DEMO]. Liko: tiesioginis formų siuntimas (reikia paslaugos paskyros), tikros nuotraukos, atsiliepimai (tik tikri).
- 2026-12-07 – užsakovo užduotis: diagnostika iškelta iš hero, trys žingsniai, paletė kreminė + žalia + grafitas. Iš pradžios pašalinta pavyzdinė garantija ir patirtis: pasitikėjimą kuria darbo tvarka, ne skaičiai. Garantija [DEMO] liko `apie.html`.
- 2026-12-07 – Lighthouse patikra vertina 5 matavimų medianą (`lighthouseRuns`), slenksčiai nepakeisti: vienas matavimas apkrautame kompiuteryje svyravo 80–100.
