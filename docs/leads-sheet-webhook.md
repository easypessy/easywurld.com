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

> **Check first, in ten seconds:** open
> <https://easywurld.com.ng/api/lead> in a browser.
> `"configured": false` means this page has not been done yet — the site is
> live, but nothing is being written to the sheet, the pop-up stays away, and
> every other form is falling back to WhatsApp. `"configured": true` means the
> two variables below are in place, and the pop-up is on.

### 1. Get the script ready

The owner's Drive already has it, with the key filled in: the Apps Script file
**"Easywurld form script"**. Open that and go to point 7. The Drive also has these
steps with pictures, for someone new to Google scripts: **"Link your website form
to your Google Sheet"**. The rest is for setting it up again from nothing.

1. Sign in to the Google account that owns the sheet.
2. Open <https://script.new>. A new project opens.
3. Delete the sample code, then paste the whole of
   [`docs/google-apps-script/leads-webhook.gs`](google-apps-script/leads-webhook.gs).
4. Find this line near the top and replace the placeholder with a long random
   string (40+ characters, e.g. mash the keyboard, or `openssl rand -hex 24`):

   ```js
   const SCRIPT_KEY = "REPLACE_WITH_A_LONG_RANDOM_STRING";
   ```

   Keep a copy — the same string goes into Vercel in step 3.

5. Check the other constants: `SHEET_ID` is the long code in the sheet's
   address, `NOTIFY_EMAIL` should be `info@easywurld.com.ng`, `SHEET_NAME`
   should be `Leads`.
6. **Save** (⌘/Ctrl + S). Name the project `Easywurld form script`.
7. **Test it before deploying.** The function dropdown at the top should say
   `testLead`. Press **Run** and approve the permissions prompt: your account →
   **Advanced** → **Go to Easywurld form script (unsafe)** → tick every box →
   **Continue**. Google shows that warning for any script you run yourself.
   Within a few seconds you should have a new row in the **Leads** tab and an
   email at `info@easywurld.com.ng`. Delete the test row. If that works, the
   rest will.

### 2. Deploy it as a web app

1. **Deploy → New deployment.**
2. Click the gear, choose **Web app**.
3. Fill it in exactly:
   - **Description:** `leads v1`
   - **Execute as:** `Me`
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

The project that serves `easywurld.com.ng` is **`easypessy-website-builder-portfolio`**
(it also holds the `www` redirect). `website-builder-portfolio` is a second,
separate project — setting variables on the wrong one does nothing.

1. Vercel → **easypessy-website-builder-portfolio** → **Settings → Environment
   Variables**.

   `LEADS_WEBHOOK_KEY` was set on 16 December 2026 (type `encrypted`,
   production + preview). Its value is deliberately not in this repo — it is in
   the owner's Google Doc, "Easywurld — turn on lead capture". Use that same
   value for `SCRIPT_KEY` in the Apps Script. If you ever rotate it, change it
   in both places at once; a mismatch answers `stored:false` and the form falls
   back to WhatsApp.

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

You want `{"ok":true,"stored":true,...}`. If you get `"stored":false` with a
`reason`, the browser was about to fall back to WhatsApp. The table under
"If something breaks" says what each reason means.

Then check:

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
| Message                    | visitor    | optional; a website link they gave comes last      |
| Where from                 | the site   | which form: `pop-up`, `contact page`, or `footer`… |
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

## What a visitor sees before this is set up

The pop-up does not open at all: it asks for details only when something keeps
them. It starts by itself once `configured` is `true`.

The other forms do not claim success. They answer `stored: false`, show **"One tap
and it's with us"**, and open WhatsApp with their name, email, number and
message already written — so an enquiry is never lost, even with the sheet
unwired. Once `configured` is `true`, the same form shows the green "Got it"
confirmation instead, but only after the script confirms the row was written.

## Day-to-day

- **New lead?** The email has a reply-to. Answer it; change Status to `Replied`.
- **Someone asks to be deleted?** Delete the row and reply to say it is done.
  Do it within seven days — the privacy page promises that.
- **Newsletter**: the `Interest` column tells you who asked for it. Never move
  `project` enquiries into a newsletter list; they consented to a reply, not to
  marketing.

---

## If something breaks

| Symptom                                                | Likely cause                                                                                                                                                                             |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"reason":"not-configured"`, or the pop-up never opens | `LEADS_WEBHOOK_URL` is not set on the deployment. Set it, redeploy. For the pop-up, also try a private window: it stays away for 45 days after someone closes it or sends their details. |
| `"reason":"webhook-error"`                             | The script was not reached or refused. `SCRIPT_KEY` and `LEADS_WEBHOOK_KEY` differ, access is not "Anyone", or the address does not end in `/exec`.                                      |
| Lead appears in the sheet, no email                    | `MailApp` daily quota, or `NOTIFY_EMAIL` is wrong. The row still saved.                                                                                                                  |
| Nothing at all, no error                               | The form was never submitted, or the browser blocked it. Check the sheet.                                                                                                                |
| Error logged in the Notes tab                          | The message says which check failed — usually the tab name.                                                                                                                              |
| Only the first test ever stored                        | You edited the script and forgot **Deploy → Manage deployments → Edit → New version**. Apps Script keeps serving the old version until you do.                                           |
| Duplicate rows                                         | The ten-minute dedupe only matches the same email, the same page and the same words. If the person wrote something new, both rows are kept, and that is intended.                        |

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
