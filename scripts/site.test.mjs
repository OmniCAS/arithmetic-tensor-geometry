import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {setLang, localizedData} from '../web/i18n.js';
import {bookModel, homeHTML, algorithmPageHTML, articlePageHTML} from '../web/book.js';
import {labPageHTML} from '../web/lab.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = JSON.parse(await fs.readFile(path.join(root, 'dist/data.json'), 'utf8'));

test('Arithmetic Tensor Geometry site renders all chapters, concrete SVG diagrams, stated Lean cards, and 3-mode lab in ZH & EN', () => {
  for (const lang of ['zh', 'en']) {
    setLang(lang, {persist: false, emit: false});
    const d = localizedData(raw, lang);
    const model = bookModel(d);

    assert.ok(homeHTML(model, d).includes('9/4'));

    const mwPage = algorithmPageHTML(model, d, 'mean-width-pricing');
    assert.ok(mwPage.html.includes('9/4 = 2.25'), 'should render CAT(0) tripod geometry SVG');
    assert.ok(mwPage.html.includes('id="lean-card"'), 'mean-width-pricing links tripod_ratio_reference');

    const adPage = algorithmPageHTML(model, d, 'adelic-smith-comparison');
    assert.ok(adPage.html.includes('1.8212'), 'should render concrete Smith rank-drop SVG');
    assert.ok(!adPage.html.includes('id="lean-card"'), 'adelic-smith-comparison omits optional Lean card');

    const shPage = algorithmPageHTML(model, d, 'spectral-height-beal');
    assert.ok(shPage.html.includes('4.14'), 'should render Fontaine A_inf two-layer SVG');
    assert.ok(shPage.html.includes('id="lean-card"'), 'spectral-height-beal links beal_conjecture_reference');

    for (const artId of ['genealogy', 'euclidean-cat0', 'adelic-comparison', 'number-theory-bridges', 'verification-audit']) {
      assert.ok(articlePageHTML(model, d, artId), `missing ${lang} article ${artId}`);
    }

    assert.ok(labPageHTML(new URLSearchParams('preset=mean-width')).includes('atg-lab-form'));
    assert.ok(labPageHTML(new URLSearchParams('preset=adelic')).includes('lab-fields-adelic'));
    assert.ok(labPageHTML(new URLSearchParams('preset=spectral-height')).includes('lab-fields-height'));
  }
  setLang('zh', {persist: false, emit: false});
});

test('Local Lean manifest stays honest (no falsely certified items) and topbar keeps direct GitHub link', async () => {
  const form = JSON.parse(await fs.readFile(path.join(root, 'lean/docs/formalization.json'), 'utf8'));
  assert.equal(form.summary.certified, 0);
  assert.equal(form.summary.proved, 0);
  assert.equal(form.summary.stated, 2);

  const html = await fs.readFile(path.join(root, 'dist/index.html'), 'utf8');
  assert.ok(html.includes('id="github"') && html.includes('id="lang"') && !html.includes('#/code'));
});
