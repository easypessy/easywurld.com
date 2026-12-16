# Where enquiries go

Every form on easywurld.com.ng asks for a **name, an email and (optionally) a
WhatsApp number**, then posts to `/api/lead`. That endpoint validates the lead
and forwards it to a Google Apps Script web app, which:

1. appends one row to the **Leads** tab of the **Easywurld Leads** sheet, and
2. emails a notification to `info@easywurld.com.ng`, with the visitor's address
   as the reply-to, so you can answer from the same message.

The sheet: <https://docs.google.com/spreadsheets/d/1CeLEus0MOG052Te_HA6LBkzD1L0TNjvNYhSHm2D-7OY/edit>

It is private to the Google account that created it. Do not publish it, share it
by link, or export it into anything public — it holds personal data.

---

## One-time setup (about ten minutes)

### 1. Add the script to the sheet

1. Open the sheet above.
2. **Extensions → Apps Script.** A new tab opens.
3. Delete the sample code, then paste the whole of
   [`docs/google-apps-script/leads-webhook.gs`](google-apps-script/leads-webhook.gs).
4. Find this line near the top and replace the placeholder with a long random
   string (40+ characters, e.g. mash the keyboard, or `openssl rand -hex 24`):

   ```js
   const SCRIPT_KEY = "REPLACE_WITH_A_LONG_RANDOM_STRING";
   ```

   Keep a copy — the same string goes into Vercel in step 3.

5. Check the other two constants: `NOTIFY_EMAIL` should be
   `info@easywurld.com.ng`, `SHEET_NAME` should be `Leads`.
6. **Save** (⌘/Ctrl + S). Name the project `Easywurld leads`.

### 2. Deploy it as a web app

1. **Deploy → New deployment.**
2. Click the gear, choose **Web app**.
3. Fill it in exactly:
   - **Description:** `leads v1`
   - **Execute as:** `Me (info@easywurld.com.ng)`
   - **Who has access:** `Anyone`
4. **Deploy**, then **Authorise access** and approve the Google prompts
   (the script needs to write to the sheet and send mail as you).
5. Copy the **Web app URL**. It looks like:

   ```
   https://script.google.com/macros/s/AKfy…long…/exec
   ```

   Use the `/exec` one, not `/dev`.

> "Who has access: Anyone" is required, because the request comes from your
> Vercel function, not from a signed-in browser. The shared secret is what
> stops anyone else writing rows.

### 3. Tell Vercel where to send leads

1. Vercel → the `easywurld.com` project → **Settings → Environment Variables**.
2. Add two variables, for **Production** (and Preview if you want test leads):

   | Name                | Value                                  |
   | ------------------- | -------------------------------------- |
   | `LEADS_WEBHOOK_URL` | the `/exec` URL from step 2.5          |
   | `LEADS_WEBHOOK_KEY` | the same random string as `SCRIPT_KEY` |

3. **Redeploy** (Deployments → ⋯ → Redeploy). Environment variables only reach
   a deployment when it is built.

### 4. Prove it works

From any terminal:

```bash
curl -sS -X POST 'https://easywurld.com.ng/api/lead' \
  -H 'content-type: application/json' \
  -d '{
    "name": "Test Lead",
    "email": "you@example.com",
    "whatsapp": "08030000000",
    "source": "setup test",
    "interest": "project",
    "consent": true,
    "elapsed": 5000
  }'
```

You want `{"ok":true,"stored":true,...}`. Then check:

- a new row at the bottom of the **Leads** tab,
- an email in `info@easywurld.com.ng`,
- the row has `New` in the Status column.

Delete the test row afterwards (right-click → Delete row).

---

## What each column means

| Column                     | Written by | Notes                                              |
| -------------------------- | ---------- | -------------------------------------------------- |
| Timestamp                  | the script | Africa/Lagos time                                  |
| Lead ID                    | the site   | `20261216-a1b2c3` — useful when a row looks odd    |
| Name                       | visitor    | required                                           |
| Email                      | visitor    | required                                           |
| WhatsApp                   | visitor    | optional, stored as typed                          |
| Business                   | visitor    | optional                                           |
| Needs help with            | visitor    | e.g. `Web Design`                                  |
| Message                    | visitor    | optional, up to 3,000 characters                   |
| Where from                 | the site   | which form: `exit card`, `contact page`, `footer`… |
| Interest                   | the site   | `project`, `review` or `newsletter`                |
| Consent                    | the site   | `Yes` only when the box was ticked                 |
| Page                       | the site   | path plus query string                             |
| Referrer                   | browser    | where they came from, if the browser shared it     |
| UTM source/medium/campaign | link       | from `?utm_source=…` on the URL                    |
| Status                     | **you**    | dropdown: New → Replied → Call booked → …          |
| Notes                      | **you**    | budget, timing, who decides                        |

The **Summary** tab counts itself: totals, this month, last 7 days, opt-ins,
wins, and a by-source breakdown.

---

## Day-to-day

- **New lead?** The email has a reply-to. Answer it; change Status to `Replied`.
- **Someone asks to be deleted?** Delete the row and reply to say it is done.
  Do it within seven days — the privacy page promises that.
- **Newsletter**: the `Interest` column tells you who asked for it. Never move
  `project` enquiries into a newsletter list; they consented to a reply, not to
  marketing.

---

## If something breaks

| Symptom                             | Likely cause                                                                                                                                   |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `{"ok":true,"stored":false}`        | `LEADS_WEBHOOK_URL` is not set on the deployment. Set it, redeploy.                                                                            |
| Lead appears in the sheet, no email | `MailApp` daily quota, or `NOTIFY_EMAIL` is wrong. The row still saved.                                                                        |
| Nothing at all, no error            | The form was never submitted, or the browser blocked it. Check the sheet.                                                                      |
| Error logged in the Notes tab       | The message says which check failed — usually the tab name or the secret.                                                                      |
| Only the first test ever stored     | You edited the script and forgot **Deploy → Manage deployments → Edit → New version**. Apps Script keeps serving the old version until you do. |
| Duplicate rows                      | The ten-minute dedupe only matches the same email on the same page. Two forms on one page count as the same page — that is intended.           |

To watch for errors, open the Apps Script editor and look at **Executions**.
Every run is listed there with its input and output.

---

## Deliberately not included: an automatic reply to the visitor

The notification is easy to answer — just hit reply. An automatic "thanks, we
have your message" to the visitor is not switched on, because the Apps Script
sends from the **Google account that owns the sheet**, not from
`info@easywurld.com.ng`. Gmail sending as a Zoho address fails SPF and DKIM, and
the confirmation lands in spam — worse than no confirmation.

When you want one, use either:

- **Zoho's own autoresponder** (Zoho Mail → Settings → Vacation/auto-reply) for
  a simple out-of-hours reply, or
- a transactional sender with verified DNS (Resend, Postmark, Brevo) called from
  `/api/lead` after `forward()` succeeds.

Either way, do it after SPF/DKIM/DMARC are in place — see step 5 of
[seo-aeo.md](seo-aeo.md).

## Why not post straight to a "Google Sheets form" service?

Three reasons: a third party would see every lead, the shared secret and the
dedupe logic live in code you control, and when the sheet layout changes you
change one file instead of rebuilding a form. It also costs nothing, which
matters at this stage.
