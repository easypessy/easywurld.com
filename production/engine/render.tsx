import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Resvg } from '@resvg/resvg-js';
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';
import { spawn } from 'child_process';
import { once } from 'events';
import fs from 'fs';
import path from 'path';
import { ProofComposition, PROOF_SFX_CUES, PROOF_SHOTS, PROOF_SUBTITLES } from './src/scenes/proof';
import { D01Composition, D01_SCENES, D01_TOTAL_FRAMES } from './src/scenes/d01';
import { Day1Film1Composition, FILM1_LINES, FILM1_TOTAL_FRAMES } from './src/scenes/day1-film1';
import { D01ReworkComposition, REWORK_LINES, REWORK_TOTAL_FRAMES } from './src/scenes/d01-rework';
import { D02HomepageComposition, D02_LINES, D02_TOTAL_FRAMES } from './src/scenes/d02-homepage';
import { VIDEO } from './src/theme';

const FONT_DIR = path.resolve('../../client/public/fonts');
const FONT_FILES = [
  path.join(FONT_DIR, 'Lora-latin.woff2'),
  path.join(FONT_DIR, 'Lora-latin-ext.woff2'),
  path.join(FONT_DIR, 'Inter-latin.woff2'),
  path.join(FONT_DIR, 'Inter-latin-ext.woff2'),
].filter((p) => fs.existsSync(p));

