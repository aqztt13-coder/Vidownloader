import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectPlatformFromUrl,
  validateVideoUrl,
  sanitizeDownloadFilename,
  SUPPORTED_PLATFORMS,
} from './urlParser';

test('detectPlatformFromUrl identifies all supported social platforms', () => {
  assert.equal(detectPlatformFromUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'youtube');
  assert.equal(detectPlatformFromUrl('https://youtu.be/dQw4w9WgXcQ'), 'youtube');
  assert.equal(detectPlatformFromUrl('https://www.tiktok.com/@user/video/123456'), 'tiktok');
  assert.equal(detectPlatformFromUrl('https://vm.tiktok.com/ZM6abc123/'), 'tiktok');
  assert.equal(detectPlatformFromUrl('https://www.instagram.com/reel/C9xK2mQpL8z/'), 'instagram');
  assert.equal(detectPlatformFromUrl('https://fb.watch/abc123/'), 'facebook');
  assert.equal(detectPlatformFromUrl('https://x.com/user/status/123456789'), 'twitter');
  assert.equal(detectPlatformFromUrl('https://twitter.com/user/status/123456789'), 'twitter');
  assert.equal(detectPlatformFromUrl('https://www.pinterest.com/pin/928471029384/'), 'pinterest');
  assert.equal(detectPlatformFromUrl('https://www.snapchat.com/spotlight/W7_EDlXWTB'), 'snapchat');
  assert.equal(detectPlatformFromUrl('https://www.reddit.com/r/tech/comments/1abc/video/'), 'reddit');
  assert.equal(detectPlatformFromUrl('https://vimeo.com/76979871'), 'vimeo');
});

test('detectPlatformFromUrl returns null for unsupported or empty inputs', () => {
  assert.equal(detectPlatformFromUrl(''), null);
  assert.equal(detectPlatformFromUrl('not a url'), null);
  assert.equal(detectPlatformFromUrl('https://example.com/video.mp4'), null);
});

test('validateVideoUrl returns friendly Arabic errors for empty, malformed, and unsupported URLs', () => {
  const emptyRes = validateVideoUrl('   ');
  assert.equal(emptyRes.isValid, false);
  assert.ok(emptyRes.errorMessage && emptyRes.errorMessage.includes('يرجى'));

  const invalidRes = validateVideoUrl('not-a-valid-link');
  assert.equal(invalidRes.isValid, false);
  assert.ok(invalidRes.errorMessage && invalidRes.errorMessage.includes('غير صالح'));

  const unsupportedRes = validateVideoUrl('https://unknown-site.org/watch/1');
  assert.equal(unsupportedRes.isValid, false);
  assert.ok(unsupportedRes.errorMessage && unsupportedRes.errorMessage.includes('غير مدعومة'));
});

test('validateVideoUrl normalizes bare domain URLs and validates supported platforms', () => {
  const res = validateVideoUrl('youtube.com/watch?v=aqz-KE-bpKQ');
  assert.equal(res.isValid, true);
  assert.equal(res.platform, 'youtube');
  assert.equal(res.normalizedUrl, 'https://youtube.com/watch?v=aqz-KE-bpKQ');
  assert.equal(res.errorMessage, null);
});

test('every supported platform sampleUrl passes validateVideoUrl', () => {
  for (const platform of SUPPORTED_PLATFORMS) {
    const res = validateVideoUrl(platform.sampleUrl);
    assert.equal(res.isValid, true, `Sample URL failed for ${platform.id}`);
    assert.equal(res.platform, platform.id);
  }
});

test('sanitizeDownloadFilename strips illegal filename characters', () => {
  const file = sanitizeDownloadFilename('تجربة: فيديو / رائع؟ *2026*', '1080p Full HD', 'MP4');
  assert.equal(file, 'تجربة_فيديو_رائع_2026_1080pFullHD.mp4');
});
