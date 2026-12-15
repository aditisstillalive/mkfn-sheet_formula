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
  "WHEN: month-end, invoices in A:B vs bank payments in D. 480 IDs x 8 s of Ctrl+F = 64 min; one cell lists every unpaid invoice and its amount, live.",
  "",
  "EXAMPLE (D2 is the text \"1003 \", trailing space)",
  "A Inv | B Amt | D Paid || F:G result",
  "1001  | 250   | 1003   || 1002 | 400",
  "1002  | 400   | 1001   || 1004 | 75",
  "1003  | 120   |        ||",
  "1004  | 75    |        ||",
  "",
  "ERROR CHECKLIST",
  "- ID as text or with spaces: TRIM(...&\"\") already matches it.",
  "- Bank IDs still unmatched (CHAR(160) space): use TRIM(SUBSTITUTE(D2:D500,CHAR(160),\"\")&\"\").",
  "- #SPILL! / #REF!: clear F2:G500.",
  "- \"All paid\" but rows expected: IFERROR hides any error, e.g. a size mismatch; A2:A500, A2:B500 same height.",
  "- Blank rows: skipped by (A2:A500<>\"\").",
  "- #NAME?: Excel 2019 lacks FILTER; non-English Excel translates names; \";\" locales swap \",\" for \";\".",
].join("\n");

if (entry.length > CAP) throw new Error(`entry is ${entry.length} chars, cap ${CAP}`);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars`);
