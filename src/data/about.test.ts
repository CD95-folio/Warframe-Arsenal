import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUTHOR_PORTFOLIO_URL,
  PRIVACY_CONTACT,
  EXTERNAL_PRIVACY_LINKS,
} from './about';

test('about & privacy contact metadata match verified author constants', () => {
  assert.equal(AUTHOR_PORTFOLIO_URL, 'https://cd95-folio.github.io/');
  assert.equal(PRIVACY_CONTACT, 'daniele.celestino.1995@gmail.com');
  assert.ok(EXTERNAL_PRIVACY_LINKS.github.startsWith('https://docs.github.com/'));
  assert.ok(EXTERNAL_PRIVACY_LINKS.google.startsWith('https://policies.google.com/'));
});
