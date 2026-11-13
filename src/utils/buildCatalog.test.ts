import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARCHIVE_BUILDS,
  filterBuilds,
  getBuildExactUrl,
  parseBuildIdFromHash,
} from './buildCatalog';

test('ARCHIVE_BUILDS contains required guide fields for PDF export', () => {
  assert.ok(ARCHIVE_BUILDS.length >= 6);
  for (const build of ARCHIVE_BUILDS) {
    assert.ok(build.id.length > 0, 'Build must have id');
    assert.ok(build.whyItWorks.length > 20, `${build.id} missing whyItWorks`);
    assert.ok(build.howItWorks.length >= 3, `${build.id} missing howItWorks steps`);
    assert.ok(build.extraNotes.length > 10, `${build.id} missing extraNotes`);
    assert.ok(build.keyMods.length >= 5, `${build.id} should list key mods`);
  }
});

test('filterBuilds filters by category, forma count, and search query', () => {
  const onlyKhora = filterBuilds(ARCHIVE_BUILDS, {
    searchQuery: 'Khora',
    category: 'Tutte',
    forma: 'Tutti',
  });
  assert.equal(onlyKhora.length, 1);
  assert.equal(onlyKhora[0].id, 'khora-loot');

  const zeroForma = filterBuilds(ARCHIVE_BUILDS, {
    searchQuery: '',
    category: 'Tutte',
    forma: '0',
  });
  assert.ok(zeroForma.every((b) => b.formaCount === 0));
  assert.ok(zeroForma.some((b) => b.id === 'khora-loot'));
  assert.ok(zeroForma.some((b) => b.id === 'wukong-rusher'));

  const helminthMatch = filterBuilds(ARCHIVE_BUILDS, {
    searchQuery: "Master's Summons",
    category: 'Tutte',
    forma: 'Tutti',
  });
  assert.equal(helminthMatch.length, 1);
  assert.equal(helminthMatch[0].id, 'titania-spy');
});

test('getBuildExactUrl and parseBuildIdFromHash round-trip cleanly', () => {
  const titaniaUrl = getBuildExactUrl('titania-spy', 'https://example.com', '/');
  assert.equal(titaniaUrl, 'https://example.com/#/build');

  const khoraUrl = getBuildExactUrl('khora-loot', 'https://example.com', '/');
  assert.equal(khoraUrl, 'https://example.com/#/home?build=khora-loot');

  const hashPart = khoraUrl.slice(khoraUrl.indexOf('#'));
  assert.equal(parseBuildIdFromHash(hashPart), 'khora-loot');
  assert.equal(parseBuildIdFromHash('#/home'), null);
});
