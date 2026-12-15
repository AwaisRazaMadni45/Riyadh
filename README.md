# Al-Muallim Adnan: curtains, sofas & majlis (Riyadh)

```
riyadh-tailoring/
├── frontend/   customer website (Arabic / English) + admin panel at /admin
└── backend/    API: products, gallery, reviews, requests, settings, image upload
```

## Run on your computer

```
npm run install:all
cp backend/.env.example backend/.env       # fill in every value
cp frontend/.env.example frontend/.env     # set VITE_API_URL=http://localhost:5000
npm --prefix backend run create-admin      # once: creates the admin login
```

Two terminals:

```
npm run dev:backend      # http://localhost:5000
npm run dev:frontend     # http://localhost:3000   (admin: http://localhost:3000/admin)
```

If `VITE_API_URL` is empty the website shows built-in sample content and the admin panel cannot log in.

## Deploy (two projects from the same GitHub repository)

| Project | Root Directory | Variables |
| --- | --- | --- |
| Backend | `backend` | everything in `backend/.env.example` (`CLIENT_URL` = the website address) |
| Frontend | `frontend` | `VITE_SITE_URL` (website address) and `VITE_API_URL` (backend address) |

Deploy the backend first, copy its address into the frontend variable `VITE_API_URL`, deploy the frontend, then put the frontend address into the backend variable `CLIENT_URL` and redeploy the backend.
The admin panel lives inside the frontend, so it needs no separate address.

See `CHECKLIST.md` before showing the site to the client.
