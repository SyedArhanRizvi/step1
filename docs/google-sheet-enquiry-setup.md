# Google Sheet enquiry setup (one-time, ~5 minutes)

Website forms POST to `/api/enquiry`, which forwards each enquiry to a
Google Apps Script web app that appends a row to your Google Sheet.
No Google password or API key is stored in the website code.

## 1. Create the sheet

1. Sign in to Google as **contact.marketingpotter@gmail.com**.
2. Create a new Google Sheet named **Marketing Potter Enquiries**.
3. Rename the first tab to **Enquiries** and put these headers in row 1:

   `Timestamp | Source | Name | Phone | Email | Service | Message | Page | Extra`

## 2. Add the Apps Script

In the sheet: **Extensions → Apps Script**, delete the sample code, paste
this, and save:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Enquiries");
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.source || "",
    data.name || "",
    data.phone || "",
    data.email || "",
    data.service || "",
    data.message || "",
    data.page || "",
    data.extra || "",
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Optional email alert on every enquiry — add this inside `doPost` before the
`return`, then run `doPost` once manually to grant mail permission:

```javascript
  MailApp.sendEmail(
    "contact.marketingpotter@gmail.com",
    "New website enquiry: " + (data.name || data.email || "Website"),
    "Phone: " + (data.phone || "-") + "\nEmail: " + (data.email || "-") +
    "\nService: " + (data.service || "-") + "\nMessage: " + (data.message || "-")
  );
```

## 3. Deploy the web app

1. **Deploy → New deployment → Web app**.
2. Execute as: **Me**. Who has access: **Anyone**.
3. Deploy, authorise when asked, and copy the web app URL
   (it ends in `/exec`).

Treat this URL like a password: anyone who has it can add rows to the sheet.
Never commit it to GitHub.

## 4. Connect the website

- Local: create `.env.local` in the project root (see `.env.example`):

  ```
  GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec
  ```

- Production (Vercel): Project → Settings → Environment Variables →
  add `GOOGLE_SHEET_WEBHOOK_URL` with the same value, then redeploy.

## 5. Test

Submit the contact form on the deployed site. A new row should appear in
the **Enquiries** tab within a few seconds. If the form shows an error
instead, check the environment variable is set and the deployment was
redeployed after adding it.
