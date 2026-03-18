const fs = require('fs');
const pdfParse = require('pdf-parse');

async function main() {
  const buf = fs.readFileSync('D:/Claude/pdd-2024/pdd2024ar.pdf');
  const data = await pdfParse(buf);
  const text = data.text;
  
  // Search for paragraphs containing "cash and cash equivalents" (case-insensitive)
  const lines = text.split('\n');
  const keyword = /cash and cash equivalents|restricted cash|cash equivalents/i;
  
  const results = [];
  for (let i = 0; i < lines.length; i++) {
    if (keyword.test(lines[i])) {
      // Grab context: 2 lines before, the line, and 5 lines after
      const start = Math.max(0, i - 2);
      const end = Math.min(lines.length - 1, i + 8);
      let block = '';
      for (let j = start; j <= end; j++) {
        block += lines[j] + '\n';
      }
      results.push({ lineNum: i, block });
    }
  }
  
  console.log(`Total pages: ${data.numpages}`);
  console.log(`Found ${results.length} matches\n`);
  
  // Deduplicate overlapping blocks
  let lastEnd = -1;
  for (const r of results) {
    if (r.lineNum <= lastEnd) continue;
    console.log(`--- Line ${r.lineNum} ---`);
    console.log(r.block);
    lastEnd = r.lineNum + 8;
  }
}

main().catch(console.error);
