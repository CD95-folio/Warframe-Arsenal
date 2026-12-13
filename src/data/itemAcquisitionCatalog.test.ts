import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveItemKnowledge,
  type InspectorItemPayload,
  type ItemKnowledge,
} from './itemAcquisitionCatalog';
import {
  getLocalizedBudgetMods,
  getLocalizedCompanionData,
  getLocalizedGear,
  getLocalizedParazonMods,
  getLocalizedSpyNodes,
  getLocalizedTitaniaConfigs,
  getLocalizedWeaponMods,
} from '../i18n/warframeDataEn';
import { ARCHIVE_BUILDS } from '../utils/buildCatalog';
import { MOD_CATALOG_DB } from '../utils/modResolver';

function assertKnowledgeValid(k: ItemKnowledge, label: string) {
  assert.ok(k.id.trim().length > 0, `${label}: empty id`);
  assert.ok(k.title.trim().length > 0, `${label}: empty title`);
  assert.ok(k.categoryBadge.trim().length > 0, `${label}: empty categoryBadge`);
  assert.ok(k.whatItDoes.trim().length > 0, `${label}: empty whatItDoes`);
  assert.ok(k.tacticalRole.trim().length > 0, `${label}: empty tacticalRole`);
  assert.ok(Array.isArray(k.whereToGet) && k.whereToGet.length >= 1, `${label}: empty whereToGet`);
  for (const src of k.whereToGet) {
    assert.ok(src.trim().length > 0, `${label}: empty bullet in whereToGet`);
  }
  assert.ok(k.marketValue.trim().length > 0, `${label}: empty marketValue`);
}

function assertBilingualPair(payloadIt: InspectorItemPayload, payloadEn: InspectorItemPayload, label: string, checkDistinct = true) {
  const it = resolveItemKnowledge(payloadIt, 'it');
  const en = resolveItemKnowledge(payloadEn, 'en');
  assertKnowledgeValid(it, `${label} [IT]`);
  assertKnowledgeValid(en, `${label} [EN]`);
  if (checkDistinct) {
    const anyLocalizedDiff =
      it.tacticalRole !== en.tacticalRole ||
      it.whereToGet.join('|') !== en.whereToGet.join('|') ||
      it.whatItDoes !== en.whatItDoes;
    assert.ok(anyLocalizedDiff, `${label}: expected IT and EN outputs to differ`);
  }
  return { it, en };
}

test('resolveItemKnowledge resolves all Titania, Weapon, MOA, Parazon, and Budget mods in IT and EN', () => {
  const cfgsIt = getLocalizedTitaniaConfigs('it');
  const cfgsEn = getLocalizedTitaniaConfigs('en');

  for (let i = 0; i < cfgsIt.length; i++) {
    const cIt = cfgsIt[i];
    const cEn = cfgsEn[i];

    assertBilingualPair({ kind: 'mod', mod: cIt.aura }, { kind: 'mod', mod: cEn.aura }, `${cIt.id}.aura`);
    assertBilingualPair({ kind: 'mod', mod: cIt.exilus }, { kind: 'mod', mod: cEn.exilus }, `${cIt.id}.exilus`);

    for (let m = 0; m < cIt.mainMods.length; m++) {
      assertBilingualPair(
        { kind: 'mod', mod: cIt.mainMods[m] },
        { kind: 'mod', mod: cEn.mainMods[m] },
        `${cIt.id}.main[${m}](${cIt.mainMods[m].name})`
      );
    }

    for (let a = 0; a < cIt.arcanes.length; a++) {
      assertBilingualPair(
        { kind: 'arcane', arcane: cIt.arcanes[a] },
        { kind: 'arcane', arcane: cEn.arcanes[a] },
        `${cIt.id}.arcane(${cIt.arcanes[a].name})`
      );
    }
  }

  const budgetIt = getLocalizedBudgetMods('it');
  const budgetEn = getLocalizedBudgetMods('en');
  for (let i = 0; i < budgetIt.length; i++) {
    assertBilingualPair(
      { kind: 'mod', mod: budgetIt[i] },
      { kind: 'mod', mod: budgetEn[i] },
      `budget[${i}](${budgetIt[i].name})`
    );
  }

  const weaponIt = getLocalizedWeaponMods('it');
  const weaponEn = getLocalizedWeaponMods('en');
  assertBilingualPair({ kind: 'mod', mod: weaponIt.stance }, { kind: 'mod', mod: weaponEn.stance }, 'weapon.stance');
  for (let i = 0; i < weaponIt.videoMods.length; i++) {
    assertBilingualPair(
      { kind: 'mod', mod: weaponIt.videoMods[i] },
      { kind: 'mod', mod: weaponEn.videoMods[i] },
      `weapon.video[${i}](${weaponIt.videoMods[i].name})`
    );
  }
  for (let i = 0; i < weaponIt.optionalUpgrades.length; i++) {
    assertBilingualPair(
      { kind: 'mod', mod: weaponIt.optionalUpgrades[i] },
      { kind: 'mod', mod: weaponEn.optionalUpgrades[i] },
      `weapon.opt[${i}](${weaponIt.optionalUpgrades[i].name})`
    );
  }

  const compIt = getLocalizedCompanionData('it');
  const compEn = getLocalizedCompanionData('en');
  for (let i = 0; i < compIt.videoMods.length; i++) {
    assertBilingualPair(
      { kind: 'mod', mod: compIt.videoMods[i] },
      { kind: 'mod', mod: compEn.videoMods[i] },
      `moa.video[${i}](${compIt.videoMods[i].name})`
    );
  }
  for (let i = 0; i < compIt.optionalUpgrades.length; i++) {
    assertBilingualPair(
      { kind: 'mod', mod: compIt.optionalUpgrades[i] },
      { kind: 'mod', mod: compEn.optionalUpgrades[i] },
      `moa.opt[${i}](${compIt.optionalUpgrades[i].name})`
    );
  }

  const parazonIt = getLocalizedParazonMods('it');
  const parazonEn = getLocalizedParazonMods('en');
  for (let i = 0; i < parazonIt.videoMods.length; i++) {
    assertBilingualPair(
      { kind: 'mod', mod: parazonIt.videoMods[i] },
      { kind: 'mod', mod: parazonEn.videoMods[i] },
      `parazon.video[${i}](${parazonIt.videoMods[i].name})`
    );
  }
  for (let i = 0; i < parazonIt.optionalUpgrades.length; i++) {
    assertBilingualPair(
      { kind: 'mod', mod: parazonIt.optionalUpgrades[i] },
      { kind: 'mod', mod: parazonEn.optionalUpgrades[i] },
      `parazon.opt[${i}](${parazonIt.optionalUpgrades[i].name})`
    );
  }
});

