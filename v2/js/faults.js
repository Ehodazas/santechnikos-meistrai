// Gedimai, vietos ir patarimai. Naudoja ir rinkiklis naršyklėje, ir puslapių generatorius.
// level: 'skubu' – skambinti; 'palauks' – galima parašyti. Įrengimas nėra gedimas, jam skirtas irengimas.html.

export const places = {
  virtuveje: { label: 'Virtuvėje' },
  vonioje: { label: 'Vonioje' },
  tualete: { label: 'Tualete' },
  kambaryje: { label: 'Kambaryje' },
  kitur: { label: 'Kitur namuose' },
};

export const faults = [
  {
    id: 'bega', short: 'Bėga vanduo', phrase: 'bėga vanduo', title: 'Bėga vanduo', level: 'skubu',
    places: ['virtuveje', 'vonioje', 'tualete', 'kambaryje', 'kitur'],
    first: {
      virtuveje: 'Užsukite ventilius spintelėje po plautuve. Jei nepadeda, užsukite buto ar namo įvado sklendę.',
      vonioje: 'Užsukite ventilius po praustuvu arba už revizijos durelių. Jei nepadeda, užsukite įvado sklendę.',
      tualete: 'Užsukite ventilį prie klozeto bakelio. Jei nepadeda, užsukite įvado sklendę.',
      kambaryje: 'Jei bėga iš radiatoriaus, užsukite abu jo ventilius: viršuje ir apačioje. Saugokitės: vanduo gali būti karštas.',
      kitur: 'Užsukite įvado sklendę. Bute ji dažniausiai prie vandens skaitiklių, name – ten, kur įeina vandens vamzdis.',
    },
    steps: ['Jei vanduo pasiekė lizdus ar laidus, jų nelieskite. Elektrą išjunkite skydelyje, tik jei iki jo prieinate sausai.', 'Jei vandens užsukti nepavyksta arba bėga iš bendro stovo, iškart skambinkite namo avarinei tarnybai.'],
    avoid: 'Neveržkite surūdijusios jungties ar sklendės jėga: ji gali nutrūkti.',
    work: 'Randame, kur tiksliai prateka, ir keičiame jungtį, ventilį ar vamzdžio atkarpą.',
  },
  {
    id: 'uzsikimso', short: 'Užsikimšo', phrase: 'užsikimšo kanalizacija', title: 'Užsikimšo kanalizacija', level: 'skubu',
    places: ['virtuveje', 'vonioje', 'tualete', 'kitur'],
    first: {
      virtuveje: 'Nebeleiskite vandens į plautuvę ir išjunkite indaplovę: ji išleidžia vandenį į tą patį vamzdį.',
      vonioje: 'Nebeleiskite vandens į praustuvą, dušą ir vonią, išjunkite skalbimo mašiną.',
      tualete: 'Nebenuleiskite vandens: jis gali išbėgti ant grindų.',
      kitur: 'Nebenaudokite vandens tame aukšte, kol nežinoma, kur kliūtis.',
    },
    steps: ['Patikrinkite, ar užsikimšo vienas prietaisas, ar keli. Tai parodo, kur ieškoti kliūties.', 'Jei nuotekos kyla nenaudojant vandens, užsikimšo bendras stovas: skambinkite ir namo avarinei tarnybai.'],
    avoid: 'Nepilkite cheminių valiklių: stovintis tirpalas gali nudeginti ir jus, ir meistrą.',
    work: 'Išvalome užsikimšusią atkarpą, tikriname nuolydį ir jungtis.',
  },
  {
    id: 'nesyla', short: 'Nešyla', phrase: 'nešyla radiatorius', title: 'Nešyla radiatorius', level: 'palauks',
    places: ['kambaryje', 'vonioje', 'virtuveje', 'kitur'],
    first: {
      kambaryje: 'Patikrinkite, ar atsukta termostatinė galvutė ir abu radiatoriaus ventiliai.',
      vonioje: 'Patikrinkite, ar atsukti gyvatuko ar radiatoriaus ventiliai.',
      virtuveje: 'Patikrinkite, ar atsukta termostatinė galvutė ir abu radiatoriaus ventiliai.',
      kitur: 'Pažiūrėkite, ar šalti visi radiatoriai, ar tik keli.',
    },
    steps: ['Atsargiai palieskite radiatorių: šaltas visas ar tik viršus? Šaltas viršus dažnai reiškia susikaupusį orą.', 'Jei turite savo katilą, pažiūrėkite, kokį slėgį rodo manometras.'],
    avoid: 'Daugiabutyje neišleiskite vandens iš sistemos patys: ji bendra visam namui.',
    work: 'Išleidžiame orą, tikriname cirkuliaciją, keičiame netinkamus vožtuvus.',
  },
  {
    id: 'kvapas', short: 'Drėgmė, kvapas', phrase: 'atsirado drėgmė ar kvapas', title: 'Drėgmė ar kvapas', level: 'palauks',
    places: ['vonioje', 'virtuveje', 'tualete', 'kambaryje', 'kitur'],
    first: {
      vonioje: 'Įpilkite vandens į seniai naudotą trapą ar dušo nuotaką: išdžiūvęs sifonas praleidžia kvapą.',
      virtuveje: 'Apžiūrėkite sifoną po plautuve: ar sausas spintelės dugnas, ar neatsilaisvino jungtys.',
      tualete: 'Perbraukite sausu popieriumi aplink klozeto pagrindą ir bakelio jungtis.',
      kambaryje: 'Pažymėkite drėgnos dėmės kraštą pieštuku ir po dienos patikrinkite, ar ji didėja.',
      kitur: 'Pažymėkite drėgnos dėmės kraštą pieštuku ir po dienos patikrinkite, ar ji didėja.',
    },
    steps: ['Užsukite visus čiaupus ir pažiūrėkite į vandens skaitiklį. Jei jis sukasi, kažkur prateka.', 'Nedažykite ir neužsandarinkite dėmės, kol nerasta priežastis.'],
    avoid: 'Jei kvapas panašus į dujų, nejunkite šviesos ir prietaisų, išeikite į lauką ir iš ten skambinkite 112.',
    work: 'Ieškome nesandarios jungties ar sifono ir paaiškiname, ką reikia keisti.',
  },
  {
    id: 'srove', short: 'Silpna srovė', phrase: 'silpna vandens srovė', title: 'Silpna vandens srovė', level: 'palauks',
    places: ['virtuveje', 'vonioje', 'tualete', 'kitur'],
    first: {
      virtuveje: 'Atsukite maišytuvo galo sietelį ir praplaukite. Dažnai kaltos jame susikaupusios nuosėdos.',
      vonioje: 'Nusukite dušo galvutę ar maišytuvo sietelį. Jei be jų srovė stipri, juos reikia nukalkinti arba pakeisti.',
      tualete: 'Patikrinkite, ar iki galo atsuktas ventilis prie bakelio.',
      kitur: 'Palyginkite kelis čiaupus: srovė silpna visur ar tik viename?',
    },
    steps: ['Patikrinkite šaltą ir karštą vandenį atskirai.', 'Paklauskite kaimynų. Jei srovė silpna ir pas juos, praneškite namo administratoriui.'],
    avoid: 'Nereguliuokite slėgio reduktoriaus nežinodami, kokio slėgio reikia jūsų prietaisams.',
    work: 'Tikriname slėgį, filtrus ir reduktorių, randame užakusią atkarpą.',
  },
];

export const levels = {
  skubu: { verdict: 'Skambinkite dabar', note: 'Ne darbo metu daugiabutyje kreipkitės į namo avarinę tarnybą.' },
  palauks: { verdict: 'Dažniausiai tai gali palaukti', note: 'Parašykite, ką pastebėjote, arba paskambinkite darbo metu.' },
};

export const faultById = id => faults.find(f => f.id === id);
export const sentence = (f, place) => `${places[place].label} ${f.phrase}`;
