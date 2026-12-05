# Baki Guard — frontend prototype

Credit, batch and return control for agro distributors (Aethermind 2026). React + Vite, dummy data, no backend.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # asserts on the trust, rescue and return rules
npm run build      # production build in dist/
npm run build:artifact   # single self-contained HTML in dist-artifact/
```

## Screens (hash routes)

| Route | Who | What |
|---|---|---|
| `#dashboard` | Owner | Total baki, overdue share, stock at expiry risk, shops to watch, ship-first list, approvals, activity log |
| `#shops` | Owner | Shop Trust Score (green / yellow / red with Bangla reason), search, filter, record payment, send SMS reminder |
| `#clerk` | Warehouse clerk | Three big buttons: মাল দিন (dispatch + one-time delivery code), টাকা জমা (payment + SMS preview), ফেরত (return check) |
| `#batches` | Both | Expiry Rescue ranking, Batch Passport (which shops received each batch), simulated OCR label scan |

## Structure

```
src/
  App.jsx              shell, routing, page transitions
  main.jsx             entry
  pages/               Dashboard, Shops, Clerk, Batches
  components/          Navbar, TrustBadge, StatCard, Modal, Toast, Field, SmsBubble, SmartImage,
                       DispatchForm, PaymentForm, ReturnForm
  hooks/               useLedger (in-memory state + actions), useHashRoute
  utils/               rules.js (scoring, rescue, return check), data.js (dummy data), format.js, selfcheck.js
  assets/              SVG illustrations (fallback when stock photos can't load)
  styles/              global.css (tokens, base, buttons, forms), app.css (layout and components)
```

## Notes

- All shops, batches and amounts are made up. State resets on reload.
- OTP, SMS and OCR are simulated on screen.
- Stock photos: Unsplash (photo-1500937386664 paddy field, photo-1586528116311 warehouse), loaded at runtime under the Unsplash License. Inline SVG illustrations are shown if they can't load.
- Icons: lucide-react. Fonts: Inter, Inter Tight, Hind Siliguri (Google Fonts).
