import test from 'node:test';
import assert from 'node:assert/strict';
import { ARCHIVE_BUILDS } from './buildCatalog';
import {
  MOD_CATALOG_DB,
  normalizeModLookupKey,
  resolveModItem,
  buildSummaryToPrintData,
} from './modResolver';

test('normalizeModLookupKey strips parentheses and slash alternatives cleanly', () => {
  assert.equal(normalizeModLookupKey('Preparation (Max)'), 'preparation');
  assert.equal(normalizeModLookupKey('Brief Respite / Steel Charge'), 'brief respite');
  assert.equal(normalizeModLookupKey("Mesa's Waltz (Move in Peacemaker)"), "mesa's waltz");
});

test('all ARCHIVE_BUILDS resolve cleanly with valid WFCD CDN mod images and 8 main mods', () => {
  for (const build of ARCHIVE_BUILDS) {
    const resolved = buildSummaryToPrintData(build);
    assert.ok(resolved.auraMod.imageUrl.startsWith('https://raw.githubusercontent.com/wfcd/'));
    assert.ok(resolved.exilusMod.imageUrl.startsWith('https://raw.githubusercontent.com/wfcd/'));
    assert.equal(resolved.auraMod.isAura, true);
    assert.equal(resolved.auraMod.isExilus, false);
    assert.ok(resolved.auraMod.drain < 0, `${build.id} aura drain should be negative`);
    assert.equal(resolved.exilusMod.isExilus, true);
    assert.equal(resolved.exilusMod.isAura, false);
    assert.ok(resolved.exilusMod.drain > 0, `${build.id} exilus drain should be positive`);
    assert.equal(resolved.mainMods.length, 8, `${build.id} must resolve 8 main mods`);
    const mainNames = resolved.mainMods.map((m) => m.name);
    assert.ok(!mainNames.includes(resolved.auraMod.name), `${build.id} duplicates auraMod in mainMods`);
    for (const mod of resolved.mainMods) {
      assert.ok(mod.imageUrl.startsWith('https://raw.githubusercontent.com/wfcd/'), `${mod.name} missing WFCD image`);
      assert.ok(mod.description.length > 10, `${mod.name} missing description`);
    }
  }
});

test('all MOD_CATALOG_DB entries have bilingual English descriptions and resolve in EN', () => {
  for (const [key, entry] of Object.entries(MOD_CATALOG_DB)) {
    assert.ok(
      entry.descriptionEn && entry.descriptionEn.trim().length > 10,
      `${key} missing descriptionEn`
    );
    assert.notEqual(
      entry.descriptionEn.trim(),
      entry.description.trim(),
      `${key} EN description should differ from IT description`
    );
  }

  for (const build of ARCHIVE_BUILDS) {
    const enData = buildSummaryToPrintData(build, 'en');
    const itData = buildSummaryToPrintData(build, 'it');
    assert.notEqual(enData.auraMod.description, itData.auraMod.description);
    assert.notEqual(enData.exilusMod.description, itData.exilusMod.description);
    for (let i = 0; i < enData.mainMods.length; i++) {
      assert.notEqual(
        enData.mainMods[i].description,
        itData.mainMods[i].description,
        `${build.id} mod ${enData.mainMods[i].name} did not switch to EN`
      );
    }
  }

  const customEn = resolveModItem('Future Primed Mod', { slotIndex: 4, lang: 'en' });
  assert.ok(customEn.description.includes('Arsenal configuration'));
});

test('resolveModItem enforces Aura/Exilus mutual exclusivity and falls back safely', () => {
  const overriddenExilus = resolveModItem('Enemy Radar', { isExilus: true, slotIndex: 1 });
  assert.equal(overriddenExilus.isExilus, true);
  assert.equal(overriddenExilus.isAura, false);
  assert.equal(overriddenExilus.drain, 9);
  assert.equal(overriddenExilus.compatibility, 'WARFRAME');

  const custom = resolveModItem('Future Primed Galvanized Mod', { slotIndex: 5 });
  assert.equal(custom.name, 'Future Primed Galvanized Mod');
  assert.ok(custom.imageUrl.startsWith('https://raw.githubusercontent.com/wfcd/'));
  assert.ok(Object.keys(MOD_CATALOG_DB).length >= 40);
});
