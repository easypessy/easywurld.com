import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, type Plugin, type ViteDevServer } from "vite";
import { renderPrerender } from "./client/src/data/content";

/**
 * Injects the crawler-facing copy into index.html#prerender.
 *
 * The words come from client/src/data/content.ts — the same module the pages
 * render — so the static HTML and the React app cannot drift apart. The block
 * is removed the moment the app mounts (see client/src/main.tsx).
 */
function prerenderPlugin(): Plugin {
  return {
    name: "easywurld-prerender",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html.replace(
          '<div id="prerender"></div>',
          `<div id="prerender">${renderPrerender()}</div>`
        );
      },
    },
  };
}

/**
 * Serves /api/lead and /api/enquiry during `npm run dev`.
 *
 * Vercel runs these as functions in production; Vite does not, so without this
 * every form in local development answered 404 and the only way to test a lead
 * was to deploy. The real handler is loaded — not a mock — so validation,
 * honeypot checks and error messages behave exactly as they will in production.
 * Without LEADS_WEBHOOK_URL set, it answers { stored: false }, which is also
 * what production does until the sheet webhook is configured.
 */
function devApiPlugin(): Plugin {
  const routes: Record<string, string> = {
    "/api/lead": path.resolve(import.meta.dirname, "api", "lead.ts"),
    "/api/enquiry": path.resolve(import.meta.dirname, "api", "enquiry.ts"),
    // The AI sales team: same real handlers as production, rules mode when
    // MODEL_API_KEY is unset — which is also what production answers until
    // a free key is added in Vercel.
    "/api/chat": path.resolve(import.meta.dirname, "api", "chat.ts"),
    "/api/team": path.resolve(import.meta.dirname, "api", "team.ts"),
    "/api/whatsapp": path.resolve(import.meta.dirname, "api", "whatsapp.ts"),
    "/api/voice": path.resolve(import.meta.dirname, "api", "voice.ts"),
  };

  async function handle(
    server: ViteDevServer,
    req: any,
    res: any,
    file: string
  ) {
    let raw = "";
    req.on("data", (chunk: Buffer) => (raw += chunk));
    req.on("end", async () => {
      const send = (code: number, body: unknown) => {
        res.statusCode = code;
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify(body));
      };
      try {
        const mod = await server.ssrLoadModule(file);
        let body: unknown = {};
        try {
          body = JSON.parse(raw || "{}");
        } catch {
          // Twilio posts form-encoded; parse it the same way.
          body = Object.fromEntries(new URLSearchParams(raw));
        }
        const fakeRes = {
          statusCode: 200,
          status(code: number) {
            this.statusCode = code;
            return this;
          },
          setHeader(key: string, value: string) {
            res.setHeader(key, value);
          },
          json(payload: unknown) {
            send(this.statusCode, payload);
          },
          // TwiML/text bodies: forward the chunk verbatim. JSON content type
          // only applies when the handler did not already set one.
          end(chunk?: unknown) {
            res.statusCode = this.statusCode;
            if (typeof chunk === "string" && chunk && !res.getHeader("content-type"))
              res.setHeader("content-type", "text/xml");
            res.end(typeof chunk === "string" ? chunk : undefined);
          },
        };
        await mod.default(
          {
            method: req.method,
            body,
            headers: req.headers,
            url: req.url,
            socket: req.socket,
          },
          fakeRes
        );
      } catch (err) {
        send(500, { ok: false, error: String(err) });
      }
    });
  }

  return {
    name: "easywurld-api-dev",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url ?? "").split("?")[0];
        const file = routes[url];
        if (!file) return next();
        // GET is the health check (is the sheet wired up?), POST is a lead.
        if (req.method !== "POST" && req.method !== "GET") {
          res.statusCode = 405;
          res.setHeader("content-type", "application/json");
          return res.end(
            JSON.stringify({ ok: false, error: "Method not allowed" })
          );
        }
        void handle(server, req, res, file);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderPlugin(), devApiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    target: "es2020",
  },
  server: {
    port: 3000,
    strictPort: false, // will find the next available port if 3000 is busy
    host: true,
    allowedHosts: ["localhost", "127.0.0.1", ".e2b.app"],
  },
});
