const fs = require('fs');
const pdfParse = require('pdf-parse');

async function main() {
  const buf = fs.readFileSync('D:/Claude/pdd-2024/pdd2024ar.pdf');
  const data = await pdfParse(buf);
  const text = data.text;
  const lines = text.split('\n');
  
  // Extract Note 2(f) and 2(g) area - the definitions
  console.log("=== 1. 附注定义部分 (Note 2(f) & 2(g)) ===\n");
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('(f)Cash and cash equivalents') || lines[i].includes('(f) Cash and cash equivalents')) {
      for (let j = i; j < Math.min(i + 12, lines.length); j++) {
        console.log(lines[j]);
      }
      break;
    }
  }

  // Extract fair value hierarchy for cash equivalents (money market funds)
  console.log("\n=== 2. 现金等价物公允价值明细 (Fair Value) ===\n");
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('Cash equivalents:') && !lines[i].includes('restricted')) {
      const start = Math.max(0, i - 2);
      const end = Math.min(i + 6, lines.length);
      for (let j = start; j <= end; j++) {
        console.log(lines[j]);
      }
      console.log('');
    }
  }

  // Extract reconciliation of cash
  console.log("\n=== 3. 现金及受限现金对账 (Reconciliation) ===\n");
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('Reconciliation of cash, cash equivalents and restricted cash')) {
      for (let j = i; j < Math.min(i + 10, lines.length); j++) {
        console.log(lines[j]);
      }
      console.log('');
    }
  }

  // Extract balance sheet cash line items
  console.log("\n=== 4. 资产负债表现金项目 ===\n");
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('Cash and cash equivalents') && lines[i].match(/\d{3,}/)) {
      const start = Math.max(0, i - 1);
      const end = Math.min(i + 3, lines.length);
      for (let j = start; j <= end; j++) {
        console.log(lines[j]);
      }
      console.log('');
    }
  }
  
  // As of Dec 31 2024 cash details from MD&A
  console.log("\n=== 5. MD&A中的现金描述 ===\n");
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('our cash and cash equivalents were RMB') || 
        lines[i].includes('cash and cash equivalents primarily consist')) {
      const start = Math.max(0, i - 1);
      const end = Math.min(i + 5, lines.length);
      for (let j = start; j <= end; j++) {
        console.log(lines[j]);
      }
      console.log('');
    }
  }
}

main().catch(console.error);
