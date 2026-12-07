// Funkcijų testai pagal DESIGN.md „Business functionality“.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { faults, levels, sentence } from '../v2/js/faults.js';

const { pages: PAGES } = JSON.parse(readFileSync('qa.config.json', 'utf8'));

// mailto: sugaunam, kad testas neatidarytų pašto programos ir galėtume perskaityti laišką.
const trapMail = async page => {
  const mails = [];
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  cdp.on('Page.frameRequestedNavigation', e => e.url.startsWith('mailto:') && mails.push(e.url));
  await cdp.send('Page.enable');
  return mails;
};
const pickFault = (page, id) => page.locator(`[data-fault="${id}"]`).click();
const pickPlace = (page, id) => page.locator(`[data-place="${id}"]`).click();

test.describe('diagnostika @selector', () => {
  test('kiekvienas gedimas ir vieta parodo savo sakinį, patarimą ir veiksmą', async ({ page }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    const answer = page.getByTestId('answer');
    for (const f of faults) for (const p of f.places) {
      await pickFault(page, f.id);
      await expect(page.locator('[data-place]:visible')).toHaveCount(f.places.length);
      await pickPlace(page, p);
      await expect(page.getByTestId('sentence')).toHaveText(sentence(f, p));
      await expect(answer.locator('[data-steps] li')).toHaveText([f.first[p], ...f.steps]);
      await expect(answer).toContainText(f.avoid);
      await expect(answer).toContainText(levels[f.level].verdict);
      const main = page.getByTestId('answer-main'), more = page.getByTestId('answer-more');
      const form = `gedimai.html?gedimas=${f.id}&vieta=${p}#forma`;
      if (f.level === 'skubu') { await expect(main).toHaveAttribute('href', /^tel:\+370/); await expect(more).toHaveAttribute('href', form); }
      if (f.level === 'palauks') { await expect(main).toHaveAttribute('href', form); await expect(more).toHaveAttribute('href', /^tel:/); }
      await page.getByRole('button', { name: 'Pradėti iš naujo' }).click();
    }
  });

  test('kitas žingsnis išsiskleidžia tik pasirinkus, „Atgal“ grąžina po vieną', async ({ page }) => {
    await page.goto('./');
    const p2 = page.locator('[data-panel="2"]'), p3 = page.locator('[data-panel="3"]');
    await expect(p2).toBeHidden();
    await expect(p3).toBeHidden();
    await pickFault(page, 'nesyla');
    await expect(page.locator('[data-fault=nesyla]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByTestId('where')).toHaveText('Kur nešyla radiatorius?');
    await expect(page.getByTestId('where')).toBeFocused();
    await expect(p3).toBeHidden();
    await pickPlace(page, 'kambaryje');
    await expect(page.getByTestId('sentence')).toHaveText('Kambaryje nešyla radiatorius');
    await pickPlace(page, 'vonioje'); // vietą galima pakeisti negrįžtant
    await expect(page.getByTestId('sentence')).toHaveText('Vonioje nešyla radiatorius');
    await page.getByRole('button', { name: 'Atgal' }).click();
    await expect(p3).toBeHidden();
    await expect(p2).toBeVisible();
    await page.getByRole('button', { name: 'Atgal' }).click();
    await expect(p2).toBeHidden();
    await expect(page.locator('[data-fault][aria-pressed=true]')).toHaveCount(0);
    expect(new URL(page.url()).search).toBe('');
  });

  test('įrengimas nėra gedimas, bet kelias į jį aiškus', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('[data-fault]')).toHaveCount(5);
    await page.getByTestId('diag').getByRole('link', { name: 'Pasirinkite, ką įrengti' }).click();
    await expect(page).toHaveURL(/irengimas\.html$/);
  });

  test('pavojingi atvejai turi aiškų įspėjimą', async ({ page }) => {
    await page.goto('./?gedimas=kvapas&vieta=virtuveje');
    await expect(page.getByTestId('answer').locator('[data-avoid]')).toContainText('112');
    await page.goto('./?gedimas=bega&vieta=kitur');
    await expect(page.getByTestId('answer')).toContainText('avarinei tarnybai');
    await expect(page.getByTestId('answer')).toContainText('Elektrą išjunkite skydelyje, tik jei iki jo prieinate sausai');
  });

  test('klaviatūra, būsena nuorodoje ir perėjimas į užpildytą formą', async ({ page }) => {
    await page.goto('./');
    await page.locator('[data-fault=uzsikimso]').focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('sentence')).toHaveText('Virtuvėje užsikimšo kanalizacija');
    await page.reload();
    await expect(page.getByTestId('sentence')).toHaveText('Virtuvėje užsikimšo kanalizacija');
    await page.getByTestId('answer-more').click();
    await expect(page.locator('#g-gedimas')).toHaveValue('uzsikimso');
    await expect(page.locator('#g-vieta')).toHaveValue('virtuveje');
  });

  test('sugadinta nuoroda nieko nesulaužo', async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('./?gedimas=xx&vieta=toString');
    await expect(page.locator('[data-panel="2"]')).toBeHidden();
    await page.goto('./?gedimas=uzsikimso&vieta=kambaryje'); // tokios poros nėra
    await expect(page.locator('[data-panel="2"]')).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test.describe('hero @hero', () => {
  test('tik antraštė, aprašymas, vienas skambučio mygtukas ir nuotrauka', async ({ page }) => {
    await page.goto('./');
    const hero = page.locator('.hero');
    await expect(hero.locator('a, button, input')).toHaveCount(1);
    await expect(hero.getByRole('link', { name: 'Skambinti meistrui' })).toHaveAttribute('href', /^tel:\+370/);
    const img = hero.locator('img');
    await expect(img).toHaveAttribute('fetchpriority', 'high');
    expect(await img.getAttribute('loading')).toBeNull();
  });

  for (const [width, height] of [[360, 640], [390, 664], [768, 1024], [1366, 650], [1440, 900], [1920, 950]]) {
    test(`${width}×${height}: hero telpa pirmame ekrane`, async ({ page }, info) => {
      test.skip(info.project.name !== 'desktop', 'dydis nustatomas teste');
      await page.setViewportSize({ width, height });
      await page.goto('./');
      const r = await page.evaluate(() => ({ hero: document.querySelector('.hero').getBoundingClientRect().bottom - innerHeight, btn: document.querySelector('.hero .btn').getBoundingClientRect().bottom - innerHeight, photo: document.querySelector('.hero-photo').clientHeight }));
      expect(r.hero).toBeLessThanOrEqual(1);
      expect(r.btn).toBeLessThan(0);
      expect(r.photo).toBeGreaterThan(190);
    });
  }

  test('telefone viršaus skambutis pasirodo tik nuslinkus', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'tik telefone');
    await page.goto('./');
    await expect(page.locator('.top-call')).toBeHidden();
    await page.locator('.cases').scrollIntoViewIfNeeded();
    await expect(page.locator('.top-call')).toBeVisible();
  });
});

