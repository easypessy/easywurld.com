/**
 * Easywurld — lead intake web app for Google Sheets.
 *
 * Paste this into the Apps Script project attached to the "Easywurld Leads"
 * spreadsheet (Extensions → Apps Script), set the three constants below, then
 * deploy as a web app. Full walkthrough: docs/leads-sheet-webhook.md
 *
 * What it does, in order:
 *   1. rejects anything without the shared secret
 *   2. drops honeypot submissions and near-duplicate repeats
 *   3. appends one row to the Leads tab (18 columns, same order as the sheet)
 *   4. emails a notification, with a reply-to that goes to the visitor
 *
 * It stores nothing except in the sheet it is attached to.
 */

/* ------------------------------------------------------------------ config */

/** Long random string. Must match LEADS_WEBHOOK_KEY in Vercel. */
const SCRIPT_KEY = "REPLACE_WITH_A_LONG_RANDOM_STRING";

/** Where the "someone just enquired" email goes. */
const NOTIFY_EMAIL = "info@easywurld.com.ng";

/** Tab that receives the rows. Must exist and keep its header row. */
const SHEET_NAME = "Leads";

/** A second tab, optional. Used only to log errors so they are visible. */
const LOG_SHEET = "Notes";

/* --------------------------------------------------------------- handlers */

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return out({ ok: false, error: "No body" });
    }

    var body = JSON.parse(e.postData.contents);

    // 1. Shared secret. Set SCRIPT_KEY before deploying.
    if (SCRIPT_KEY && SCRIPT_KEY !== "REPLACE_WITH_A_LONG_RANDOM_STRING") {
      if (String(body.secret || "") !== SCRIPT_KEY) {
        return out({ ok: false, error: "Unauthorised" });
      }
    }

    // 2. Honeypot: the site never sends this for a person.
    if (body.company)
      return out({ ok: true, stored: false, reason: "honeypot" });

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("No tab named " + SHEET_NAME);

    var name = clean(body.name);
    var email = clean(body.email).toLowerCase();
    var whatsapp = clean(body.whatsapp);
    var page = clean(body.page);

    if (!name || (!email && !whatsapp)) {
      return out({
        ok: false,
        error: "Name and one contact method are required",
      });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);

    try {
      // 3. Dedupe: same person, same page, inside ten minutes is a double tap
      // (mobile double submit, retry, or someone pressing the button twice).
      if (isDuplicate(sheet, email, page)) {
        return out({ ok: true, stored: false, reason: "duplicate" });
      }

      var now = new Date();
      var stamp = Utilities.formatDate(
        now,
        "Africa/Lagos",
        "yyyy-MM-dd HH:mm:ss"
      );

      sheet.appendRow([
        stamp, // A Timestamp
        clean(body.id), // B Lead ID
        name, // C Name
        email, // D Email
        whatsapp, // E WhatsApp (as typed)
        clean(body.business), // F Business
        clean(body.need), // G Needs help with
        clean(body.message), // H Message
        clean(body.source), // I Where from
        clean(body.interest), // J Interest
        body.consent ? "Yes" : "No", // K Consent
        page, // L Page
        clean(body.referrer), // M Referrer
        clean(body.utm && body.utm.source), // N UTM source
        clean(body.utm && body.utm.medium), // O UTM medium
        clean(body.utm && body.utm.campaign), // P UTM campaign
        "New", // Q Status
        "", // R Notes
      ]);
    } finally {
      lock.releaseLock();
    }

    // 4. Notification. A failure here must not lose the row.
    try {
      notify(body, name, email, whatsapp);
    } catch (mailErr) {
      log("Mail failed: " + mailErr);
    }

    return out({ ok: true, stored: true });
  } catch (err) {
    log("Lead failed: " + err);
    return out({ ok: false, error: String(err) });
  }
}

/** Browsers and uptime checks will hit this with GET. Say something useful. */
function doGet() {
  return HtmlService.createHtmlOutput(
    "<p style='font-family:system-ui;padding:24px'>" +
      "Easywurld lead endpoint. It accepts POST only. " +
      "If you are here by accident, the website is easywurld.com.ng.</p>"
  );
}

/* ----------------------------------------------------------------- helpers */

function clean(value) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, 3000);
}

function isDuplicate(sheet, email, page) {
  var last = sheet.getLastRow();
  if (last < 2) return false;
  var from = Math.max(2, last - 40);
  var rows = sheet.getRange(from, 1, last - from + 1, 12).getValues();
  var cutoff = new Date().getTime() - 10 * 60 * 1000;

  for (var i = 0; i < rows.length; i++) {
    var stamp = rows[i][0];
    var rowEmail = String(rows[i][3] || "").toLowerCase();
    var rowPage = String(rows[i][11] || "");
    var when = stamp instanceof Date ? stamp.getTime() : Date.parse(stamp);
    if (isNaN(when)) continue;
    if (when >= cutoff && rowEmail === email && rowPage === page) return true;
  }
  return false;
}

function notify(body, name, email, whatsapp) {
  // name/email/whatsapp are already cleaned by the caller.
  var lines = [
    "New enquiry from easywurld.com.ng",
    "",
    "Name:       " + name,
    "Email:      " + (email || "—"),
    "WhatsApp:   " + (whatsapp || "—"),
    "Business:   " + (clean(body.business) || "—"),
    "Needs:      " + (clean(body.need) || "—"),
    "Where from: " + (clean(body.source) || "—"),
    "Page:       " + (clean(body.page) || "—"),
    "",
    "Message:",
    clean(body.message) || "—",
    "",
    "Reply directly to this email to answer " + (email || "the enquiry") + ".",
    "The row is already in the Leads tab.",
  ];

  var options = {
    subject:
      "Easywurld lead — " + name + (whatsapp ? " (" + whatsapp + ")" : ""),
    body: lines.join("\n"),
  };

  // A valid reply-to turns the notification into something you can answer.
  if (email && /.+@.+\..+/.test(email)) options.replyTo = email;

  MailApp.sendEmail(NOTIFY_EMAIL, options.subject, options.body, {
    replyTo: options.replyTo,
  });
}

function log(message) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(LOG_SHEET);
    if (sheet) sheet.appendRow([new Date(), message]);
  } catch (e) {
    console.error(message);
  }
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
