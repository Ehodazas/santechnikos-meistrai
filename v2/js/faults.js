// Gedimai, vietos ir patarimai. Naudoja ir rinkiklis naršyklėje, ir puslapių generatorius.
// level: 'skubu' – skambinti; 'palauks' – galima parašyti; 'planas' – įrengimo puslapis.

export const places = {
  virtuveje: { label: 'Virtuvėje', photo: 'virtuve', alt: 'Varinis maišytuvas virs baltos virtuvės plautuvės' },
  vonioje: { label: 'Vonioje', photo: 'vonia', alt: 'Vonios kambarys su rausvu praustuvu ir raštuotomis plytelėmis' },
  tualete: { label: 'Tualete', photo: 'tualetas', alt: 'Siauras tualetas su mažu praustuvu ir apvaliu veidrodžiu' },
  kambaryje: { label: 'Kambaryje', photo: 'radiatorius', alt: 'Baltas radiatorius prie žalios sienos saulės šviesoje' },
  kitur: { label: 'Kitur namuose', photo: 'vamzdziai', alt: 'Du variniai vamzdžiai atidengtoje sienoje' },
};

export const faults = [
  {
    id: 'bega', option: 'Bėga vanduo', phrase: 'bėga vanduo', title: 'Bėga vanduo', level: 'skubu',
    places: ['virtuveje', 'vonioje', 'tualete', 'kambaryje', 'kitur'],
    first: {
      virtuveje: 'Užsukite ventilius spintelėje po plautuve. Jei nepadeda, užsukite buto ar namo įvado sklendę.',
      vonioje: 'Užsukite ventilius po praustuvu arba už revizijos durelių. Jei nepadeda, užsukite įvado sklendę.',
      tualete: 'Užsukite ventilį prie klozeto bakelio. Jei nepadeda, užsukite įvado sklendę.',
      kambaryje: 'Jei bėga iš radiatoriaus, užsukite abu jo ventilius: viršuje ir apačioje. Saugokitės, vanduo gali būti karštas.',
      kitur: 'Užsukite įvado sklendę. Bute ji dažniausiai prie vandens skaitiklių, name – ten, kur įeina vandens vamzdis.',
    },
    steps: ['Jei vanduo pasiekė lizdus ar laidus, jų nelieskite. Elektrą išjunkite skydelyje, tik jei iki jo prieinate sausai.', 'Pakiškite indą ir nufotografuokite vietą, iš kurios bėga.'],
    avoid: 'Neveržkite surūdijusios jungties jėga: ji gali nutrūkti.',
    work: 'Randame, kur tiksliai prateka, ir keičiame jungtį, ventilį ar vamzdžio atkarpą.',
  },
  {
    id: 'uzsikimso', option: 'Užsikimšo kanalizacija', phrase: 'užsikimšo kanalizacija', title: 'Užsikimšo kanalizacija', level: 'skubu',
    places: ['virtuveje', 'vonioje', 'tualete', 'kitur'],
    first: {
      virtuveje: 'Nebeleiskite vandens į plautuvę ir išjunkite indaplovę: ji išleidžia vandenį į tą patį vamzdį.',
      vonioje: 'Nebeleiskite vandens į praustuvą, dušą ir vonią, išjunkite skalbimo mašiną.',
      tualete: 'Nebenuleiskite vandens: bakelis pripildys klozetą iki viršaus.',
      kitur: 'Nebenaudokite vandens tame aukšte, kol nežinoma, kur kliūtis.',
    },
    steps: ['Patikrinkite, ar užsikimšo vienas prietaisas, ar keli. Tai parodo, kur ieškoti kliūties.', 'Jei vanduo kyla keliuose butuose, praneškite ir namo administratoriui.'],
    avoid: 'Nepilkite cheminių valiklių į stovintį vandenį: jie kenkia vamzdžiams ir apsunkina valymą.',
    work: 'Išvalome užsikimšusią atkarpą, tikriname nuolydį ir jungtis.',
  },
  {
    id: 'nesyla', option: 'Nešyla radiatorius', phrase: 'nešyla radiatorius', title: 'Nešyla radiatorius', level: 'palauks',
    places: ['kambaryje', 'vonioje', 'virtuveje', 'kitur'],
    first: {
      kambaryje: 'Patikrinkite, ar atsukta termostatinė galvutė ir abu radiatoriaus ventiliai.',
      vonioje: 'Patikrinkite, ar atsukti gyvatuko ar radiatoriaus ventiliai.',
      virtuveje: 'Patikrinkite, ar atsukta termostatinė galvutė ir abu radiatoriaus ventiliai.',
      kitur: 'Pažiūrėkite, ar šalti visi radiatoriai, ar tik keli.',
    },
    steps: ['Palieskite radiatorių: šaltas visas ar tik viršus? Šaltas viršus dažnai reiškia susikaupusį orą.', 'Jei turite savo katilą, pažiūrėkite, kokį slėgį rodo manometras.'],
    avoid: 'Daugiabutyje neišleiskite vandens iš sistemos patys: ji bendra visam namui.',
    work: 'Išleidžiame orą, tikriname cirkuliaciją, keičiame netinkamus vožtuvus.',
  },
  {
    id: 'kvapas', option: 'Drėgmė ar kvapas', phrase: 'atsirado drėgmė ar kvapas', title: 'Drėgmė ar kvapas', level: 'palauks',
    places: ['vonioje', 'virtuveje', 'tualete', 'kambaryje', 'kitur'],
    first: {
      vonioje: 'Įpilkite vandens į seniai naudotą trapą ar dušo nuotaką: išdžiūvęs sifonas praleidžia kvapą.',
      virtuveje: 'Apžiūrėkite sifoną po plautuve: ar sausas spintelės dugnas, ar nesukietėjusi žarna.',
      tualete: 'Perbraukite sausu popieriumi aplink klozeto pagrindą ir bakelio jungtis.',
      kambaryje: 'Pažymėkite drėgnos dėmės kraštą pieštuku ir po dienos patikrinkite, ar ji didėja.',
      kitur: 'Pažymėkite drėgnos dėmės kraštą pieštuku ir po dienos patikrinkite, ar ji didėja.',
    },
    steps: ['Užsukite visus čiaupus ir pažiūrėkite į vandens skaitiklį. Jei jis sukasi, kažkur prateka.', 'Užuodžiate dujas? Atidarykite langus, išeikite ir skambinkite 112.'],
    avoid: 'Nedažykite ir neužsandarinkite dėmės, kol nerasta priežastis.',
    work: 'Ieškome nesandarios jungties ar sifono ir paaiškiname, ką reikia keisti.',
  },
  {
    id: 'srove', option: 'Silpna vandens srovė', phrase: 'silpna vandens srovė', title: 'Silpna vandens srovė', level: 'palauks',
    places: ['virtuveje', 'vonioje', 'tualete', 'kitur'],
    first: {
      virtuveje: 'Atsukite maišytuvo galo sietelį ir praplaukite. Dažnai kaltos jame susikaupusios nuosėdos.',
      vonioje: 'Nusukite dušo galvutę ar maišytuvo sietelį. Jei be jų srovė stipri, juos reikia nukalkinti arba pakeisti.',
      tualete: 'Patikrinkite, ar iki galo atsuktas ventilis prie bakelio.',
      kitur: 'Palyginkite kelis čiaupus: srovė silpna visur ar tik viename?',
    },
    steps: ['Patikrinkite šaltą ir karštą vandenį atskirai.', 'Paklauskite kaimynų: jei srovė silpna ir pas juos, priežastis gali būti namo tinkle.'],
    avoid: 'Nereguliuokite slėgio reduktoriaus nežinodami, kokio slėgio reikia jūsų prietaisams.',
    work: 'Tikriname slėgį, filtrus ir reduktorių, randame užakusią atkarpą.',
  },
  {
    id: 'irengimas', option: 'Planuoju įrengimą', phrase: 'planuoju darbus', title: 'Planuoju įrengimą', level: 'planas',
    places: ['vonioje', 'virtuveje', 'tualete', 'kambaryje', 'kitur'],
    first: {
      vonioje: 'Susižymėkite, ką norite įrengti: praustuvą, dušą, vonią, klozetą ar gyvatuką.',
      virtuveje: 'Susižymėkite, ką reikės prijungti: plautuvę, maišytuvą, indaplovę ar vandens filtrą.',
      tualete: 'Nuspręskite, ar klozetas bus pastatomas, ar pakabinamas: pakabinamam reikia rėmo sienoje.',
      kambaryje: 'Pažiūrėkite, kokie dabar radiatoriai ir ar svarstote grindinį šildymą.',
      kitur: 'Pagalvokite, ar keisite tik prietaisus, ar ir vamzdžius sienose.',
    },
    steps: ['Pasimatuokite patalpą ir nufotografuokite esamus vamzdžių išvadus.', 'Prieš pirkdami prietaisus pasitarkite: patikrinsime, ar jie tiks prie jūsų išvadų.'],
    avoid: 'Neklijuokite plytelių, kol nepatikrintas vamzdynų sandarumas.',
    work: 'Pagal darbų sąrašą paruošiame pasiūlymą su darbais, medžiagomis ir terminu.',
  },
];

export const levels = {
  skubu: { verdict: 'Skambinkite dabar', note: 'Telefonu greičiausiai pasakysime, kada galime atvykti.' },
  palauks: { verdict: 'Tai gali palaukti', note: 'Parašykite, ką pastebėjote, arba paskambinkite darbo metu.' },
  planas: { verdict: 'Susidėkite darbų sąrašą', note: 'Pagal jį paruošime pasiūlymą.' },
};

// „Planuoju darbus“ skiltys įrengimo puslapyje pagal vietą.
export const planAnchor = { virtuveje: 'virtuve', vonioje: 'vonia', tualete: 'vonia', kambaryje: 'sildymas', kitur: 'vamzdynas' };

export const faultById = id => faults.find(f => f.id === id);
export const sentence = (f, place) => `${places[place].label} ${f.phrase}`;
