# mkfn-sheet_formula

[![bounty](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/aditisstillalive/mkfn-sheet_formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/aditisstillalive/mkfn-sheet_formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

Entry for the make.fun bounty **One Spreadsheet Formula That Saves an Hour**: an unpaid-invoice finder, one `FILTER` + `ISNA(MATCH)` formula that lists every invoice missing from a payments list. It pastes unchanged into Excel 365 and Google Sheets.

`main.ts` writes the guide (formula, example table, when-to-use line, error checklist) to `/output/entry.txt` and refuses to write it if the text is over the 1000-character cap. Run it locally with `OUTPUT_DIR=out node main.ts`.

The formula and its example were checked in a live Google Sheet, including the trap where a paid ID is stored as text with a trailing space.

License: MIT.
