import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const timeline = JSON.parse(fs.readFileSync(path.join(HERE, 'timeline.json'), 'utf8'));
const ffmpegPath = createRequire(import.meta.url)(path.join(ROOT, 'engine/node_modules/@ffmpeg-installer/ffmpeg')).path;

const SR = 24000;
const totalFrames: number = timeline.totalFrames;
const fps: number = timeline.fps;
const totalSamples = Math.round((totalFrames / fps) * SR);
const narration = new Float32Array(totalSamples);
const sfx = new Float32Array(totalSamples);
const music = new Float32Array(totalSamples);

const decode = (file: string): Promise<Buffer> => new Promise((resolve, reject) => {
  const ff = spawn(ffmpegPath, ['-v', 'error', '-i', file, '-f', 's16le', '-ac', '1', '-ar', String(SR), 'pipe:1']);
  const chunks: Buffer[] = [];
  ff.stdout.on('data', (d) => chunks.push(d));
  ff.on('close', (code) => code === 0 ? resolve(Buffer.concat(chunks)) : reject(new Error(`decode ${file} failed ${code}`)));
});

const addTone = (
  target: Float32Array, frame: number, lenSec: number, amp: number,
  fn: (t: number, i: number, n: number) => number,
) => {
  const start = Math.round((frame / fps) * SR);
  const n = Math.floor(lenSec * SR);
  for (let i = 0; i < n && start + i < totalSamples; i++) {
    target[start + i] += fn(i / SR, i, n) * amp;
  }
};

const stats = (a: Float32Array, label: string) => {
  let peak = 0, sum = 0;
  for (let i = 0; i < a.length; i++) { peak = Math.max(peak, Math.abs(a[i])); sum += a[i] * a[i]; }
  const db = (v: number) => (20 * Math.log10(Math.max(1e-9, v))).toFixed(1);
  console.log(`${label}: peak ${db(peak)} dBFS, RMS ${db(Math.sqrt(sum / a.length))} dBFS`);
};

