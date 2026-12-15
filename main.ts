// Entry for make.fun "One Spreadsheet Formula That Saves an Hour".
// Writes one formula guide (formula, example table, when-to-use, error checklist)
// to /output/entry.txt and refuses to write anything over the 1000-character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 1000;

const FORMULA =
  '=IFERROR(FILTER(A2:B500,(A2:A500<>"")*ISNA(MATCH(TRIM(A2:A500&""),TRIM(D2:D500&""),0))),"All paid")';

const entry = [
  "UNPAID-INVOICE FINDER (Excel 365 + Google Sheets, paste in F2)",
  FORMULA,
  "",
  "WHEN: month-end, 480 invoices in A:B vs 450 bank payments in D. Replaces an hour of Ctrl+F per ID: one cell spills every unpaid invoice with its amount.",
  "",
  "EXAMPLE",
  "A Invoice | B Amt | D Paid ID",
  "1001      | 250   | '1003 ' (text+space)",
  "1002      | 400   | 1001",
  "1003      | 120   |",
  "1004      | 75    |",
  "F2 returns: 1002 | 400",
  "            1004 | 75",
  "",
  "ERROR CHECKLIST",
  "- Paid ID typed as text or with a space: TRIM(...&\"\") already matches it.",
  "- #SPILL!: cells under F2:G clear.",
  "- 'All paid' but rows expected: A2:A500 and A2:B500 must end on the same row.",
  "- Blank rows: skipped by (A2:A500<>\"\").",
  "- ; locale: swap every , for ;",
].join("\n");

if (entry.length > CAP) throw new Error(`entry is ${entry.length} chars, cap ${CAP}`);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars`);
