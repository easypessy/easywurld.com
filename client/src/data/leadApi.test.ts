/**
 * The contract the site relies on: the endpoint must be honest about whether a
 * lead was actually stored. Anyone debugging "the sheet is empty" starts at
 * GET /api/lead, so that answer has to be trustworthy.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "../../../api/lead";

const ROOT = path.resolve(import.meta.dirname, "../../..");

type Body = Record<string, unknown>;

/** Each call is another visitor: one address may only send six in ten minutes. */
let visitor = 0;

const call = async (method: string, body: Body = {}) => {
  let payload: Body = {};
  let code = 200;
  const res = {
    status(c: number) {
      code = c;
      return this;
    },
    setHeader() {},
    json(b: Body) {
      payload = b;
    },
    end() {},
  };
  await handler(
    {
      method,
      body,
      headers: { "x-forwarded-for": `10.0.0.${++visitor}` },
    } as never,
    res as never
  );
  return { code, payload };
};

const valid: Body = {
  name: "Chidera Okonkwo",
  email: "chidera@example.com",
  whatsapp: "08030000000",
  source: "test",
  interest: "project",
  consent: true,
  elapsed: 15_000,
};

afterEach(() => {
  vi.useRealTimers();
  delete process.env.LEADS_WEBHOOK_URL;
  delete process.env.LEADS_WEBHOOK_KEY;
  delete process.env.ENQUIRY_WEBHOOK_URL;
  vi.unstubAllGlobals();
});

describe("GET /api/lead", () => {
  it("says it is not connected when no webhook is configured", async () => {
    const { code, payload } = await call("GET");
    expect(code).toBe(200);
    expect(payload.configured).toBe(false);
    expect(String(payload.message)).toContain("NOT connected");
  });

  it("says it is connected once the variable exists", async () => {
    process.env.LEADS_WEBHOOK_URL =
      "https://script.google.com/macros/s/test/exec";
    const { payload } = await call("GET");
    expect(payload.configured).toBe(true);
  });
});

describe("POST /api/lead", () => {
  it("accepts a lead but admits nothing was stored, with a reason", async () => {
    const { code, payload } = await call("POST", valid);
    expect(code).toBe(200);
    expect(payload.ok).toBe(true);
    expect(payload.stored).toBe(false);
    // This is what makes the browser offer WhatsApp instead of "Got it".
    expect(payload.reason).toBe("not-configured");
  });

  it("rejects a lead without a usable email", async () => {
    const { code, payload } = await call("POST", {
      ...valid,
      email: "chidera@",
    });
    expect(code).toBe(422);
    expect(payload.ok).toBe(false);
  });

  it("answers a bot with a quiet 200", async () => {
    const { code, payload } = await call("POST", { ...valid, company: "Acme" });
    expect(code).toBe(200);
    expect(payload.stored).toBe(false);
    expect(payload.reason).toBeUndefined();
  });
});

/* The first row of the real "Easywurld Leads" sheet. */
const COLUMNS =
  "Timestamp,Lead ID,Name,Email,WhatsApp,Business,Needs help with,Message,Where from,Interest,Consent,Page,Referrer,UTM source,UTM medium,UTM campaign,Status,Notes".split(
    ","
  );