test('resolveItemKnowledge resolves all Equipment headers, Gear items, Spy drops, Catalog keyMods, and MOD_CATALOG_DB entries', () => {
  const equipmentIds: Array<'titania-prime' | 'twin-basolk' | 'moa-oloro' | 'parazon'> = [
    'titania-prime',
    'twin-basolk',
    'moa-oloro',
    'parazon',
  ];
  for (const id of equipmentIds) {
    assertBilingualPair({ kind: 'equipment', id }, { kind: 'equipment', id }, `equipment(${id})`);
  }

  const gearIt = getLocalizedGear('it');
  const gearEn = getLocalizedGear('en');
  for (let i = 0; i < gearIt.length; i++) {
    assertBilingualPair(
      { kind: 'gear', gear: gearIt[i] },
      { kind: 'gear', gear: gearEn[i] },
      `gear[${i}](${gearIt[i].name})`
    );
  }

  const spyIt = getLocalizedSpyNodes('it');
  const spyEn = getLocalizedSpyNodes('en');
  for (let n = 0; n < spyIt.length; n++) {
    const nodeIt = spyIt[n];
    const nodeEn = spyEn[n];
    for (let r = 0; r < nodeIt.rotations.length; r++) {
      const rotIt = nodeIt.rotations[r];
      const rotEn = nodeEn.rotations[r];
      for (let d = 0; d < rotIt.keyRewards.length; d++) {
        const dropIt = rotIt.keyRewards[d];
        const dropEn = rotEn.keyRewards[d];
        assertBilingualPair(
          {
            kind: 'drop',
            itemName: dropIt.item,
            rarity: dropIt.rarity,
            chance: dropIt.chance,
            medianPlat: dropIt.medianPlat,
            platRange: dropIt.platRange,
            nodeContext: `${nodeIt.nodeName} (${nodeIt.planet}) - Rot. ${rotIt.rotation}`,
            notes: dropIt.notes,
          },
          {
            kind: 'drop',
            itemName: dropEn.item,
            rarity: dropEn.rarity,
            chance: dropEn.chance,
            medianPlat: dropEn.medianPlat,
            platRange: dropEn.platRange,
            nodeContext: `${nodeEn.nodeName} (${nodeEn.planet}) - Rot. ${rotEn.rotation}`,
            notes: dropEn.notes,
          },
          `spyDrop(${nodeIt.nodeName}:${rotIt.rotation}:${dropIt.item})`,
          false
        );
      }
    }
  }

  for (const build of ARCHIVE_BUILDS) {
    for (const modName of build.keyMods) {
      assertBilingualPair(
        { kind: 'mod-name', modName },
        { kind: 'mod-name', modName },
        `archive(${build.id}:${modName})`
      );
    }
  }

  for (const key of Object.keys(MOD_CATALOG_DB)) {
    const entry = MOD_CATALOG_DB[key];
    assertBilingualPair(
      { kind: 'mod-name', modName: entry.name },
      { kind: 'mod-name', modName: entry.name },
      `catalogMod(${entry.name})`
    );
  }
});
