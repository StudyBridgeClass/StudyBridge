const fs = require('fs');
const { PDFParse } = require('pdf-parse');
const [,, input, output] = process.argv;
if (!input || !output) { console.log('Usage: node pdf-to-text.js <input.pdf> <output.txt>'); process.exit(1); }
(async () => {
  try {
    const parser = new PDFParse({ data: fs.readFileSync(input) });
    const res = await parser.getText();
    const text = res.text || '';
    fs.writeFileSync(output, text, 'utf8');
    console.log('Wrote', output, '| chars:', text.length, '| pages:', res.total || res.numpages || '?');
  } catch (err) {
    console.error('PDF parse error:', err.message);
    process.exit(1);
  }
})();
