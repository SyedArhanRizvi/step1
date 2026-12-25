# Marketing Potter Admin Panel

## URLs
- Login: `/admin/login` (email + password, simple JWT — no OTP)
- Dashboard + traffic: `/admin`
- Blogs: `/admin/blogs`, write: `/admin/blogs/new`, edit: `/admin/blogs/<id>/edit`

## Roles
- **admin** — write, edit, publish/unpublish and delete blogs (deleting also removes the Cloudinary image).
- **editor** — write and edit own blogs, saved as **drafts only**; admin publishes.

## Login & security
- There is no sign-up/account creation and no OTP step.
- The admin logs in with `ADMIN_EMAIL` + `ADMIN_PASSWORD` from environment
  variables — no database account is created for this login.
- Existing database users (admin/editor, if any) can also log in with their
  email + password; database passwords are hashed with bcrypt (12 rounds).
- On login a JWT cookie (`httpOnly`, `sameSite=lax`, `secure` in production)
  keeps the session for **7 days**. `JWT_SECRET` must be set.
- Failed logins are throttled: 5 failures locks that email+IP for 15 minutes.

## Environment variables (set in Vercel + `.env.local`)
See `.env.example`: `JWT_SECRET`, `ADMIN_NAME/EMAIL/PASSWORD/PHONE` for login;
`MONGODB_URL` and `CLOUDINARY_URL` for blogs/images/traffic.
No SMTP variables are needed anymore.

## Optional: database admin user
Not required for login. If you want a database user record as well, run:
`node --env-file=.env.local scripts/create-admin.mjs`

## Blogs & images
- Blog images upload to Cloudinary folder `marketing-potter/blogs`; the returned
  `secure_url` is saved as `highlightImage` and `public_id` as
  `highlightImagePublicId`. Replacing/removing the image or deleting the blog
  deletes the old image from Cloudinary.
- Published blogs appear on `/blogs` (Latest articles) and at `/<slug>`.
- Traffic is tracked in the separate `PageView` collection (hashed IPs only)
  and shown on the dashboard: today / 7 days / total, daily chart, top pages.
