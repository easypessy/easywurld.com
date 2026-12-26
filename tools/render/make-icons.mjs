import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import fs from "fs";

const DIR = new URL("./", import.meta.url).pathname;
const OUT = "/home/user/easywurld.com/client/public/brand/";
GlobalFonts.registerFromPath(DIR + "fonts/Lora-Bold.ttf", "LoraBold");
GlobalFonts.registerFromPath(DIR + "fonts/Inter-SemiBold.ttf", "InterSemi");

const GREEN = "#1F4A3F", PAPER = "#FBFAF7", INK = "#14170F";

/* the mark: one square, three rules, a full stop */
function mark(ctx, x, y, size, square, bars) {
  const r = size * 0.22;
  ctx.fillStyle = square;
  ctx.beginPath(); ctx.roundRect(x, y, size, size, r); ctx.fill();
  const u = size / 32;
  bars && (ctx.fillStyle = bars);
  const bw = [16.2, 11.4, 6.4], by = [8.6, 14.75, 20.9];
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.roundRect(x + 7.6 * u, y + by[i] * u, bw[i] * u, 2.5 * u, 1.25 * u);
    ctx.fill();
  }
  ctx.beginPath(); ctx.arc(x + 17.3 * u, y + 22.15 * u, 1.25 * u, 0, Math.PI * 2); ctx.fill();
}

for (const [name, size] of [["icon-32.png", 32], ["icon-180.png", 180], ["icon-512.png", 512]]) {
  const c = createCanvas(size, size), ctx = c.getContext("2d");
  mark(ctx, 0, 0, size, GREEN, PAPER);
  fs.writeFileSync(OUT + name, c.toBuffer("image/png"));
  console.log("wrote", name);
}

/* og: the wordmark, the slogan, and the three things the card says */
{
  const W = 1200, H = 630;
  const c = createCanvas(W, H), ctx = c.getContext("2d");
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = GREEN; ctx.fillRect(0, 0, 14, H);
  mark(ctx, 84, 76, 84, GREEN, PAPER);
  ctx.fillStyle = INK; ctx.font = "48px LoraBold"; ctx.fillText("EASYWURLD", 190, 138);
  ctx.fillStyle = "#66625A"; ctx.font = "20px InterSemi";
  ctx.fillText("SIMPLIFY. OPTIMIZE. GROW.  ·  LAGOS", 192, 172);
  ctx.fillStyle = INK; ctx.font = "62px LoraBold";
  ctx.fillText("Your website should", 84, 320);
  ctx.fillText("be finished.", 84, 392);
  ctx.strokeStyle = "#E3DFD6"; ctx.beginPath(); ctx.moveTo(84, 448); ctx.lineTo(1116, 448); ctx.stroke();
  ctx.fillStyle = "#66625A"; ctx.font = "22px InterSemi";
  ctx.fillText("PRICE — range shown. Exact figure by direct contact.", 84, 500);
  ctx.fillText("START — one message. A written reply, not a call.", 84, 534);
  ctx.fillText("BUILDER — the person who answers is the person who builds it.", 84, 568);
  fs.writeFileSync(OUT + "og.png", c.toBuffer("image/png"));
  console.log("wrote og.png");
}
