# Santechnikos meistrai v2

Statinė svetainė. Pirmoji versija lieka projekto šaknyje, antroji – šiame aplanke.
HTML failai čia sugeneruoti: keiskite šaltinius, ne juos.

## Ką kur keisti

| Kas | Failas |
| --- | --- |
| Telefonas, el. paštas, darbo laikas, teritorija, rekvizitai, svetainės adresas | `src/company.mjs` |
| Puslapių tekstai ir meta aprašymai | `src/pages.mjs` |
| Antraštė, poraštė, `<head>` | `src/layout.mjs` |
| Garantija, meistro vardas ir patirtis, „WhatsApp“ ir „Viber“ numeriai | `src/company.mjs` |
| Paslaugos ir kainos | `src/services.mjs` |
| Darbų pavyzdžiai | `src/works.mjs` |
| Gedimai, vietos, pirmi žingsniai, skubumas | `v2/js/faults.js` |
| Išvaizda | `v2/css/site.css` |
| Elgsena | `v2/js/main.js` |

Po pakeitimų paleiskite `npm run build`.

## Prieš naudojant tikrai įmonei

1. `src/company.mjs` įrašykite tikrus duomenis ir nustatykite `demo: false`: dings žymos [DEMO].
2. Patikrinkite kainas, garantiją ir atsakymus į klausimus: išjungus `demo` jie atrodys kaip tikri įsipareigojimai. Peržiūrėkite privatumo politiką ir paslaugų sąrašą su įmone.
3. Pakeiskite iliustracines nuotraukas ir išgalvotus darbų pavyzdžius tikrais.
4. Formos tik paruošia laišką lankytojo el. pašto programoje. Norint siųsti tiesiai, reikia formų paslaugos arba serverio, ir tada reikia atnaujinti privatumo politiką bei CSP.

## Komandos

- `npm run dev` – sugeneruoja ir paleidžia `http://127.0.0.1:5173/santechnikos-meistrai/v2/`
- `npm run gate` – greita patikra
- `npm run gate:final` – visa patikra prieš publikuojant
- `npm run img` – nuotraukų variantai. Įrašo `v2/img/images.json`; jį perkelkite į `src/images.json`

## Nuotraukos ir šriftai

Nuotraukos iš „Unsplash“ (Unsplash License), originalai `src/img/` į Git nekeliami:

| Failas | Unsplash ID |
| --- | --- |
| vonia | 1737233536991-8ee3f92b7781 |
| tualetas | 1617850687405-a18454436d77 |
| radiatorius | 1772066043908-0033fd15ecc4 |
| plautuve | 1523413651479-597eb2da0ad6 |
| meistras (apkarpyta) | 1749532125405-70950966b0e5 |
| klozetas | 1676210134050-6f12c6898395 |
| sifonas (prislopintos spalvos) | 1676210134188-4c05dd172f89 |
| sildytuvas | 1620653713380-7a34b773fef8 |
| siena | 1768321913920-d3ac011e0683 |
| rankos | 1594072282386-915fadf1a2d6 |
| dusas | 1643949700446-7905f6e08b33 |

Šriftas – įrenginyje esantis „Times New Roman“. Kur jo nėra („Android“), naudojamas tų pačių matmenų „Tinos“ (SIL Open Font License 1.1).