const fillFault = async page => {
  await page.locator('#g-gedimas').selectOption('bega');
  await page.locator('#g-vieta').selectOption('vonioje');
  await page.getByLabel('Vardas').fill('Testas Testaitis');
  await page.getByLabel('Telefono numeris').fill('+370 600 00000');
  await page.getByLabel('Adresas').fill('Pavyzdžio g. 1, Vilnius');
};

test.describe('gedimo forma @fault-form', () => {
  test('tuščia forma: lietuviškos klaidos, fokusas, laiškas neruošiamas', async ({ page }) => {
    await page.goto('gedimai.html');
    const mails = await trapMail(page);
    await page.getByRole('button', { name: 'Paruošti laišką' }).click();
    await expect(page.getByTestId('form-error').filter({ visible: true })).toHaveCount(6);
    await expect(page.locator('#g-gedimas')).toBeFocused();
    await expect(page.locator('#g-telefonas')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByTestId('form-ready')).toBeHidden();
    expect(mails).toEqual([]);
  });

  test('blogas telefonas ir sutikimas', async ({ page }) => {
    await page.goto('gedimai.html');
    await fillFault(page);
    await page.getByLabel('Telefono numeris').fill('abc123');
    await page.getByRole('button', { name: 'Paruošti laišką' }).click();
    await expect(page.locator('#g-telefonas-e')).toContainText('+370');
    await expect(page.locator('#g-sutikimas-e')).toBeVisible();
    await page.getByLabel('Telefono numeris').fill('860000000');
    await expect(page.locator('#g-telefonas-e')).toBeHidden();
  });

  test('paruošia teisingą laišką ir nesako, kad išsiųsta', async ({ page }) => {
    await page.goto('gedimai.html');
    const posts = [];
    page.on('request', r => r.method() !== 'GET' && posts.push(r.url()));
    const mails = await trapMail(page);
    await fillFault(page);
    await page.getByTestId('consent').check();
    await page.getByRole('button', { name: 'Paruošti laišką' }).click();
    const ready = page.getByTestId('form-ready');
    await expect(ready).toContainText('dar neišsiųstas');
    await expect(page.getByTestId('mail-text')).toContainText('Gedimas: Bėga vanduo');
    await expect(page.getByTestId('mail-text')).toContainText('Vieta: Vonioje');
    await expect.poll(() => mails.length).toBe(1);
    const mail = new URL(mails[0]);
    expect(mail.pathname).toBe('info@jusu-imone.lt');
    expect(mail.searchParams.get('subject')).toBe('Gedimas: Bėga vanduo, Pavyzdžio g. 1, Vilnius');
    expect(mail.searchParams.get('body')).toContain('Telefonas: +370 600 00000');
    expect(posts).toEqual([]);
    await page.getByRole('button', { name: 'Taisyti užklausą' }).click();
    await expect(page.getByLabel('Vardas')).toHaveValue('Testas Testaitis');
  });

  test('„Pranešti apie šį gedimą“ užpildo formą', async ({ page }) => {
    await page.goto('gedimai.html');
    await page.locator('#nesyla').getByRole('link', { name: 'Pranešti apie šį gedimą' }).click();
    await expect(page.locator('#g-gedimas')).toHaveValue('nesyla');
    await expect(page.locator('#g-vieta')).toBeFocused();
  });

  test('kopijavimas', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('gedimai.html');
    await fillFault(page);
    await page.getByTestId('consent').check();
    await page.getByRole('button', { name: 'Paruošti laišką' }).click();
    await page.getByRole('button', { name: 'Kopijuoti tekstą' }).click();
    await expect(page.getByRole('button', { name: 'Nukopijuota' })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Vardas: Testas Testaitis');
  });
});

