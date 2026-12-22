# Marketing Potter Admin Panel

## URLs
- Login: `/admin/login` (email + password, then OTP emailed via Nodemailer)
- Dashboard + traffic: `/admin`
- Blogs: `/admin/blogs`, write: `/admin/blogs/new`, edit: `/admin/blogs/<id>/edit`

## Roles
- **admin** — write, edit, publish/unpublish and delete blogs (deleting also removes the Cloudinary image).
- **editor** — write and edit own blogs, saved as **drafts only**; admin publishes.

## Security
- Passwords hashed with bcrypt (12 rounds). OTPs are 6 digits, hashed in MongoDB, expire in 10 minutes, max 5 attempts.
- After OTP verification a JWT cookie (`httpOnly`, `sameSite=lax`, `secure` in production) keeps the login for **7 days**.
- Every login requires a fresh OTP.

## Environment variables (set in Vercel + `.env.local`)
See `.env.example`: `MONGODB_URL`, `CLOUDINARY_URL`, `JWT_SECRET`,
`SMTP_HOST/PORT/USER/PASS/FROM`, `ADMIN_NAME/EMAIL/PASSWORD/PHONE`.

For Gmail OTP mail, enable 2-Step Verification and create an **App Password**;
use it as `SMTP_PASS` (your normal Gmail password will not work).

## Creating the admin user
Option A (automatic): set the `ADMIN_*` env vars, deploy, and log in once at
`/admin/login` with that email/password — the admin account is created if no
users exist yet, then the OTP is emailed.
Option B (script): `node --env-file=.env.local scripts/create-admin.mjs`

## Blogs & images
- Blog images upload to Cloudinary folder `marketing-potter/blogs`; the returned
  `secure_url` is saved as `highlightImage` and `public_id` as
  `highlightImagePublicId`. Replacing/removing the image or deleting the blog
  deletes the old image from Cloudinary.
- Published blogs appear on `/blogs` (Latest articles) and at `/<slug>`.
- Traffic is tracked in the separate `PageView` collection (hashed IPs only)
  and shown on the dashboard: today / 7 days / total, daily chart, top pages.
