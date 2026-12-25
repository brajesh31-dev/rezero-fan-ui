'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const entry = pathToFileURL(path.resolve(__dirname, '../retrospective-journal/index.html')).href;
const original = ['Write journal', 'Terrace flowers', 'Tea setting', 'Library reading'];
const branchA = ['Terrace flowers', 'Tea setting', 'Library reading', 'Write journal'];
const branchB = ['Write journal', 'Terrace flowers', 'Library reading', 'Tea setting'];
const literalName = '<img src=x>';

async function checkState(page, order, active, versions, undoEnabled) {
  assert.deepEqual(await page.locator('#schedule .schedule-card h3').allTextContents(), order, 'exact working order');
  const rows = await page.locator('#schedule .schedule-card').evaluateAll(cards => cards.map(card => ({
    hour: card.querySelector('small').textContent.split(' · ')[0],
    earlierDisabled: card.querySelector('button:first-of-type').disabled,
    laterDisabled: card.querySelector('button:last-of-type').disabled,
  })));
  assert.deepEqual(rows, order.map((_, i) => ({
    hour: 'HOUR ' + (9 + i), earlierDisabled: i === 0, laterDisabled: i === 3,
  })), 'hour and move boundaries');
  assert.equal(await page.locator('#summary').textContent(), 'V' + active + ' · ' + versions.length + ' SAVED');
  assert.equal(await page.locator('#branch').inputValue(), String(active));
  assert.deepEqual(await page.locator('#branch option').evaluateAll(options => options.map(option => option.value)), versions.map((_, i) => String(i)));
  assert.deepEqual(await page.locator('#history .version').allTextContents(), versions, 'saved history is append-only');
  assert.equal(await page.locator('#history [data-active="true"]').count(), 1);
  assert.equal(await page.locator('#history [data-active="true"]').textContent(), versions[active]);
  assert.equal(await page.locator('#undo').isEnabled(), undoEnabled);
  assert.equal(await page.locator('#history img, #history script, #branch img').count(), 0, 'snapshot names remain literal text');
}

async function openPanel(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: 900 },
    reducedMotion: width === 320 ? 'reduce' : 'no-preference',
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(entry);
  await page.locator('#schedule .schedule-card').first().waitFor();
  return { page, errors };
}

async function exercise(browser, width) {
  const { page, errors } = await openPanel(browser, width);
  const { page: companion, errors: companionErrors } = await openPanel(browser, width);
  const history0 = ['V0 · Morning plan · Origin'];
  try {
    await checkState(page, original, 0, history0, false);
    await checkState(companion, original, 0, history0, false);

    // Blank names are true no-ops, not history entries or undo items.
    await page.locator('#name').fill('   ');
    await page.locator('#save').click();
    await checkState(page, original, 0, history0, false);

    // Three genuine keyboard moves put Subaru last; focus must fall back
    // to the enabled earlier button at the lower boundary.
    const moveSubaruLater = page.getByRole('button', { name: 'Move Subaru later', exact: true });
    await moveSubaruLater.press('Enter');
    await moveSubaruLater.press('Enter');
    await moveSubaruLater.press('Enter');
    await checkState(page, branchA, 0, history0, true);
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Move Subaru earlier');

    // A literal name is rendered as text, not interpreted as an image.
    await page.locator('#name').fill(literalName);
    await page.locator('#save').click();
    const history1 = [...history0, 'V1 · ' + literalName + ' · From V0'];
    await checkState(page, branchA, 1, history1, true);

    // Work on a restored origin and save a sibling branch; neither saved
    // snapshot may be mutated by later changes or undo operations.
    await page.getByRole('button', { name: 'Move Subaru earlier', exact: true }).click();
    await page.locator('#branch').selectOption('0');
    await page.locator('#restore').click();
    await checkState(page, original, 0, history1, true);
    await page.getByRole('button', { name: 'Move Beatrice earlier', exact: true }).press('Enter');
    await page.locator('#name').fill('Sibling plan');
    await page.locator('#save').click();
    const history2 = [...history1, 'V2 · Sibling plan · From V0'];
    await checkState(page, branchB, 2, history2, true);

    await page.locator('#branch').selectOption('1');
    await page.locator('#restore').click();
    await checkState(page, branchA, 1, history2, true);
    await page.locator('#undo').click();
    await checkState(page, branchB, 2, history2, true);
    await page.locator('#undo').click();
    await checkState(page, branchB, 0, history2, true);

    // Repeated restoration must use saved snapshots, not references to
    // the previously edited working array.
    await page.locator('#branch').selectOption('0');
    await page.locator('#restore').click();
    await checkState(page, original, 0, history2, true);
    await page.locator('#undo').click();
    await checkState(page, branchB, 0, history2, true);
    await checkState(companion, original, 0, history0, false);
    assert.deepEqual(errors, []);
    assert.deepEqual(companionErrors, []);
    console.log('Retrospective Journal: immutable sibling snapshots, undo, focus fallback, literal names and independent companion PASS', width);
  } finally {
    await page.close();
    await companion.close();
  }
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) await exercise(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