test.describe('darbų sąrašas @work-list', () => {
  test('pažymėti darbai kaupiasi, išlieka perkrovus ir patenka į formą', async ({ page, isMobile }) => {
    await page.goto('irengimas.html');
    await page.getByRole('checkbox', { name: 'Pakabinamas klozetas su rėmu' }).check();
    await page.getByRole('checkbox', { name: 'Vandens filtras' }).check();
    await expect(page.getByTestId('chosen')).toHaveText('Pakabinamas klozetas su rėmu, Vandens filtras');
    if (isMobile) {
      await expect(page.getByTestId('list-bar')).toContainText('2 darbai sąraše');
    } else {
      await expect(page.getByTestId('work-list').locator('li')).toHaveCount(2);
    }
    await page.reload();
    await expect(page.getByRole('checkbox', { name: 'Vandens filtras' })).toBeChecked();
    if (!isMobile) {
      await page.getByRole('button', { name: 'Išimti: Vandens filtras' }).click();
      await expect(page.getByRole('checkbox', { name: 'Vandens filtras' })).not.toBeChecked();
      await expect(page.getByTestId('work-list').locator('li')).toHaveCount(1);
    }
    await page.getByRole('checkbox', { name: 'Pakabinamas klozetas su rėmu' }).uncheck();
    if (isMobile) await page.getByRole('checkbox', { name: 'Vandens filtras' }).uncheck();
    await expect(page.getByTestId('chosen')).toContainText('Nepažymėta');
    await expect(page.getByTestId('list-bar')).toBeHidden();
  });

  test('apatinė juosta nuveda į formą ir jos nedengia', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'tik telefone');
    await page.goto('irengimas.html');
    await page.getByLabel('Gyvatukas').check();
    await page.getByTestId('list-bar').click();
    await expect(page.locator('#forma h2')).toBeInViewport();
    await expect(page.getByTestId('list-bar')).toBeHidden();
  });
});

