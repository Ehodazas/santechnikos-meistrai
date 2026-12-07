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
| Hero | pilkas, siaura antraštė per visą plotį ir skydas, be nuotraukos | tamsus, tekstas kairėje, nuotrauka dešinėje | meistras tikroje vonioje (7/12, iki krašto), „Santechnikas / Vilniuje ir rajone“, sakinys ir vienas mygtukas |
| Skeletas | paslaugos → gedimai → darbai → 4 žingsniai → DUK → CTA | tas pats | 3 blokai pradžioje, visa kita puslapiuose pagal situaciją |
| Žymėjimas | „01 / Paslaugos“, mono etiketės | „1 Turiu gedimą“, numeruotos eilutės | jokių sekcijų numerių ir etikečių virš antraščių |
| Gedimo įrankis | 3 žingsnių vedlys radijo kortelėje | skirtukai + forma šalia | 5 ženklai vienoje eilutėje; pasirinkimas lieka matomas, po juo išsiskleidžia klausimas „Kur bėga vanduo?“ ir atsakymas |
| Tipografija | Manrope + Inter | Archivo + Figtree | Times New Roman |
| Judesys | jungiklis → laidas → nuotrauka užsidega | GSAP reveal visur | pasirinkus gedimą pakyla ir nurimsta vanduo |

## Business functionality
| Feature | Behaviour | Data | Test tag |
|---|---|---|---|
| Hero | viena nuoroda „Skambinti meistrui“; telefone viršaus „Skambinti“ pasirodo tik nuslinkus | `src/company.mjs` | @hero |
| Diagnostika | 5 gedimai → vieta → ką daryti ir susisiekti; žingsniai išsiskleidžia vienas po kito, vietą galima pakeisti negrįžtant, „Atgal“, „Pradėti iš naujo“; būsena URL. Įrengimas nėra gedimas: jam atskira nuoroda | `v2/js/faults.js` | @selector |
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
- Signatūra: diagnostika, kurios fone pakyla vanduo. Klausimas, į kurį atsako: „Ar skambinti dabar, ir ką daryti, kol lauksiu?“
- Formos kalba: **alkūnė** (vamzdžio posūkis) – logotipas, mygtuko kampas, gedimų ženklai (5 px storio vamzdis; šviesesnis tonas rodo, kas negerai, pasirinkus jis varinis) ir **ne daugiau kaip vienas** didelis apvalus kampas puslapyje.
- Remontas ir įrengimas atskirti visur: remontas – kreminis fonas ir žalsvos pastabos, įrengimas – smėlio fonas (pradžia, paslaugų sąrašas, paslaugų puslapiai, darbų sąrašas).
- Pasirinkimai yra tekstas, ne kortelės ar rėmeliai. Viename bloke – vienas pagrindinis mygtukas.

## Tokens
| Token | Value | Note |
|---|---|---|
| --krem / --porc | #FBF7EE / #FFFEFA | fonas / formos |
| --smel | #EADFCD | įrengimas, pastabos, darbų sąrašas (ąžuolo tonas iš hero nuotraukos) |
| --glaz | #DDE5D6 | tik gedimai: vanduo diagnostikoje, gedimo forma |
| --jura / --jura-2 | #2F4B3C / #233A2E | mygtukai, ikonos, poraštė |
| --graf / --ink-2 | #2A2B28 / #5B5E57 | tekstas / antrinis tekstas; didelių grafito plotų nėra |
| Šriftas | Times New Roman; „Android“ – Tinos | 400 viskam, 700 tik etiketėms ir įspėjimams; nuorodos ir mygtukai 400 |
| Dydžiai | tekstas ir įžangos nuo 20 px, hero h1 40–76 px, h2 iki 48 px | hero antraštė lūžta tik po „Santechnikas“ |
| Alkūnė | clamp(72px, 13vw, 200px) | viena puslapyje |

## Art direction
- Nuotraukos: tikras darbas ir gyvenami namai, ne prekių katalogas. Meistras iš nugaros ar rankos prie mazgo, be pozavimo ir šypsenų į kamerą. Hero: vonios kambarys, atidaryta vamzdžių niša, įrankių dėžė. Ryškią spalvinę šviesą prislopiname („sifonas“: sodrumas 0,45).
- Kompozicija: 12 kolonų: hero 7/5, diagnostika – viena eilutė, remontas 4 ir 5 kolonos su tarpu, įrengimas 5/7 iki krašto, darbai – trys skirtingo pločio nuotraukos vienoje eilėje. Tekstas niekur necentruojamas.
- Hero telpa pirmame ekrane nuo 360×640 iki 1920×950. Ten tik antraštė, aprašymas, vienas mygtukas ir nuotrauka (be lazy, `fetchpriority="high"`).
- „Prieš ir po“ nenaudojame, kol nėra dviejų to paties objekto nuotraukų.

## Motion plan (principas: ramu; juda tai, ką pakeitė lankytojas)
| Animation | Purpose | Trigger | Tool | Reduced motion |
|---|---|---|---|---|
| Vanduo pakyla pasviręs, pervirsta ir nurimsta; grįžus į pradžią nuslūgsta | parodo, kad pasirinkimas priimtas; vienintelis vandens motyvas | gedimo pasirinkimas | CSS transform + `linear()` | fonas keičiasi iškart |
| Sekcijų tekstas pakyla 28 px, be skaidrumo | ramus atsiradimas | scroll | CSS view() | statiška |
| Žingsnis išsiskleidžia: sekcijos aukštis auga 420 ms, turinys įslenka 10 px | matosi, iš kur atsirado klausimas | pasirinkimas | WAAPI (aukštis kaip akordeone) | iškart |
| Gedimo pavadinimas pasibraukia, ženklo tonas tampa varinis | pasirinkimo būsena | užvedimas, pasirinkimas | CSS spalva | iškart |
| Puslapių perėjimas 180 ms | tęstinumas | navigacija | @view-transition | nėra |
| Darbas įsideda į sąrašą | grįžtamasis ryšys | pažymėjimas | WAAPI FLIP | iškart |

Pašalinta kaip beprasmiška: apskritas puslapio atsidengimas, nuotraukų kampų lenkimas slenkant, nuotraukų didėjimas užvedus. Hero neturi įkėlimo animacijos.

## Pages
- `index.html` – hero; diagnostika; remontas; įrengimas; 3 darbų nuotraukos. `darbai.html` – 6 pavyzdžiai. `paslaugos.html` + 6 paslaugų puslapiai. `apie.html` – meistras, garantija, klausimai.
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
- 2026-12-07 – vizualinis tobulinimas: meistro nuotrauka hero, realios darbų nuotraukos, smėlio tonas vietoj grafito blokų (grafitas + žalia priminė VITRA), viena alkūnė puslapyje. Meistro „klišė“ registre vengtina, bet čia jos prašo užsakovas: pasirinktas darbas iš nugaros tikroje patalpoje.
- 2026-12-07 – galutinis tobulinimas: glaudesnis hero kadras; išgalvota garantija ir meistro patirtis pašalintos iš visos svetainės (`company.mjs`: `master`, `warranty` rodomi tik įrašius); darbų pavyzdžiai aprašo darbų apimtį, ne tariamus objektus.
- 2026-12-07 – saugumas: dujų kvapas – paryškintas įspėjimas (nejungti šviesos, išeiti, 112); skubiais atvejais ne darbo metu siunčiame į namo avarinę tarnybą; cheminiai valikliai – nudegimo pavojus; sklendžių neveržti jėga.
