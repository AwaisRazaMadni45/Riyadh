# Showroom API (curtains, sofas, Arabic majlis)

Node.js + Express + MongoDB. Serves the public website and the admin panel.

## Set up

```
npm install
cp .env.example .env      # fill in every value
npm run create-admin      # creates the first admin (once)
npm run dev               # http://localhost:5000
```

Use a NEW database name in `MONGO_URI` (for example `.../adnan-tailoring`) so old data from other projects does not mix in.

| Variable | Meaning |
| --- | --- |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | random text, 32+ characters |
| `CLIENT_URL`, `ADMIN_URL` | website and admin panel addresses (comma separated, no trailing slash) |
| `CLOUDINARY_*` | image storage keys from the Cloudinary dashboard |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | used only by `create-admin` and `reset-admin-password` (8+ characters) |

Forgot the admin password: set a new `ADMIN_PASSWORD` in `.env`, then run `npm run reset-admin-password`.

## Deploy (Vercel)

Import this folder as a project, add the same variables in Project Settings, deploy. After the website and admin panel have their final addresses, put them in `CLIENT_URL` and `ADMIN_URL` and redeploy.

## Categories

`blackout-velvet`, `sheer-chiffon`, `roller-automatic`, `arabic-majlis`, `modern-lshape`, `sofa-upholstery`

## Endpoints

Public:

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/products?categoryId=&featured=true&limit=` | visible products |
| GET | `/api/products/:id` | one visible product |
| GET | `/api/gallery?categoryId=` | gallery photos |
| GET | `/api/reviews` | reviews the owner chose to show |
| GET | `/api/settings` | phone, address, hours, counters, category prices |
| POST | `/api/contact` | contact message, quote request (`type: "quote"`) or home visit (`type: "visit"`) |
| POST | `/api/newsletter` | email sign-up |

Admin (header `Authorization: Bearer <token>`):

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/admin/login` | get a token |
| GET | `/api/admin/me`, `/api/admin/stats` | current admin, dashboard numbers |
| PUT | `/api/admin/password` | change password |
| GET | `/api/products/admin/list?q=&categoryId=&status=&page=` | all products |
| GET / POST / PUT / DELETE | `/api/products/admin/:id`, `/api/products`, `/api/products/:id` | one product, create, update, delete |
| POST | `/api/products/bulk` | create up to 30 products |
| PATCH | `/api/products/:id/flags` | quick toggle `isFeatured` / `isActive` |
| POST / PUT / DELETE | `/api/gallery`, `/api/gallery/:id` | gallery |
| GET / POST / PUT / DELETE | `/api/reviews/admin/list`, `/api/reviews`, `/api/reviews/:id` | reviews |
| GET / PATCH / DELETE | `/api/contact`, `/api/contact/:id` | requests inbox (`?type=&status=&page=`) |
| PUT | `/api/settings` | shop details |
| GET / POST / DELETE | `/api/orders`, `/api/orders/:id` | sales log |
| POST | `/api/upload` | upload up to 8 images (form-data field `images`), returns `{ urls }` |
| DELETE | `/api/upload` | remove an image from Cloudinary |

## Errors

Every error is `{ code, message, details? }`. Clients should show their own Arabic / English text based on `code`
(`INVALID_CREDENTIALS`, `TOKEN_EXPIRED`, `VALIDATION_ERROR`, `RATE_LIMITED`, `FILE_TOO_LARGE`, `UPLOAD_NOT_CONFIGURED`, ...).

## Security notes

Passwords are hashed (bcrypt). Login, password change and public forms are rate limited. The public sign-up route for admins was removed. Inputs are checked and trimmed on the server; the contact form has a hidden "website" field that catches spam bots.