const fillPlan = async page => {
  await page.locator('#i-etapas').selectOption({ index: 2 });
  await page.getByLabel('Vardas').fill('Testas');
  await page.getByLabel('Telefono numeris').fill('+37060000000');
  await page.getByLabel('Vietovė').fill('Nemenčinė');
  await page.getByTestId('consent').check();
};

test.describe('įrengimo forma @plan-form', () => {
  test('reikia darbo arba aprašymo; el. paštas tikrinamas tik įrašytas', async ({ page }) => {
    await page.goto('irengimas.html');
    await fillPlan(page);
    await page.getByLabel('El. paštas').fill('neteisingas@');
    await page.getByRole('button', { name: 'Paruošti laišką' }).click();
    await expect(page.locator('#i-aprasymas-e')).toContainText('bent vieną darbą');
    await expect(page.locator('#i-pastas-e')).toBeVisible();
    await expect(page.getByTestId('form-ready')).toBeHidden();
  });

  test('laiške yra darbai ir objekto duomenys', async ({ page }) => {
    await page.goto('irengimas.html');
    const mails = await trapMail(page);
    await page.getByLabel('Grindinis šildymas').check();
    await fillPlan(page);
    await page.getByLabel('Namas', { exact: true }).check();
    await page.getByRole('button', { name: 'Paruošti laišką' }).click();
    await expect(page.getByTestId('form-ready')).toContainText('dar neišsiųstas');
    const t = page.getByTestId('mail-text');
    for (const s of ['Darbai: Grindinis šildymas', 'Objektas: Namas', 'Būklė: Sienos atidengtos', 'Vietovė: Nemenčinė']) await expect(t).toContainText(s);
    await expect(t).not.toContainText('El. paštas');
    await expect.poll(() => mails.length).toBe(1);
  });
});

test.describe('nuorodos ir pločiai @navigation', () => {
  test('visos vidinės nuorodos ir inkarai veikia', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'užtenka vieno projekto');
    const seen = new Map();
    for (const p of PAGES) {
      await page.goto(p || './');
      for (const h of await page.locator('a[href]').evaluateAll(as => as.map(a => a.href))) if (h.startsWith('http://127')) seen.set(h, p);
    }
    for (const [h, from] of seen) {
      const u = new URL(h);
      const res = await page.request.get(u.origin + u.pathname);
      expect(res.status(), `${from} → ${h}`).toBe(200);
      if (u.hash) expect(await res.text(), `${from} → ${h}`).toContain(`id="${u.hash.slice(1)}"`);
    }
    expect(seen.size).toBeGreaterThan(15);
  });

  for (const w of [360, 390, 768, 900, 1024, 1440]) {
    test(`${w}px: nėra horizontalaus slinkimo, taikiniai ≥44px`, async ({ page }, info) => {
      test.skip(info.project.name !== 'desktop', 'plotis nustatomas teste');
      test.setTimeout(120_000);
      await page.setViewportSize({ width: w, height: 800 });
      for (const p of PAGES) {
        await page.goto(p || './');
        const r = await page.evaluate(() => ({
          over: document.documentElement.scrollWidth - innerWidth,
          small: [...document.querySelectorAll('.btn, .link, .opt, .diag button, .work-opt, .toggle, .top-call, summary, select')].filter(e => e.checkVisibility() && e.getBoundingClientRect().height < 43.5).map(e => e.outerHTML.slice(0, 80)),
        }));
        expect(r, `/${p}`).toEqual({ over: 0, small: [] });
      }
    });
  }
});

test('iš kiekvieno puslapio galima paskambinti viršuje, meniu ir apačioje @navigation', async ({ page, isMobile }) => {
  test.setTimeout(90_000);
  for (const p of PAGES) {
    await page.goto(p || './');
    await expect(page.locator('.foot a[href^="tel:+370"]')).toBeVisible();
    if (p) await expect(page.locator('.top-call')).toBeVisible();
    if (isMobile) {
      await page.getByTestId('nav-toggle').click();
      await expect(page.getByTestId('nav-menu').locator('a[href^="tel:+370"]')).toBeVisible();
    }
  }
});

