const escapePdfText = (text) => String(text).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

const parsePageSelection = (value) => {
  if (Array.isArray(value)) {
    return value
      .filter((item) => Number.isInteger(Number(item)) && Number(item) > 0)
      .map((item) => Number(item));
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return [1];

    const pages = [];
    trimmed.split(',').forEach((segment) => {
      const range = segment.trim();
      if (!range) return;

      if (range.includes('-')) {
        const [startRaw, endRaw] = range.split('-');
        const start = Number(startRaw);
        const end = Number(endRaw);

        if (Number.isInteger(start) && Number.isInteger(end) && start > 0 && end >= start) {
          for (let page = start; page <= end; page += 1) {
            pages.push(page);
          }
        }
      } else {
        const page = Number(range);
        if (Number.isInteger(page) && page > 0) {
          pages.push(page);
        }
      }
    });

    return pages;
  }

  return [1];
};

const parseMetaFromPdf = (buffer) => {
  const text = buffer.toString('utf8');
  const match = text.match(/%CONVERZAA-META:([A-Za-z0-9+/=]+)\s*/);

  if (!match) {
    return { pages: ['Converzaa PDF sample'] };
  }

  try {
    const json = Buffer.from(match[1], 'base64').toString('utf8');
    const parsed = JSON.parse(json);
    return { pages: Array.isArray(parsed.pages) ? parsed.pages : ['Converzaa PDF sample'] };
  } catch (error) {
    return { pages: ['Converzaa PDF sample'] };
  }
};

const buildPdfBuffer = (pages) => {
  const safePages = Array.isArray(pages) && pages.length > 0 ? pages : ['Converzaa PDF sample'];
  const meta = Buffer.from(JSON.stringify({ pages: safePages })).toString('base64');

  const pageObjects = [];
  const contentObjects = [];
  const pageObjectNumbers = [];
  const contentObjectNumbers = [];
  const fontObjectNumber = 3 + safePages.length * 2;

  pageObjects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  pageObjects.push('2 0 obj\n<< /Type /Pages /Kids [');

  safePages.forEach((pageText, index) => {
    const pageObjectNumber = 3 + index;
    const contentObjectNumber = 3 + safePages.length + index;
    pageObjectNumbers.push(pageObjectNumber);
    contentObjectNumbers.push(contentObjectNumber);
    pageObjects.push(`${pageObjectNumber} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentObjectNumber} 0 R /Resources << /Font << /F1 ${fontObjectNumber} 0 R >> >> >>\nendobj\n`);
    const escapedText = escapePdfText(pageText);
    const stream = `BT /F1 12 Tf 50 740 Td (${escapedText}) Tj ET`;
    contentObjects.push(`${contentObjectNumber} 0 obj\n<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream\nendobj\n`);
  });

  pageObjects[1] += `${pageObjectNumbers.map((number) => `${number} 0 R`).join(' ')}] /Count ${safePages.length} >>\nendobj\n`;
  pageObjects.push(`${fontObjectNumber} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`);

  const objectBodies = [pageObjects[0], pageObjects[1], ...pageObjects.slice(2), ...contentObjects];
  const chunks = ['%PDF-1.4\n', `%CONVERZAA-META:${meta}\n`];
  const offsets = [];
  objectBodies.forEach((body) => {
    offsets.push(Buffer.byteLength(chunks.join(''), 'utf8'));
    chunks.push(body);
  });

  const xrefStart = Buffer.byteLength(chunks.join(''), 'utf8');
  const xref = ['xref\n0 ' + (objectBodies.length + 1) + '\n', '0000000000 65535 f \n', ...offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`)];
  const trailer = `trailer\n<< /Size ${objectBodies.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from(`${chunks.join('')}${xref.join('')}${trailer}`, 'utf8');
};

const createPdfBufferFromText = (text) => buildPdfBuffer([String(text)]);

const getPagesFromPdfBuffer = (buffer) => parseMetaFromPdf(buffer).pages;

const extractPagesFromPdf = (buffer, selection) => {
  const pages = getPagesFromPdfBuffer(buffer);
  const selected = parsePageSelection(selection);
  const normalizedSelection = selected.length > 0 ? selected : [1];
  const picked = normalizedSelection
    .map((page) => pages[page - 1])
    .filter(Boolean);

  return buildPdfBuffer(picked.length > 0 ? picked : [pages[0] || 'Converzaa PDF sample']);
};

const compressPdf = (buffer) => {
  const pages = getPagesFromPdfBuffer(buffer);
  return buildPdfBuffer(pages);
};

const mergePdfDocuments = (documents) => {
  const pages = documents.flatMap((document) => getPagesFromPdfBuffer(document));
  return buildPdfBuffer(pages);
};

const reorderPdfPages = (buffer, order) => {
  const pages = getPagesFromPdfBuffer(buffer);
  const normalizedOrder = parsePageSelection(order);
  const reordered = normalizedOrder.length > 0
    ? normalizedOrder.map((index) => pages[index - 1]).filter(Boolean)
    : pages;

  return buildPdfBuffer(reordered);
};

const splitPdfBySelection = (buffer, selection) => {
  const pages = getPagesFromPdfBuffer(buffer);
  const selected = parsePageSelection(selection);
  const normalizedSelection = selected.length > 0 ? selected : [1];

  return normalizedSelection.map((page) => buildPdfBuffer([pages[page - 1] || pages[0] || 'Converzaa PDF sample']));
};

module.exports = {
  parsePageSelection,
  createPdfBufferFromText,
  getPagesFromPdfBuffer,
  extractPagesFromPdf,
  compressPdf,
  mergePdfDocuments,
  reorderPdfPages,
  splitPdfBySelection,
};
