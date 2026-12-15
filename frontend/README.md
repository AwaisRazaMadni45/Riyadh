# Frontend

React + Vite + Tailwind CSS. Customer website plus the admin panel at `/admin` (loaded only when opened).

```
npm install
npm run dev
npm run build
```

| Variable | Meaning |
| --- | --- |
| `VITE_SITE_URL` | final website address (canonical links, sitemap, social previews) |
| `VITE_API_URL` | backend address. Empty = built-in sample content |

Where to edit:

| What | File |
| --- | --- |
| Website text (Arabic / English) | `src/data/translations.js` |
| Built-in sample content (used only when `VITE_API_URL` is empty) | `src/data/catalog.js`, `recentWork.js`, `reviews.js`, `business.js` |
| Admin panel text (Arabic / English) | `src/admin/i18n.jsx` |
| Admin pages | `src/admin/pages/` |

Hosting needs every address sent to `index.html`; `vercel.json` and `public/_redirects` already do this.