const args = process.argv.slice(2);
const arg = (name: string, fallback?: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const has = (name: string) => args.includes(name);

const width = Number(arg('--width', '540'));
const height = Math.round((width * VIDEO.height) / VIDEO.width);
const fps = VIDEO.fps;
const composition = arg('--composition', 'proof');
const durationInFrames = composition === 'd01' ? D01_TOTAL_FRAMES : composition === 'film1' ? FILM1_TOTAL_FRAMES : composition === 'd01rework' ? REWORK_TOTAL_FRAMES : composition === 'd02' ? D02_TOTAL_FRAMES : VIDEO.durationInFrames;
const out = path.resolve(arg('--out', '../d01-proof.mp4'));
const stillFrame = arg('--still') ? Number(arg('--still')) : null;
const narration = arg('--audio') ? path.resolve(arg('--audio')!) : null;
const noSfx = has('--no-sfx');
const showSubtitles = !has('--no-subtitles');
const showSafeGuides = has('--safe-guides');

const renderFrame = (frame: number, w: number) => {
  const body = composition === 'd01'
    ? <D01Composition frame={frame} showSubtitles={showSubtitles} showSafeGuides={showSafeGuides} />
    : composition === 'film1'
      ? <Day1Film1Composition frame={frame} showSubtitles={showSubtitles} showSafeGuides={showSafeGuides} />
      : composition === 'd01rework'
        ? <D01ReworkComposition frame={frame} showSubtitles={showSubtitles} showSafeGuides={showSafeGuides} />
        : composition === 'd02'
          ? <D02HomepageComposition frame={frame} showSubtitles={showSubtitles} showSafeGuides={showSafeGuides} />
      : <ProofComposition frame={frame} showSubtitles={showSubtitles} showSafeGuides={showSafeGuides} />;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${Math.round((w * VIDEO.height) / VIDEO.width)}" viewBox="0 0 ${VIDEO.width} ${VIDEO.height}">${renderToStaticMarkup(body)}</svg>`;
  return new Resvg(svg, {
    fitTo: { mode: 'width', value: w },
    font: { fontFiles: FONT_FILES, loadSystemFonts: true, defaultFontFamily: 'Inter' },
  }).render();
};

/** Procedural, low-level sound design cues; no invented voice or music bed. */
const writeSfxWav = (file: string, seconds: number, cues: ReadonlyArray<{ frame: number; kind: string }>) => {
  const sr = 44100;
  const total = Math.ceil(seconds * sr);
  const pcm = new Float32Array(total);
  let noiseState = 1234567;
  const noise = () => {
    noiseState = (noiseState * 1664525 + 1013904223) >>> 0;
    return (noiseState / 4294967295) * 2 - 1;
  };
  for (const cue of cues) {
    const start = Math.round((cue.frame / fps) * sr);
    const len =
      cue.kind === 'step' ? 0.09 : cue.kind === 'click' ? 0.05 : cue.kind === 'whoosh' ? 0.28 : 0.48;
    const n = Math.floor(len * sr);
    let lp = 0;
    for (let i = 0; i < n && start + i < total; i++) {
      const t = i / sr;
      const env = Math.exp(-t / (len * 0.32)) * (1 - i / n);
      let s = 0;
      if (cue.kind === 'step') s = (Math.sin(2 * Math.PI * 92 * t) * 0.7 + noise() * 0.3) * 0.09 * env;
      else if (cue.kind === 'click') s = (Math.sin(2 * Math.PI * 1350 * t) + Math.sin(2 * Math.PI * 620 * t) * 0.5) * 0.06 * env;
      else if (cue.kind === 'whoosh') {
        lp = lp * 0.88 + noise() * 0.12;
        s = lp * 0.07 * Math.sin((i / n) * Math.PI);
      } else if (cue.kind === 'chime') {
        s = (Math.sin(2 * Math.PI * 660 * t) + Math.sin(2 * Math.PI * 990 * t) * 0.55) * 0.045 * env;
      }
      pcm[start + i] += s;
    }
  }
  const buf = Buffer.alloc(44 + total * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + total * 2, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(total * 2, 40);
  for (let i = 0; i < total; i++) {
    const v = Math.max(-1, Math.min(1, pcm[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.writeFileSync(file, buf);
};

const main = async () => {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  console.log(`fonts loaded: ${FONT_FILES.map((f) => path.basename(f)).join(', ')}`);

  if (stillFrame !== null) {
    const img = renderFrame(stillFrame, width);
    fs.writeFileSync(out, img.asPng());
    console.log(`STILL frame=${stillFrame} -> ${out} (${img.width}x${img.height}, ${fs.statSync(out).size} bytes)`);
    return;
  }

  const seconds = durationInFrames / fps;
  const sfxPath = path.resolve('../d01-sfx.wav');
  if (!noSfx) writeSfxWav(sfxPath, seconds, PROOF_SFX_CUES);

  const ffmpegArgs: string[] = [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${width}x${height}`, '-r', String(fps), '-i', 'pipe:0',
  ];
  if (!noSfx) ffmpegArgs.push('-i', sfxPath);
  if (narration) ffmpegArgs.push('-i', narration);
  if (!noSfx && narration) {
    ffmpegArgs.push(
      '-filter_complex', '[1:a]volume=0.9[sfx];[2:a]volume=2.0[voice];[sfx][voice]amix=inputs=2:duration=first[mix]',
      '-map', '0:v:0', '-map', '[mix]',
    );
  } else if (!noSfx) {
    ffmpegArgs.push('-map', '0:v:0', '-map', '1:a:0');
  } else if (narration) {
    ffmpegArgs.push('-map', '0:v:0', '-map', '1:a:0');
  }
  ffmpegArgs.push(
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', out,
  );

  const ff = spawn(ffmpegInstaller.path, ffmpegArgs, { stdio: ['pipe', 'inherit', 'pipe'] });
  let stderr = '';
  ff.stderr.on('data', (d) => { stderr += d.toString(); });
  const exit = new Promise<number>((resolve) => ff.on('close', resolve));

  for (let f = 0; f < durationInFrames; f++) {
    const img = renderFrame(f, width);
    const buf = Buffer.from(img.pixels.buffer, img.pixels.byteOffset, img.pixels.byteLength);
    if (!ff.stdin.write(buf)) await once(ff.stdin, 'drain');
    if (f % 60 === 0) console.log(`frame ${f}/${durationInFrames}`);
  }
  ff.stdin.end();
  const code = await exit;
  if (code !== 0) throw new Error(`ffmpeg exited ${code}:\n${stderr}`);
  console.log(`MP4 -> ${out}`);
  console.log(`facts: ${width}x${height}, ${fps}fps, ${seconds.toFixed(1)}s, ${fs.statSync(out).size} bytes`);
  console.log(composition === 'd01'
    ? `scenes: ${D01_SCENES.length}, narration+music+sfx master: ${narration ?? 'none'}`
    : composition === 'film1'
      ? `lines: ${FILM1_LINES.length}, narration+music+sfx master: ${narration ?? 'none'}`
      : composition === 'd01rework'
        ? `rework lines: ${REWORK_LINES.length}, narration+music+sfx master: ${narration ?? 'none'}`
        : composition === 'd02'
          ? `d02 lines: ${D02_LINES.length}, narration+music+sfx master: ${narration ?? 'none'}`
      : `shots: ${PROOF_SHOTS.length}, sfx cues: ${PROOF_SFX_CUES.length}, subtitle cues: ${PROOF_SUBTITLES.length}`);
};

main().catch((e) => { console.error(e); process.exit(1); });
