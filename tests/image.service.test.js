const test = require('node:test');
const assert = require('node:assert');
const { createImageBuffer } = require('../modules/image/service');

test('createImageBuffer returns real PNG bytes for png format', () => {
  const image = createImageBuffer('png', 'Converzaa');

  assert.ok(Buffer.isBuffer(image.buffer));
  assert.strictEqual(image.mimeType, 'image/png');
  assert.ok(image.buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])));
});

test('createImageBuffer returns SVG markup for svg format', () => {
  const image = createImageBuffer('svg', 'Converzaa');

  assert.ok(Buffer.isBuffer(image.buffer));
  assert.strictEqual(image.mimeType, 'image/svg+xml');
  assert.match(image.buffer.toString('utf8'), /<svg/);
});
