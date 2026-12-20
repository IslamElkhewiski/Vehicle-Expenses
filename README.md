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

| File | Purpose |
| --- | --- |
| `index.html` | the whole app |
| `manifest.webmanifest` | home-screen name and icons (Android and iPhone) |
| `icon-192.png`, `icon-512.png` | standard app icons |
| `icon-maskable-512.png` | Android adaptive icon (logo kept inside the safe zone) |
| `apple-touch-icon.png` | iPhone home-screen icon (180x180) |
| `sw.js` | offline support (page is loaded from the network first) |
| `update_security.py` | refreshes the security hash after you edit `index.html` |

## GitHub Pages

1. Upload **all** files to the repository root.
2. Enable GitHub Pages from `main` / `/ (root)`.
3. iPhone Safari: Share -> Add to Home Screen. Android Chrome: menu -> Install app / Add to Home screen.

If you replace the icons later, delete the old app from the home screen and add it again (iOS caches the icon).

## After every edit of `index.html`

```
python3 update_security.py
```

This recomputes the Content-Security-Policy hash of the inline script. Without it the browser blocks the script and the page stays blank.
Run `python3 update_security.py --sri` once (needs internet) to also pin the 3 CDN libraries with integrity hashes.

## Data and upgrades

- Data is stored under `vehicle_expenses_v2`. The first time the new version opens, your old single-car data (`vehicle_expenses_v1`) becomes the car named **My car**. The old key is left untouched as a safety copy.
- Use **Backup all cars** in the Log regularly. Clearing Safari website data deletes the app data.

## Security notes

- Content-Security-Policy: scripts only from the page (pinned by hash) and pinned `cdnjs` libraries (`xlsx` 0.18.5, `jspdf` 2.5.1, `jspdf-autotable` 3.8.2); network requests only to Google Translate and MyMemory; no forms, plugins or other origins.
- Stored and restored JSON data is validated and escaped before rendering.
- `frame-ancestors` cannot be set from a `<meta>` tag (browsers ignore it), so a small script hides the page if it is embedded in an iframe.
