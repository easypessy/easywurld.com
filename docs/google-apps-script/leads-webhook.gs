/**
 * Easywurld — lead intake web app for Google Sheets.
 *
 * Paste this into a new Apps Script project (https://script.new), set
 * SCRIPT_KEY below, then deploy it as a web app.
 * Full walkthrough: docs/leads-sheet-webhook.md
 *
 * To check it, press Run on testLead: it adds one test row and sends one email.
 *
 * What it does with each form, in order:
 *   1. rejects anything without the shared secret
 *   2. drops honeypot submissions and near-duplicate repeats
 *   3. appends one row to the Leads tab (18 columns, same order as the sheet)
 *   4. emails a notification, with a reply-to that goes to the visitor
 *
 * It stores nothing except in that one sheet.
 */

/* ------------------------------------------------------------------ config */

/** Long random string. Must match LEADS_WEBHOOK_KEY in Vercel. */
const SCRIPT_KEY = "REPLACE_WITH_A_LONG_RANDOM_STRING";

/** The "Easywurld Leads" sheet: the long code in the sheet's address. */
const SHEET_ID = "1CeLEus0MOG052Te_HA6LBkzD1L0TNjvNYhSHm2D-7OY";

/** Where the "someone just enquired" email goes. */
const NOTIFY_EMAIL = "info@easywurld.com.ng";

/** Tab that receives the rows. Must exist and keep its header row. */
const SHEET_NAME = "Leads";

/** A second tab, optional. Used only to log errors so they are visible. */
const LOG_SHEET = "Notes";

/* -------------------------------------------------------------------- test */

/** Run this one from the editor, once, before you deploy. It goes the same way
 *  as a real form, so if a "Test Lead" row appears, the rest works too. It is
 *  the first function here because the editor selects that one by itself. */
function testLead() {
  // Google lets people leave a permission box unticked, and then the row is
  // saved but no email goes out. If one is missing, this makes Google ask again.
  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL);

  var answer = doPost({
    postData: {
      contents: JSON.stringify({
        secret: SCRIPT_KEY,
        id: "test",
        name: "Test Lead",
        email: NOTIFY_EMAIL,
        whatsapp: "08030000000",
        message: "This is a test. It works. You can delete this row.",
        source: "setup test",
        interest: "project",
        consent: true,
        page: "/test-" + new Date().getTime(),
      }),
    },
  }).getContent();

  if (JSON.parse(answer).stored !== true) {
    throw new Error("The test row was not saved: " + answer);
  }
  console.log("It works. Look for Test Lead in your Easywurld Leads sheet.");
}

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

    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("No tab named " + SHEET_NAME);

    var name = clean(body.name);
    var email = clean(body.email).toLowerCase();
    var whatsapp = clean(body.whatsapp);
    var page = clean(body.page);
    var message = clean(body.message);

    if (!name || (!email && !whatsapp)) {
      return out({
        ok: false,
        error: "Name and one contact method are required",
      });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);

    try {
      // 3. Dedupe: same person, same page, same words, inside ten minutes is a
      // double tap (mobile double submit, retry, or someone pressing the button
      // twice). Anything new they write is kept.
      if (isDuplicate(sheet, email, page, message)) {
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
        asText(body.id), // B Lead ID
        asText(name), // C Name
        asText(email), // D Email
        asText(whatsapp), // E WhatsApp (as typed)
        asText(body.business), // F Business
        asText(body.need), // G Needs help with
        asText(message), // H Message
        asText(body.source), // I Where from
        asText(body.interest), // J Interest
        body.consent ? "Yes" : "No", // K Consent
        asText(page), // L Page
        asText(body.referrer), // M Referrer
        asText(body.utm && body.utm.source), // N UTM source
        asText(body.utm && body.utm.medium), // O UTM medium
        asText(body.utm && body.utm.campaign), // P UTM campaign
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

/** Anyone can type anything into a public form. The leading quote mark makes
 *  Sheets keep it as plain text: 08030000000 does not lose its first zero, and
 *  a "name" that starts with = cannot run as a formula in your sheet. */
function asText(value) {
  var text = clean(value);
  return text ? "'" + text : "";
}

function isDuplicate(sheet, email, page, message) {
  var last = sheet.getLastRow();
  if (last < 2) return false;
  var from = Math.max(2, last - 40);
  var rows = sheet.getRange(from, 1, last - from + 1, 12).getValues();
  var cutoff = new Date().getTime() - 10 * 60 * 1000;

  for (var i = 0; i < rows.length; i++) {
    var stamp = rows[i][0];
    var rowEmail = String(rows[i][3] || "").toLowerCase();
    var rowMessage = String(rows[i][7] || "");
    var rowPage = String(rows[i][11] || "");
    // Usually a date. If the sheet hands it back as text, it is Lagos time,
    // whatever time zone this script is set to.
    var when =
      stamp instanceof Date
        ? stamp.getTime()
        : Date.parse(String(stamp).replace(" ", "T") + "+01:00");
    if (isNaN(when) || when < cutoff) continue;
    if (rowEmail === email && rowPage === page && rowMessage === message) {
      return true;
    }
  }
  return false;
}

function notify(body, name, email, whatsapp) {
  // name/email/whatsapp are already cleaned by the caller.
  var digits = clean(body.whatsappIntl).replace(/\D/g, "");
  var lines = [
    "New enquiry from easywurld.com.ng",
    "",
    "Name:       " + name,
    "Email:      " + (email || "—"),
    "WhatsApp:   " + (whatsapp || "—"),
    "Chat:       " + (digits ? "https://wa.me/" + digits : "—"),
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
    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(LOG_SHEET);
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
