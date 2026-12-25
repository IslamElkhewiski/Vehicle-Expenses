# Vehicle expenses

A small personal web app to track what your cars cost you. Everything runs in the browser (`localStorage`). No server and no account.

## Features

- **Several cars:** pick the car at the top, add a car, rename it, or delete it. Each car has its own balance, records, odometer, history log and oil settings. Up to 10 cars.
- **Oil change counter:** choose the interval (1,000 / 3,000 / 5,000 / 7,000 / 7,500 / 10,000 miles, or a custom number). The counter uses the odometer saved on your last *Oil change* entry and your latest odometer reading, and shows miles left, a progress bar, a status (On track / Due soon / Overdue) and an estimate in days.
- **Operating expenses:** gas, oil change, car wash, tickets, other. Deducted from your balance (deposits minus operating expenses).
- **Fixed expenses:** registration, insurance, smog check, other fixed. Not deducted from your balance; shown in totals and reports.
- **Odometer and gallons** on gas and oil-change entries give mileage, MPG, price per gallon and cost per mile.
- **Arabic to English translation** for exports: built-in car dictionary first, then Google Translate and MyMemory (cached in `S.tr`).
- **Reports:** monthly and yearly, SVG charts, PDF, Excel (.xlsx) and SVG snapshots. File names include the car name.
- History log, JSON backup/restore (one car or all cars), edit and delete with confirmation.

## Files
`index.html`, `style.css`, `app.js` (the app), `health.js` (periodic self-check), `sw.js` (offline), `manifest.webmanifest`, `icons/`, `vendor/` (Excel and PDF libraries).

## GitHub Pages
Upload everything, keeping the `icons/` and `vendor/` folders, then enable Pages from `main` / root.
No security hash step is needed any more.

## Data
Stored under `vehicle_expenses_v2`, as before. Use **Backup all cars** before replacing the old version.