test('paslaugos veda į savo puslapį, kainą ir tinkamą užklausą @services', async ({ page }) => {
  await page.goto('paslaugos.html');
  await expect(page.locator('.services li a')).toHaveCount(6);
  await page.getByRole('link', { name: /^Kanalizacijos atkimšimas/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kanalizacijos atkimšimas');
  await expect(page.locator('.prices caption')).toContainText('[DEMO]');
  await page.getByRole('link', { name: 'Pranešti apie užsikimšimą' }).click();
  await expect(page.locator('#g-gedimas')).toHaveValue('uzsikimso');
});

test('klausimai atsidaro klaviatūra @faq', async ({ page }) => {
  await page.goto('apie.html');
  const q = page.getByTestId('faq').locator('details').first();
  await expect(q.locator('p')).toBeHidden();
  await q.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(q.locator('p')).toBeVisible();
});

test('„WhatsApp“ ir „Viber“ nuorodos veda į tą patį numerį @chat', async ({ page }) => {
  await page.goto('kontaktai.html');
  const main = page.locator('main');
  await expect(main.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', 'https://wa.me/37060000000');
  await expect(main.getByRole('link', { name: /Viber/ })).toHaveAttribute('href', 'viber://chat?number=%2B37060000000');
});

test.describe('darbų pavyzdžiai @works', () => {
  test('pradžia veda į konkretų darbą, darbas – į tinkamą įrengimo skiltį', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByTestId('works-home').locator('.case')).toHaveCount(3);
    await page.getByTestId('works-home').getByRole('link', { name: /Plautuvė naujame/ }).click();
    await expect(page).toHaveURL(/darbai\.html#plautuve$/);
    const item = page.locator('#plautuve');
    await expect(item).toBeInViewport();
    await expect(item).toContainText('[DEMO]');
    await item.getByRole('link', { name: 'Pasirinkti panašius darbus' }).click();
    await expect(page).toHaveURL(/irengimas\.html#virtuve$/);
  });
});

test.describe('judesys @reduced-motion', () => {
  const scrollThrough = page => page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += Math.round(innerHeight * 0.6)) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 100)); }
    scrollTo({ top: 0, behavior: 'instant' });
  });

  for (const path of ['', 'irengimas.html']) {
    test(`/${path}: sumažintas judesys – niekas nejuda, viskas matoma`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path || './');
      const running = () => page.evaluate(() => document.getAnimations()
        .filter(a => a.effect.getKeyframes().some(k => ['transform', 'clipPath', 'borderRadius'].some(p => k[p] && k[p] !== 'none')))
        .map(a => a.effect.target?.className));
      expect(await running()).toEqual([]);
      if (path === '') { await pickFault(page, 'nesyla'); } else { await page.getByLabel('Vonia', { exact: true }).check(); }
      expect(await running()).toEqual([]);
      await scrollThrough(page);
      const hidden = await page.locator('[data-animate]').evaluateAll(els => els.filter(e => getComputedStyle(e).opacity !== '1' || getComputedStyle(e).visibility === 'hidden').length);
      expect(hidden).toBe(0);
    });

    test(`/${path}: animacijos nestumdo maketo (CLS < 0.1)`, async ({ page }) => {
      await page.addInitScript(() => {
        window.__cls = 0;
        new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(path || './');
      await scrollThrough(page);
      expect(await page.evaluate(() => window.__cls)).toBeLessThan(0.1);
    });
  }

  test('su judesiu: pasirinkus pakyla vanduo', async ({ page }) => {
    await page.goto('./');
    await pickFault(page, 'bega');
    await expect.poll(() => page.evaluate(() => document.getAnimations().some(a => a.effect.pseudoElement === '::before' && a.transitionProperty === 'transform'))).toBe(true);
    await expect(page.getByTestId('where')).toBeVisible();
  });
});
