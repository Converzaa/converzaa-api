const test = require('node:test');
const assert = require('node:assert');
const { parsePageSelection, extractPagesFromPdf, createPdfBufferFromText } = require('../modules/pdf/service');

test('parsePageSelection converts comma and range input into page numbers', () => {
  assert.deepStrictEqual(parsePageSelection('1,3-4,6'), [1, 3, 4, 6]);
  assert.deepStrictEqual(parsePageSelection([2, 5]), [2, 5]);
});

test('createPdfBufferFromText returns a PDF buffer and extractPagesFromPdf reuses it', () => {
  const sourceBuffer = createPdfBufferFromText('Page 1\nPage 2\nPage 3');
  assert.ok(Buffer.isBuffer(sourceBuffer));
  assert.ok(sourceBuffer.length > 0);

  const extractedBuffer = extractPagesFromPdf(sourceBuffer, [2, 3]);
  assert.ok(Buffer.isBuffer(extractedBuffer));
  assert.ok(extractedBuffer.length > 0);
});