const main = async () => {
  // 1. Nine approved voice-00 narration clips (D02 homepage script v1 lines) at exact line starts.
  for (const s of timeline.scenes) {
    const pcm = await decode(path.join(HERE, s.audio));
    const start = Math.round((s.start / fps) * SR);
    const samples = pcm.length / 2;
    for (let i = 0; i < samples && start + i < totalSamples; i++) {
      narration[start + i] += pcm.readInt16LE(i * 2) / 32768;
    }
    console.log(`${s.id}: ${(samples / SR).toFixed(2)}s at frame ${s.start}`);
  }

  // 2. Original background music bed (no external music, no licensing claim).
  // Warm sustained pad + soft bass root + gentle muted pluck pulse, three chord sections.
  const chords = [
    { at: 0, freqs: [146.83, 174.61, 220.0, 329.63], bass: 73.42, plucks: [293.66, 349.23, 440.0, 349.23] },   // Dm9
    { at: 18 * fps, freqs: [174.61, 220.0, 261.63, 329.63], bass: 87.31, plucks: [349.23, 440.0, 523.25, 440.0] }, // Fmaj7
    { at: 36 * fps, freqs: [130.81, 196.0, 293.66, 329.63], bass: 65.41, plucks: [261.63, 392.0, 440.0, 392.0] },  // Cadd9
  ];
  const seconds = totalFrames / fps;
  for (let i = 0; i < totalSamples; i++) {
    const t = i / SR;
    let c = chords[0];
    for (const ch of chords) if (t >= ch.at / fps) c = ch;
    const fade = Math.min(1, t / 0.8) * Math.min(1, (seconds - t) / 2.0);
    const breath = 0.88 + 0.12 * Math.sin(2 * Math.PI * 0.085 * t);
    let pad = 0;
    for (let k = 0; k < c.freqs.length; k++) {
      pad += Math.sin(2 * Math.PI * c.freqs[k] * t + k * 0.7) / (k + 1.5);
    }
    const bass = Math.sin(2 * Math.PI * c.bass * t) * 0.32;
    // Restrained plucked pulse every 0.75 s, decaying smoothly.
    const step = Math.floor(t / 0.75);
    const local = t - step * 0.75;
    const pluckEnv = Math.exp(-local / 0.22) * Math.min(1, local / 0.012);
    const pluck = Math.sin(2 * Math.PI * c.plucks[step % c.plucks.length] * t) * 0.28 * pluckEnv;
    music[i] = (pad * 0.115 + bass * 0.075 + pluck * 0.075) * fade * breath;
  }

  // 3. Procedural sound effects tied to visible actions (audible but under voice).
  let noiseState = 987654321;
  const noise = () => {
    noiseState = (noiseState * 1664525 + 1013904223) >>> 0;
    return (noiseState / 4294967295) * 2 - 1;
  };
  const cues: Array<[number, string]> = [
    [4, 'step'], [14, 'step'], [24, 'step'], [34, 'step'],
    [395, 'step'], [405, 'step'], [415, 'step'],
    [801, 'step'], [811, 'step'], [821, 'step'],
    [1062, 'step'], [1072, 'step'], [1082, 'step'],
    [70, 'click'], [150, 'click'], [838, 'click'], [874, 'click'], [948, 'click'],
    [404, 'card'], [438, 'card'], [472, 'card'], [550, 'card'], [584, 'card'], [618, 'card'],
    [262, 'tick'], [292, 'tick'], [322, 'tick'], [352, 'tick'], [1104, 'tick'], [1124, 'tick'], [1144, 'tick'],
    [832, 'reveal'], [932, 'reveal'],
    [250, 'zoom'], [389, 'zoom'], [671, 'zoom'], [795, 'zoom'], [1056, 'zoom'],
    [1148, 'chime'],
  ];
  for (const [frame, kind] of cues) {
    const len = kind === 'step' ? 0.10 : kind === 'click' ? 0.06 : kind === 'tick' ? 0.08
      : kind === 'card' ? 0.18 : kind === 'zoom' ? 0.38 : kind === 'reveal' ? 0.45 : 0.80;
    let lp = 0;
    addTone(sfx, frame, len, 1, (t, i, n) => {
      const env = Math.exp(-t / (len * 0.36)) * (1 - i / n);
      if (kind === 'step') return (Math.sin(2 * Math.PI * 92 * t) * 0.7 + noise() * 0.3) * 0.26 * env;
      if (kind === 'click') return (Math.sin(2 * Math.PI * 1350 * t) + Math.sin(2 * Math.PI * 620 * t) * 0.5) * 0.19 * env;
      if (kind === 'tick') return Math.sin(2 * Math.PI * 1760 * t) * 0.16 * env;
      if (kind === 'card') return (Math.sin(2 * Math.PI * 880 * t) + Math.sin(2 * Math.PI * 1320 * t) * 0.4) * 0.11 * env;
      if (kind === 'zoom' || kind === 'reveal') {
        lp = lp * 0.86 + noise() * 0.14;
        const sweep = 1 + Math.sin(2 * Math.PI * (kind === 'reveal' ? 420 : 260) * t) * 0.4;
        return (lp * 0.22 + Math.sin(2 * Math.PI * 196 * t) * 0.05) * Math.sin((i / n) * Math.PI) * sweep;
      }
      return (Math.sin(2 * Math.PI * 660 * t) + Math.sin(2 * Math.PI * 990 * t) * 0.55
        + Math.sin(2 * Math.PI * 1318.5 * t) * 0.3) * 0.12 * env;
    });
  }

  // Duck the music gently under active narration so every word stays clear.
  const duckedMusic = new Float32Array(totalSamples);
  const block = Math.round(SR * 0.08);
  for (let b = 0; b < totalSamples; b += block) {
    let sum = 0;
    const n = Math.min(block, totalSamples - b);
    for (let i = 0; i < n; i++) sum += narration[b + i] * narration[b + i];
    const rms = Math.sqrt(sum / n);
    const gain = 1 - 0.30 * Math.min(1, rms / 0.09);
    for (let i = 0; i < n; i++) duckedMusic[b + i] = music[b + i] * gain;
  }

  stats(narration, 'VOICE');
  stats(duckedMusic, 'MUSIC');
  stats(sfx, 'SFX');

  // 4. Mix with headroom and soft limiting; narration remains the priority.
  const out = Buffer.alloc(44 + totalSamples * 2);
  let peak = 0;
  let sumSq = 0;
  for (let i = 0; i < totalSamples; i++) {
    const v = Math.tanh((narration[i] * 1.0 + duckedMusic[i] + sfx[i]) * 1.02) / 1.02;
    peak = Math.max(peak, Math.abs(v));
    sumSq += v * v;
    out.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + i * 2);
  }
  out.write('RIFF', 0); out.writeUInt32LE(36 + totalSamples * 2, 4); out.write('WAVEfmt ', 8);
  out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22);
  out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 2, 28); out.writeUInt16LE(2, 32);
  out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(totalSamples * 2, 40);
  const outFile = path.join(HERE, 'd02-audio-master.wav');
  fs.writeFileSync(outFile, out);
  const rms = Math.sqrt(sumSq / totalSamples);
  console.log(`MASTER -> ${outFile} (${seconds.toFixed(2)}s, ${out.length} bytes)`);
  console.log(`peak ${(20 * Math.log10(peak)).toFixed(1)} dBFS, RMS ${(20 * Math.log10(rms)).toFixed(1)} dBFS`);
};

main().catch((e) => { console.error(e); process.exit(1); });
