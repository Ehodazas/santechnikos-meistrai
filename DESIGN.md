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
| Hero | tamsus, tekstas kairėje, forma dešinėje | tamsus, tekstas kairėje, nuotrauka dešinėje | šviesus; nuotrauka kairėje iki krašto, ant jos užeina atsakymo lapas |
| Skeletas | paslaugos → gedimai → darbai → 4 žingsniai → DUK → CTA | tas pats | 3 blokai pradžioje, visa kita puslapiuose pagal situaciją |
| Žymėjimas | „01 / Paslaugos“, mono etiketės | „1 Turiu gedimą“, numeruotos eilutės | jokių sekcijų numerių ir etikečių virš antraščių |
| Gedimo įrankis | 3 žingsnių vedlys radijo kortelėje | skirtukai + forma šalia | sakinys be žingsnių, atsakymas iškart |
| Tipografija | Manrope + Inter | Archivo + Figtree | Times New Roman |
| Judesys | Ken Burns, piešiamos linijos, data-reveal visur | GSAP reveal visur | tęstinumas: tas pats objektas keičia būseną |

## Business functionality
| Feature | Behaviour | Data | Test tag |
|---|---|---|---|
| Sakinio rinkiklis | gedimas × vieta → sakinys, pirmas žingsnis, ko nedaryti (nuo 600 px), veiksmas (skambinti / rašyti / planuoti); būsena URL | `v2/js/faults.js` | @selector |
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
- **Sakinys, kurį pasakytumėte telefonu.** „Virtuvėje bėga vanduo.“ Lankytojas jį susideda dviem pasirinkimais ir gauna tai, ką atsakytų meistras: ką daryti dabar ir ar skambinti.
- Signatūra: sakinio rinkiklis. Klausimas, į kurį atsako: „Ar skambinti dabar, ir ką daryti, kol lauksiu?“
- Formos kalba: **alkūnė** – vienas didelis ketvirčio apskritimo kampas (vamzdžio posūkis, praustuvo kraštas). Kiekviena nuotrauka ir lapas turi tik vieną tokį kampą, kiti statūs.
- Skubu / planuoju atskirta puslapiais, spalva ir veiksmu: skubu – tamsus lapas ir skambutis; planuoju – šviesus lapas ir darbų sąrašas.
- Registras: kreminis fonas kartojasi daug kur, čia jo prašo užduotis; skiriasi be žemiško akcento (jūrinė + glazūra + rausva keramika). Photo→cover perėjimo (ATOKIAI) nenaudojame.

## Tokens
| Token | Value | Note |
|---|---|---|
| --krem / --porc | #FAF2E0 / #FFFCF4 | fonas / lapai |
| --jura / --jura-2 | #0B4A50 / #083A3F | tekstas, skubus lapas (≥8:1 ant krem) |
| --ink-2 | #3F5F60 | antrinis tekstas (≥5:1) |
| --glaz | #CFE2DC | „gali palaukti“ lapas |
| --rausva | #F2C3AD | CTA ant jūrinės, pasirinkimas |
| Display / body | Times New Roman; „Android“ – Tinos (tie patys matmenys) | užsakovo pasirinkimas |
| Alkūnė | clamp(72px, 13vw, 200px) | vienas kampas |

## Art direction
- Nuotraukos: tikros patalpos dienos šviesoje, be darbuotojų klišės: varinis čiaupas, rausvas praustuvas, siauras tualetas, radiatorius prie žalios sienos, variniai vamzdžiai atidengtoje sienoje. 4:5 vertikalios, fokusas – mazgas, apie kurį kalbama.
- Kompozicija: 12 kolonų; kairė nuotrauka kraštinė, lapas perdengia. Tekstas niekur necentruojamas.
- Visas hero (klausimas, gedimas, vieta, atsakymas, veiksmas) telpa be slinkimo nuo 360×640 iki 1920×950. Nuotrauka užima likusią vietą. Ilgesni patarimai – `gedimai.html`.

## Motion plan (principas: objektas keičia būseną, niekas „neįskrenda“)
| Animation | Purpose | Trigger | Tool | Reduced motion |
|---|---|---|---|---|
| Sakinio žodis persirita, kitas žodis pasislenka į vietą | rodo, kas pasikeitė | pasirinkimas | WAAPI + FLIP | keičiasi iškart |
| Nauja vieta atsidengia iš alkūnės kampo | vieta = nuotrauka | vietos pasirinkimas | WAAPI clip-path | keičiasi iškart |
| Lapo spalva pereina skubu ↔ gali palaukti | skubumas | gedimo pasirinkimas | CSS transition (spalva) | iškart |
| Pradinis: nuotrauka atsidengia iš kampo, lapas užslenka ant jos | supažindina su pora; nuotrauka tik nuo 900 px (našumas) | įkėlimas, 1 kartą | CSS | statiška |
| Nuotraukų kampas užsiapvalina įslenkant | formos kalba | scroll-driven | CSS view() | galutinė forma |
| Puslapių perėjimas: antraštė stovi, turinys keičiasi | tęstinumas | navigacija | @view-transition | none |
| Darbas įsideda į sąrašą, kiti pasislenka | grįžtamasis ryšys | pažymėjimas | WAAPI FLIP | iškart |

## Pages
- `index.html` – hero su rinkikliu; darbų pavyzdžiai; įrengimas ir kaina trumpai. `darbai.html` – 6 pavyzdžiai. `paslaugos.html` + 6 paslaugų puslapiai. `apie.html` – meistras, garantija, klausimai.
- `gedimai.html` – užsukti vandenį, 5 gedimai, trumpa forma. `irengimas.html` – 4 sritys su darbais, sąrašas, forma.
- `kaina.html` – nuo ko priklauso, medžiagos, terminai, įmonėms. `kontaktai.html`, `privatumo-politika.html`, `404.html`.
- Šaltinis: `src/pages.mjs` + `src/layout.mjs` → `npm run build` → `v2/`. Įmonės duomenys: `src/company.mjs`.

## Decisions log
- 2026-12-06 – v2 aplanke `v2/`, ne vietoje v1 – užsakovas prašė išsaugoti dabartinę.
- 2026-12-06 – koncepcija fiksuota iš detalios užduoties, be antro eskizo.
- 2026-12-06 – be DUK, atsiliepimų, 4 žingsnių: kartojasi registre.
- 2026-12-07 – užsakovo prašymu: hero viename ekrane, darbų pavyzdžių skiltis [DEMO], šriftas Times New Roman.
- 2026-12-07 – pagal konkurentų palyginimą pridėta: paslaugų puslapiai, kainos „nuo“, garantija, meistras, klausimai, žinutės. Visi faktai [DEMO]. Liko: tiesioginis formų siuntimas (reikia paslaugos paskyros), tikros nuotraukos, atsiliepimai (tik tikri).
