# Vehicle expenses

A small personal web app to track what your car costs you.

- **Operating expenses:** gas, oil change, car wash, tickets, other. Deducted from your balance (deposits minus operating expenses).
- **Fixed expenses:** registration, insurance, smog check, other fixed. Not deducted from your balance; shown in totals and reports.
- **Odometer and gallons** on gas and oil-change entries support mileage deltas, MPG, price per gallon, and editing/syncing odometer records.
- **Arabic to English translation:** built-in car dictionary first, with Google Translate and MyMemory fallback for exports (cached in `S.tr`).
- **Reports:** monthly and yearly views with SVG charts, PDF (jsPDF + AutoTable), Excel (.xlsx), and SVG snapshots.
- History log, JSON backup/restore, edit and delete with confirmation.

Everything runs in the browser (`localStorage`). No server and no account.

## GitHub Pages

1. Upload files to the repository root.
2. Enable GitHub Pages from `main` / `/ (root)`.
3. On iPhone Safari: Share -> Add to Home Screen.

## Security notes

- Content-Security-Policy restricts scripts to the page and pinned `cdnjs` libraries (`xlsx` 0.18.5, `jspdf` 2.5.1, `jspdf-autotable` 3.8.2) and restricts network requests to Google Translate and MyMemory.
- Stored and restored JSON data is validated and escaped before rendering.
- Frame-busting check hides the page if embedded in an iframe.