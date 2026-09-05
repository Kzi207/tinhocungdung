import fs from 'node:fs';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const input = process.argv[2];
if (!input) throw new Error('Usage: node scripts/extract-pdf.mjs <pdf>');

const data = new Uint8Array(fs.readFileSync(input));
const pdf = await getDocument({ data, useSystemFonts: true }).promise;
const pages = [];

for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
  const page = await pdf.getPage(pageNumber);
  const content = await page.getTextContent();
  const lines = new Map();

  for (const item of content.items) {
    if (!('str' in item)) continue;
    const y = Math.round(item.transform[5] * 2) / 2;
    const line = lines.get(y) ?? [];
    line.push({ x: item.transform[4], text: item.str });
    lines.set(y, line);
  }

  const text = [...lines.entries()]
    .sort(([a], [b]) => b - a)
    .map(([, line]) => line.sort((a, b) => a.x - b.x).map((part) => part.text).join(' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
  pages.push({ page: pageNumber, text });
}

fs.writeFileSync('tmp-extracted.json', JSON.stringify({ pageCount: pdf.numPages, pages }, null, 2));
console.log(`Extracted ${pdf.numPages} pages to tmp-extracted.json`);
