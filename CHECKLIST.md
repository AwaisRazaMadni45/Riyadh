# Test and launch checklist

Nothing here was run against a real database or Cloudinary account while the code was written, so go through this list once on a real phone before the client sees it.

## 1. First run
- [ ] `npm run install:all` finishes without errors
- [ ] `npm --prefix frontend run build` finishes without errors
- [ ] Backend starts and prints "API running"; opening `/api/health` shows `{"status":"ok"}`
- [ ] `create-admin` prints "Admin ... created"

## 2. Admin panel (open `/admin` on your phone)
- [ ] Wrong password shows a clear message; right password opens the dashboard
- [ ] The language button switches Arabic / English and the layout flips correctly
- [ ] Add a product with 3 photos selected at once: previews appear, progress shows, "Main" badge is on the first photo
- [ ] Open the Cloudinary dashboard: the 3 photos are in the folder from `CLOUDINARY_FOLDER`
- [ ] Add a product, then press Cancel: the photos uploaded for it are removed from Cloudinary
- [ ] Delete a product: it disappears and its photos are removed from Cloudinary
- [ ] Hide a product with the eye button: it disappears from the website
- [ ] Gallery: add, edit caption, delete
- [ ] Reviews: add one, hide it, delete it
- [ ] Settings: change the opening hours, save, reload the website: new hours show
- [ ] Settings: change the password, log out, log in with the new one

## 3. Website
- [ ] Opens in Arabic first; the big `العربية | English` button switches language
- [ ] Products, gallery and home show the items added in the admin (no sample items)
- [ ] With the backend switched off the website shows an error panel with "Try again" and a WhatsApp button
- [ ] Contact page: send a message; it appears under Requests in the admin with a red "new" badge
- [ ] Contact page: try an empty form and a wrong phone number: messages appear next to the fields
- [ ] Quote page: fill name + phone, press the WhatsApp button: WhatsApp opens AND the request appears in the admin
- [ ] Phone (360px wide): nothing hidden behind the floating buttons, no sideways scrolling
- [ ] View page source: title, description, canonical and the structured data are present

## 4. Before launch
- [ ] Replace every sample photo with real photos of the shop's work (the built-in photos are AI-generated)
- [ ] Add only real reviews; leave Reviews empty until you have some
- [ ] Fill the real counters and category prices in Settings, or leave them empty to hide them
- [ ] Set `VITE_SITE_URL` to the final domain, rebuild, and submit `/sitemap.xml` in Google Search Console
- [ ] Ask an Arabic speaker to read `frontend/src/admin/i18n.jsx` (all admin wording) once
