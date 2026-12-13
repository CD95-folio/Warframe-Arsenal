import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractYouTubeVideoId,
  formatVideoDisplayUrl,
  getYouTubeThumbnailUrl,
  isYouTubeUrl,
} from './videoUtils';

test('extractYouTubeVideoId parses standard watch, youtu.be, shorts, and embed URLs', () => {
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/watch?v=cB1pb-rg-Iw'), 'cB1pb-rg-Iw');
  assert.equal(extractYouTubeVideoId('https://youtu.be/cB1pb-rg-Iw?t=42'), 'cB1pb-rg-Iw');
  assert.equal(extractYouTubeVideoId('https://youtube.com/shorts/cB1pb-rg-Iw'), 'cB1pb-rg-Iw');
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/embed/cB1pb-rg-Iw'), 'cB1pb-rg-Iw');
  assert.equal(extractYouTubeVideoId('youtube.com/watch?v=cB1pb-rg-Iw'), 'cB1pb-rg-Iw');
  assert.equal(extractYouTubeVideoId('https://overframe.gg/build/12345'), null);
  assert.equal(extractYouTubeVideoId(undefined), null);
});

test('getYouTubeThumbnailUrl returns verified i.ytimg.com thumbnail for 11-char IDs and null otherwise', () => {
  assert.equal(
    getYouTubeThumbnailUrl('https://www.youtube.com/watch?v=cB1pb-rg-Iw'),
    'https://i.ytimg.com/vi/cB1pb-rg-Iw/hqdefault.jpg'
  );
  assert.equal(
    getYouTubeThumbnailUrl('https://youtube.com/watch?v=example-khora-sp-0forma'),
    null
  );
  assert.equal(isYouTubeUrl('https://www.youtube.com/watch?v=cB1pb-rg-Iw'), true);
  assert.equal(isYouTubeUrl('https://overframe.gg/build/1'), false);
  assert.equal(
    formatVideoDisplayUrl('https://www.youtube.com/watch?v=cB1pb-rg-Iw'),
    'youtube.com/watch?v=cB1pb-rg-Iw'
  );
});
