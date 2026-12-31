# Release & Maintenance Checklist (Human / AI Handoff)

Keep this app simple, reliable, and offline-friendly. Every update must follow these 3 rules:

## 1. Single Source of Truth (`GUIDE_DATA` in `extra.js`)
Any time you add, change, or remove ANY feature, button, category, report tab, or PDF/Excel export column:
- Update `GUIDE_DATA` in `extra.js` in **both** English (`en`) and simple Egyptian Arabic (`ar`).
- Keep the exact same warm, everyday driver tone — **zero developer jargon**.
- Use short bullet steps and keep the icons legend concise (`[icon] -> 1 short sentence`).
- Both the in-app **How to use** dialog and the printable **English / Arabic Guide PDFs** pull automatically from `GUIDE_DATA`, `APP_VERSION`, `APP_DATE`, and `CHANGELOG`.

## 2. Version Bump Rule (Keep Every File In Sync)
Always update all of these together in one release:
- `app.js`: `APP_VERSION`, `APP_DATE`, and top entry of `CHANGELOG`
- `index.html`: `#appver` badge and `#clver` label
- `sw.js`: `VERSION` constant (and add any new file to `FILES`)

## 3. Core Guardrails (Never Break)
- Preserve `vehicle_expenses_v2` backwards compatibility (never wipe or rename saved user keys).
- Keep exact integer-cent math (`toCents` / `fromCents`) across balance, reports, PDF, and Excel.
- Exclude `Ticket` from the **Tax Deduction Comparison** only — keep it inside normal spending totals and charts.
- Keep `donutCenterText` and `fitPdfFont` overflow guards so large amounts never clip.
- Before shipping, run `node --check *.js`, your Node reconciliation/guide check, and `unzip -t`.

## Instructions for any AI assistant editing this app
Read this file first. Every change (feature, button, field, category, report) is NOT done until:
1. `extra.js` > `GUIDE_DATA` has it in `en` and `ar` (Egyptian Arabic), same order, same item count, as `["Title", "short numbered steps"]`.
2. `pick()` in `extra.js` gives the title an icon.
3. Version is bumped in `app.js` (APP_VERSION, APP_DATE, CHANGELOG), `index.html`, `sw.js` (VERSION; add new files to FILES).
4. New saved fields are added to `cl()` in `app.js`, otherwise they are lost on reload.
5. Never rename `vehicle_expenses_v2` or delete user records.