/** The real Apps Script, running against a pretend sheet and mailbox. */
function googleScript(key: string) {
  const rows: unknown[][] = [COLUMNS];
  const mails: string[] = [];
  const sheet = {
    appendRow: (row: unknown[]) => rows.push(row),
    getLastRow: () => rows.length,
    getRange: (from: number, _c: number, count: number, width: number) => ({
      // Sheets hides the leading quote mark that means "plain text".
      getValues: () =>
        rows
          .slice(from - 1, from - 1 + count)
          .map(r => r.slice(0, width).map(v => String(v).replace(/^'/, ""))),
    }),
  };
  const asked: string[] = [];
  const google = {
    ScriptApp: {
      AuthMode: { FULL: "FULL" },
      requireAllScopes: (mode: string) => asked.push(mode),
    },
    SpreadsheetApp: {
      openById: () => ({
        getSheetByName: (name: string) => (name === "Leads" ? sheet : null),
      }),
    },
    LockService: {
      getScriptLock: () => ({ waitLock() {}, releaseLock() {} }),
    },
    Utilities: {
      // "sv-SE" writes the date the way the script asks: 2026-12-23 10:15:03.
      formatDate: (d: Date, timeZone: string) =>
        d.toLocaleString("sv-SE", { timeZone }),
    },
    MailApp: {
      sendEmail: (_to: string, _subject: string, body: string) =>
        mails.push(body),
    },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: (text: string) => ({
        setMimeType() {
          return this;
        },
        getContent: () => text,
      }),
    },
  };
  const code = readFileSync(
    path.join(ROOT, "docs/google-apps-script/leads-webhook.gs"),
    "utf8"
  ).replace(/(const SCRIPT_KEY = )"[^"]*"/, `$1${JSON.stringify(key)}`);
  const script = new Function(
    ...Object.keys(google),
    `${code}\nreturn { doPost, testLead };`
  )(...Object.values(google));

  const row = (n: number) =>
    Object.fromEntries(COLUMNS.map((c, i) => [c, rows[n]?.[i]]));
  return { script, rows, row, mails, asked };
}

/** Point /api/lead at that script, the way the settings in Vercel do. */
function link(script: { doPost: (e: unknown) => { getContent(): string } }) {
  process.env.LEADS_WEBHOOK_URL =
    "https://script.google.com/macros/s/test/exec";
  process.env.LEADS_WEBHOOK_KEY = "right-key";
  vi.stubGlobal(
    "fetch",
    async (_url: string, init: { body: string }) =>
      new Response(
        script.doPost({ postData: { contents: init.body } }).getContent()
      )
  );
}

describe("from the form to the sheet", () => {
  it("saves what the visitor typed, in the right columns", async () => {
    const { script, rows, row, mails } = googleScript("right-key");
    link(script);
    const { payload } = await call("POST", {
      ...valid,
      link: "@chideracakes",
      source: "pop-up",
    });
    expect(payload.stored).toBe(true);
    expect(rows).toHaveLength(2);
    expect(rows[1]).toHaveLength(COLUMNS.length);
    expect(row(1)).toMatchObject({
      Name: "'Chidera Okonkwo",
      Email: "'chidera@example.com",
      WhatsApp: "'08030000000",
      Message: "'Link: @chideracakes",
      "Where from": "'pop-up",
      Consent: "Yes",
      Status: "New",
    });
    expect(mails[0]).toContain("https://wa.me/2348030000000");
  });

  it("keeps a formula typed into the form as plain text", async () => {
    const { script, row } = googleScript("right-key");
    link(script);
    await call("POST", { ...valid, name: '=IMPORTXML("https://x.y")' });
    expect(row(1).Name).toBe('\'=IMPORTXML("https://x.y")');
  });

  it("counts a double tap as saved, once", async () => {
    const { script, rows } = googleScript("right-key");
    link(script);
    await call("POST", valid);
    expect((await call("POST", valid)).payload.stored).toBe(true);
    expect(rows).toHaveLength(2);
  });

  it("keeps a second message from the same person", async () => {
    const { script, rows, row } = googleScript("right-key");
    link(script);
    await call("POST", valid);
    await call("POST", { ...valid, message: "I forgot: we also need a logo." });
    expect(rows).toHaveLength(3);
    expect(row(2).Message).toBe("'I forgot: we also need a logo.");
  });

  it("stops counting a double tap after ten minutes", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const { script, rows } = googleScript("right-key");
    link(script);
    await call("POST", valid);
    vi.setSystemTime(Date.now() + 9 * 60_000);
    await call("POST", valid);
    expect(rows).toHaveLength(2);
    vi.setSystemTime(Date.now() + 2 * 60_000);
    await call("POST", valid);
    expect(rows).toHaveLength(3);
  });

  it("never says saved when the script refused", async () => {
    const { script, rows } = googleScript("another-key");
    link(script);
    const { payload } = await call("POST", valid);
    expect(payload).toMatchObject({ stored: false, reason: "webhook-error" });
    expect(rows).toHaveLength(1);
  });

  it("never says saved when Google shows a sign-in page", async () => {
    link(googleScript("right-key").script);
    vi.stubGlobal("fetch", async () => new Response("<html>Sign in</html>"));
    const { payload } = await call("POST", valid);
    expect(payload).toMatchObject({ stored: false, reason: "webhook-error" });
  });

  it("has a test the owner can run before going live", () => {
    const { script, row, mails, asked } = googleScript("right-key");
    script.testLead();
    expect(asked).toEqual(["FULL"]);
    expect(row(1).Name).toBe("'Test Lead");
    expect(mails).toHaveLength(1);
  });
});

/* Vercel runs each file in api/ as it is, so an import without its ending is
   "module not found" there and nowhere else. That took every form on the live
   site down, while all the checks here passed. */
it("imports files in api/ by their full name", () => {
  const files = readdirSync(path.join(ROOT, "api"), { recursive: true })
    .map(String)
    .filter(f => f.endsWith(".ts"));
  expect(files.length).toBeGreaterThan(2);
  for (const f of files) {
    const code = readFileSync(path.join(ROOT, "api", f), "utf8");
    for (const [, from] of code.matchAll(/from "(\.[^"]+)"/g))
      expect(from, f).toMatch(/\.js$/);
  }
});
