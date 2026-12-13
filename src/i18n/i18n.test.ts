import test from 'node:test';
import assert from 'node:assert/strict';
import {
  appendLangToUrl,
  detectInitialLanguage,
  parseLangFromHash,
} from './langUtils';
import {
  ARCHIVE_BUILDS,
  getCategoryLabel,
  getLocalizedBuild,
  parseBuildIdFromHash,
} from '../utils/buildCatalog';
import {
  getLocalizedBudgetMods,
  getLocalizedCompanionData,
  getLocalizedGear,
  getLocalizedGlassMechanics,
  getLocalizedParazonMods,
  getLocalizedSpyNodes,
  getLocalizedTechnicalExplanations,
  getLocalizedTitaniaConfigs,
  getLocalizedWeaponMods,
} from './warframeDataEn';

test('parseLangFromHash extracts valid lang parameter cleanly', () => {
  assert.equal(parseLangFromHash('#/home?build=khora-loot&lang=en'), 'en');
  assert.equal(parseLangFromHash('#/build?lang=it'), 'it');
  assert.equal(parseLangFromHash('#/home?lang=EN'), 'en');
  assert.equal(parseLangFromHash('#/home?build=khora-loot'), null);
  assert.equal(parseLangFromHash('#/home?lang=fr'), null);
});

test('detectInitialLanguage respects priority: URL hash > savedLang > navigatorLang', () => {
  // URL wins over everything
  assert.equal(
    detectInitialLanguage({
      hash: '#/build?lang=en',
      savedLang: 'it',
      navigatorLang: 'it-IT',
    }),
    'en'
  );
  assert.equal(
    detectInitialLanguage({
      hash: '#/home?lang=it',
      savedLang: 'en',
      navigatorLang: 'en-US',
    }),
    'it'
  );

  // savedLang wins over navigatorLang
  assert.equal(
    detectInitialLanguage({
      hash: '#/home',
      savedLang: 'en',
      navigatorLang: 'it-IT',
    }),
    'en'
  );

  // navigatorLang auto-detect: IT -> it, non-IT -> en
  assert.equal(
    detectInitialLanguage({
      hash: '#/home',
      savedLang: null,
      navigatorLang: 'it-IT',
    }),
    'it'
  );
  assert.equal(
    detectInitialLanguage({
      hash: '#/home',
      savedLang: null,
      navigatorLang: 'en-US',
    }),
    'en'
  );
  assert.equal(
    detectInitialLanguage({
      hash: '#/home',
      savedLang: null,
      navigatorLang: 'ja-JP',
    }),
    'en'
  );
});

test('appendLangToUrl preserves hash routing and build deep-link query params', () => {
  const enBuildUrl = appendLangToUrl('https://example.com/#/build', 'en');
  assert.equal(enBuildUrl, 'https://example.com/#/build?lang=en');
  assert.equal(parseLangFromHash(enBuildUrl.slice(enBuildUrl.indexOf('#'))), 'en');

  const enKhoraUrl = appendLangToUrl('https://example.com/#/home?build=khora-loot', 'en');
  assert.equal(enKhoraUrl, 'https://example.com/#/home?build=khora-loot&lang=en');
  const hashPart = enKhoraUrl.slice(enKhoraUrl.indexOf('#'));
  assert.equal(parseBuildIdFromHash(hashPart), 'khora-loot');
  assert.equal(parseLangFromHash(hashPart), 'en');

  assert.equal(
    appendLangToUrl('https://example.com/#/home?build=khora-loot', 'it'),
    'https://example.com/#/home?build=khora-loot'
  );
});

test('all ARCHIVE_BUILDS and categories localize cleanly in English', () => {
  assert.equal(getCategoryLabel('Tutte', 'en'), 'All');
  assert.equal(getCategoryLabel('Spionaggi Speedrun', 'en'), 'Spy Speedrun');
  assert.equal(getCategoryLabel('Farm Platini & Risorse', 'en'), 'Platinum & Resource Farm');

  for (const build of ARCHIVE_BUILDS) {
    const enBuild = getLocalizedBuild(build, 'en');
    assert.notEqual(enBuild.description, build.description, `${build.id} EN description missing`);
    assert.notEqual(enBuild.whyItWorks, build.whyItWorks, `${build.id} EN whyItWorks missing`);
    assert.notEqual(enBuild.extraNotes, build.extraNotes, `${build.id} EN extraNotes missing`);
    assert.equal(enBuild.howItWorks.length, build.howItWorks.length);
  }
});

import {
  TRANSLATIONS,
  TRANSLATIONS_EN,
  TRANSLATIONS_IT,
  translate,
  type TranslationKey,
} from './translations';

test('warframeDataEn getters localize Titania configs, weapons, MOA, Parazon, gear, mechanics, spy nodes, and technical explanations', () => {
  const cfgsEn = getLocalizedTitaniaConfigs('en');
  const cfgsIt = getLocalizedTitaniaConfigs('it');
  assert.equal(cfgsEn.length, cfgsIt.length);
  assert.notEqual(cfgsEn[0].notes, cfgsIt[0].notes);
  assert.notEqual(cfgsEn[0].aura.description, cfgsIt[0].aura.description);

  assert.notEqual(getLocalizedBudgetMods('en')[0].description, getLocalizedBudgetMods('it')[0].description);
  assert.notEqual(getLocalizedWeaponMods('en').stance.description, getLocalizedWeaponMods('it').stance.description);
  assert.notEqual(getLocalizedCompanionData('en').parts.modelRole, getLocalizedCompanionData('it').parts.modelRole);
  assert.notEqual(getLocalizedParazonMods('en').videoMods[0].description, getLocalizedParazonMods('it').videoMods[0].description);
  assert.notEqual(getLocalizedGear('en')[0].utilityEffect, getLocalizedGear('it')[0].utilityEffect);
  assert.notEqual(getLocalizedGlassMechanics('en')[0].title, getLocalizedGlassMechanics('it')[0].title);
  assert.notEqual(getLocalizedSpyNodes('en')[0].whyThisRotation, getLocalizedSpyNodes('it')[0].whyThisRotation);
  assert.notEqual(
    getLocalizedTechnicalExplanations('en')[0].summaryTwoLines,
    getLocalizedTechnicalExplanations('it')[0].summaryTwoLines
  );
});

test('TRANSLATIONS_IT and TRANSLATIONS_EN have identical keys, zero empty strings, and distinct localized copy', () => {
  const itKeys = Object.keys(TRANSLATIONS_IT).sort();
  const enKeys = Object.keys(TRANSLATIONS_EN).sort();
  assert.deepEqual(enKeys, itKeys);
  assert.ok(itKeys.length >= 150, `Expected comprehensive UI dictionary, found ${itKeys.length} keys`);

  for (const key of itKeys as TranslationKey[]) {
    const itVal = TRANSLATIONS.it[key];
    const enVal = TRANSLATIONS.en[key];
    assert.ok(typeof itVal === 'string' && itVal.trim().length > 0, `Empty IT translation for key "${key}"`);
    assert.ok(typeof enVal === 'string' && enVal.trim().length > 0, `Empty EN translation for key "${key}"`);
    assert.equal(translate(key, 'it'), itVal);
    assert.equal(translate(key, 'en'), enVal);
  }
});
