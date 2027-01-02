import React from 'react';
import { BRAND, FONTS, VIDEO } from '../theme';
import { clamp, easeInOut, easeOut, fadeInOut, keyframes, range, smooth } from '../motion';
import { Presenter } from '../Presenter';
import {
  Camera, CameraRig, KineticText, NewYearGraphic, Plinth, Studio, Subtitle,
} from '../Environment';

/**
 * DAY 1 — FILM 1 — 07:30 — THE STORY (33s target in script doc; rendered 42.7s
 * because the approved voice-00 reads the owner's nine lines verbatim at a
 * natural pace — see production/day1-film1/timeline.json for measured clips).
 * Owner lines are used exactly as written; no assistant rewrite is substituted.
 * Presenter EW-PRESENTER-01 enters, plants, and points at each prop as its
 * line lands. Numbers carry their source on screen (Day 1 source list).
 */
export const FILM1_FPS = 30;
export const FILM1_TOTAL_FRAMES = 1281; // 42.7 s
export const FILM1_LINES = [
  { id: 'L1', start: 0, end: 140, text: 'I started Easywurld for the least romantic reason possible.' },
  { id: 'L2', start: 152, end: 203, text: 'I needed money.' },
  { id: 'L3', start: 215, end: 348, text: 'No salary waiting. One laptop. Nothing else.' },
  { id: 'L4', start: 360, end: 490, text: 'So I went looking for the thing people will always pay for.' },
  { id: 'L5', start: 502, end: 637, text: 'Customers. Every single time, customers.' },
  { id: 'L6', start: 649, end: 768, text: 'Then I found out that getting them was never the hard part.' },
  { id: 'L7', start: 780, end: 929, text: 'Forty million small businesses here. Six in ten on broadband.' },
  { id: 'L8', start: 941, end: 1046, text: 'Being seen is cheap now. You can buy it.' },
  { id: 'L9', start: 1058, end: 1236, text: 'Being understood in ten seconds is scarce. That is all I work on.' },
] as const;

export const FILM1_TARGETS = {
  wallet: { x: 790, y: 720 },
  salaryCard: { x: 790, y: 700 },
  laptop: { x: 790, y: 1080 },
  emptyDesk: { x: 790, y: 700 },
  searchBoard: { x: 800, y: 640 },
  customers: { x: 800, y: 670 },
  stat1: { x: 800, y: 620 },
  stat2: { x: 800, y: 890 },
  billboard: { x: 800, y: 620 },
  priceTag: { x: 875, y: 920 },
  timer: { x: 790, y: 720 },
} as const;

const SUBTITLES = [
  { start: 45, end: 140, line: 'Why I started Easywurld' },
  { start: 152, end: 203, line: 'I needed money.' },
  { start: 215, end: 348, line: 'No salary waiting.' },
  { start: 360, end: 490, line: 'Looking for what people pay for' },
  { start: 502, end: 637, line: 'Every single time.' },
  { start: 649, end: 768, line: 'Getting them was not the hard part' },
  { start: 780, end: 929, line: '40m businesses · 6 in 10 on broadband' },
  { start: 941, end: 1046, line: 'Being seen is cheap.' },
  { start: 1058, end: 1236, line: 'Understood in 10 seconds — scarce' },
];
const getSubtitle = (f: number) => {
  for (const c of SUBTITLES) {
    if (f >= c.start && f < c.end) {
      return { line: c.line, opacity: fadeInOut(f, c.start, c.start + 8, c.end - 8, c.end) };
    }
  }
  return { line: '', opacity: 0 };
};

/* ---------------- local props (illustrative set dressing, no fake UI/results) ---------------- */

const WalletCard: React.FC<{ opacity: number }> = ({ opacity }) => (
  <g opacity={opacity} transform="translate(790 720)">
    <rect x={-180} y={-90} width={360} height={180} rx={18} fill={BRAND.white} stroke={BRAND.green} strokeWidth={4} />
    <text x={0} y={-18} textAnchor="middle" fill={BRAND.greenDark} fontSize={30} fontFamily={FONTS.body} fontWeight={700}>I NEEDED</text>
    <text x={0} y={28} textAnchor="middle" fill={BRAND.greenDark} fontSize={44} fontFamily={FONTS.display} fontWeight={700}>money.</text>
    <rect x={-180} y={-90} width={360} height={10} fill={BRAND.gold} />
  </g>
);

const SalaryCard: React.FC<{ opacity: number }> = ({ opacity }) => (
  <g opacity={opacity} transform="translate(790 700)">
    <rect x={-210} y={-100} width={420} height={200} rx={18} fill={BRAND.white} stroke="#B7ADA0" strokeWidth={4} />
    <text x={0} y={-34} textAnchor="middle" fill="#8C8376" fontSize={26} fontFamily={FONTS.body} fontWeight={700} letterSpacing={4}>SALARY</text>
    <text x={0} y={16} textAnchor="middle" fill="#8C8376" fontSize={30} fontFamily={FONTS.body} fontWeight={600}>none waiting</text>
    <path d="M -120 52 L 120 -62" stroke={BRAND.green} strokeWidth={8} strokeLinecap="round" opacity={0.75} />
    <path d="M -120 -62 L 120 52" stroke={BRAND.green} strokeWidth={8} strokeLinecap="round" opacity={0.75} />
  </g>
);

const EmptyDesk: React.FC<{ opacity: number }> = ({ opacity }) => (
  <g opacity={opacity} transform="translate(790 700)">
    <rect x={-210} y={-100} width={420} height={200} rx={18} fill="none" stroke={BRAND.green} strokeWidth={4} strokeDasharray="12 10" />
    <text x={0} y={-6} textAnchor="middle" fill={BRAND.greenDark} fontSize={34} fontFamily={FONTS.display} fontWeight={700}>nothing else.</text>
    <text x={0} y={40} textAnchor="middle" fill={BRAND.green} fontSize={20} fontFamily={FONTS.body} fontWeight={600}>an empty desk</text>
  </g>
);

const LaptopProp: React.FC<{ opacity: number }> = ({ opacity }) => (
  <g opacity={opacity} transform="translate(790 1090)">
    <rect x={-170} y={-120} width={340} height={215} rx={14} fill={BRAND.greenDark} stroke={BRAND.black} strokeWidth={4} />
    <rect x={-150} y={-100} width={300} height={175} rx={8} fill={BRAND.beige} />
    <circle cx={0} cy={-28} r={26} fill={BRAND.green} opacity={0.85} />
    <text x={0} y={38} textAnchor="middle" fill={BRAND.greenDark} fontSize={20} fontFamily={FONTS.body} fontWeight={700}>ONE LAPTOP</text>
    <path d="M -210 118 L 210 118 L 238 152 L -238 152 Z" fill={BRAND.green} stroke={BRAND.greenDark} strokeWidth={4} />
  </g>
);

const SearchBoard: React.FC<{ opacity: number }> = ({ opacity }) => {
  return (
    <g opacity={opacity} transform="translate(800 640)">
      <rect x={-200} y={-170} width={400} height={340} rx={18} fill={BRAND.white} stroke={BRAND.green} strokeWidth={4} />
      <rect x={-200} y={-170} width={400} height={56} rx={18} fill={BRAND.green} />
      <rect x={-200} y={-132} width={400} height={18} fill={BRAND.green} />
      <text x={0} y={-132} textAnchor="middle" fill={BRAND.white} fontSize={21} fontFamily={FONTS.body} fontWeight={700}>WHAT WILL PEOPLE PAY FOR?</text>
      <circle cx={-70} cy={30} r={62} fill="none" stroke={BRAND.gold} strokeWidth={10} />
      <line x1={-24} y1={76} x2={34} y2={134} stroke={BRAND.gold} strokeWidth={16} strokeLinecap="round" />
      <text x={58} y={22} fill={BRAND.greenDark} fontSize={22} fontFamily={FONTS.body} fontWeight={600}>price?</text>
      <text x={48} y={66} fill={BRAND.greenDark} fontSize={22} fontFamily={FONTS.body} fontWeight={600}>delivery?</text>
      <text x={58} y={110} fill={BRAND.greenDark} fontSize={22} fontFamily={FONTS.body} fontWeight={600}>where?</text>
    </g>
  );
};

const PersonGlyph: React.FC<{ x: number; y: number; p: number; gold?: boolean }> = ({ x, y, p, gold }) => {
  const o = easeOut(clamp(p));
  if (o <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.7 + o * 0.3})`} opacity={o}>
      <circle cx={0} cy={-18} r={15} fill={gold ? BRAND.gold : BRAND.green} />
      <path d="M -24 28 C -24 2 -12 -4 0 -4 C 12 -4 24 2 24 28 Z" fill={gold ? BRAND.gold : BRAND.greenSoft} />
    </g>
  );
};

const CustomersCard: React.FC<{ opacity: number; f: number }> = ({ opacity, f }) => (
  <g opacity={opacity} transform="translate(800 650)">
    <rect x={-200} y={-180} width={400} height={360} rx={18} fill={BRAND.white} stroke={BRAND.green} strokeWidth={4} />
    <rect x={-200} y={-180} width={400} height={58} rx={18} fill={BRAND.green} />
    <rect x={-200} y={-140} width={400} height={18} fill={BRAND.green} />
    <text x={0} y={-140} textAnchor="middle" fill={BRAND.white} fontSize={26} fontFamily={FONTS.display} fontWeight={700}>Customers.</text>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      return (
        <PersonGlyph
          key={i}
          x={-135 + col * 90}
          y={-56 + row * 108}
          p={range(f, 520 + i * 14, 548 + i * 14)}
          gold={i === 5}
        />
      );
    })}
    <text x={0} y={150} textAnchor="middle" fill={BRAND.greenDark} fontSize={22} fontFamily={FONTS.body} fontWeight={700}>
      Every single time, customers.
    </text>
  </g>
);

const StatCard: React.FC<{ y: number; big: string; small: string; source: string; opacity: number }> = ({ y, big, small, source, opacity }) => (
  <g opacity={opacity} transform={`translate(800 ${y})`}>
    <rect x={-200} y={-110} width={400} height={220} rx={18} fill={BRAND.white} stroke={BRAND.green} strokeWidth={4} />
    <rect x={-200} y={-110} width={400} height={10} fill={BRAND.gold} />
    <text x={0} y={-26} textAnchor="middle" fill={BRAND.greenDark} fontSize={43} fontFamily={FONTS.display} fontWeight={700}>{big}</text>
    <text x={0} y={28} textAnchor="middle" fill={BRAND.greenDark} fontSize={25} fontFamily={FONTS.body} fontWeight={600}>{small}</text>
    <text x={0} y={74} textAnchor="middle" fill={BRAND.green} fontSize={19} fontFamily={FONTS.body} fontWeight={700} letterSpacing={1}>{source}</text>
  </g>
);

const Billboard: React.FC<{ opacity: number }> = ({ opacity }) => (
  <g opacity={opacity}>
    <g transform="translate(800 620)">
      <rect x={-200} y={-130} width={400} height={260} rx={16} fill={BRAND.green} stroke={BRAND.greenDark} strokeWidth={4} />
      <text x={0} y={-18} textAnchor="middle" fill={BRAND.beige} fontSize={72} fontFamily={FONTS.display} fontWeight={700}>SEEN</text>
      <text x={0} y={52} textAnchor="middle" fill={BRAND.beige} fontSize={24} fontFamily={FONTS.body} fontWeight={600}>being seen</text>
      <rect x={-46} y={130} width={18} height={210} fill={BRAND.greenDark} />
      <rect x={28} y={130} width={18} height={210} fill={BRAND.greenDark} />
    </g>
    <g transform="translate(875 920) rotate(8)">
      <rect x={-105} y={-52} width={210} height={104} rx={14} fill={BRAND.gold} stroke={BRAND.greenDark} strokeWidth={4} />
      <text x={0} y={-8} textAnchor="middle" fill={BRAND.greenDark} fontSize={26} fontFamily={FONTS.body} fontWeight={700}>CHEAP.</text>
      <text x={0} y={28} textAnchor="middle" fill={BRAND.greenDark} fontSize={20} fontFamily={FONTS.body} fontWeight={600}>you can buy it</text>
    </g>
  </g>
);

const TimerRing: React.FC<{ opacity: number; progress: number }> = ({ opacity, progress }) => {
  const r = 105;
  const c = 2 * Math.PI * r;
  const p = clamp(progress);
  return (
    <g opacity={opacity} transform="translate(790 720)">
      <circle cx={0} cy={0} r={r} fill={BRAND.white} stroke={BRAND.beigeDeep} strokeWidth={16} />
      <circle
        cx={0} cy={0} r={r} fill="none" stroke={BRAND.gold} strokeWidth={16} strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - p)}
        transform="rotate(-90)" opacity={0.95}
      />
      <text x={0} y={-16} textAnchor="middle" fill={BRAND.greenDark} fontSize={40} fontFamily={FONTS.display} fontWeight={700}>10</text>
      <text x={0} y={24} textAnchor="middle" fill={BRAND.greenDark} fontSize={22} fontFamily={FONTS.body} fontWeight={700} letterSpacing={2}>SECONDS</text>
      <text x={0} y={56} textAnchor="middle" fill={BRAND.green} fontSize={16} fontFamily={FONTS.body} fontWeight={600}>to be understood</text>
    </g>
  );
};

/* ---------------- composition ---------------- */

export interface Film1Props {
  frame: number;
  showSubtitles?: boolean;
  showSafeGuides?: boolean;
}

export const Day1Film1Composition: React.FC<Film1Props> = ({
  frame, showSubtitles = true, showSafeGuides = false,
}) => {
  const f = clamp(frame, 0, FILM1_TOTAL_FRAMES - 1);
  const t = f / FILM1_FPS;

  const presenterX = keyframes(f, [
    [0, -160], [38, 300], [45, 330], [360, 330], [400, 380], [649, 380],
    [690, 350], [1058, 350], [1100, 330], [1281, 330],
  ]);
  const walkPhase = (
    f < 45 ? f :
    f < 360 ? 45 :
    f < 400 ? 45 + (f - 360) :
    f < 660 ? 85 :
    f < 690 ? 85 + (f - 660) :
    f < 1058 ? 115 :
    f < 1100 ? 115 + (f - 1058) : 157
  ) * 0.42;

  let pose: any = 'idle';
  let pointAt: { x: number; y: number } | undefined;
  let expression: any = undefined;
  if (f < 45) pose = 'walk';
  else if (f < 152) { pose = 'explain'; expression = 'explaining'; }
  else if (f < 215) { pose = 'point'; pointAt = FILM1_TARGETS.wallet; expression = 'concerned'; }
  else if (f < 260) { pose = 'point'; pointAt = FILM1_TARGETS.salaryCard; expression = 'explaining'; }
  else if (f < 305) { pose = 'point'; pointAt = FILM1_TARGETS.laptop; expression = 'curious'; }
  else if (f < 360) { pose = 'point'; pointAt = FILM1_TARGETS.emptyDesk; expression = 'concerned'; }
  else if (f < 400) pose = 'walk';
  else if (f < 502) { pose = 'point'; pointAt = FILM1_TARGETS.searchBoard; expression = f < 450 ? 'curious' : 'explaining'; }
  else if (f < 560) { pose = 'point'; pointAt = FILM1_TARGETS.customers; expression = 'pleased'; }
  else if (f < 649) { pose = 'explain'; expression = 'pleased'; }
  else if (f < 690) pose = 'walk';
  else if (f < 780) { pose = 'explain'; expression = 'explaining'; }
  else if (f < 855) { pose = 'point'; pointAt = FILM1_TARGETS.stat1; expression = 'explaining'; }
  else if (f < 941) { pose = 'point'; pointAt = FILM1_TARGETS.stat2; expression = 'explaining'; }
  else if (f < 990) { pose = 'point'; pointAt = FILM1_TARGETS.billboard; expression = 'explaining'; }
  else if (f < 1058) { pose = 'point'; pointAt = FILM1_TARGETS.priceTag; expression = 'curious'; }
  else if (f < 1100) pose = 'walk';
  else if (f < 1160) { pose = 'point'; pointAt = FILM1_TARGETS.timer; expression = 'curious'; }
  else { pose = 'pleased'; expression = 'pleased'; }

  // Prop windows — each appears on its line, then clears for the next beat.
  const walletO = fadeInOut(f, 160, 182, 196, 214);
  const salaryO = fadeInOut(f, 220, 242, 252, 272);
  const laptopO = fadeInOut(f, 262, 292, 1240, 1268);
  const emptyO = fadeInOut(f, 308, 330, 340, 358);
  const searchO = fadeInOut(f, 402, 432, 492, 512);
  const customersO = fadeInOut(f, 512, 542, 742, 772);
  const stat1O = fadeInOut(f, 790, 822, 918, 940);
  const stat2O = fadeInOut(f, 858, 890, 918, 940);
  const billboardO = fadeInOut(f, 950, 982, 1036, 1056);
  const timerO = fadeInOut(f, 1066, 1096, 1248, 1272);
  const timerP = range(f, 1075, 1195);
  const newYearP = range(f, 1170, 1210);

  // Camera: gentle push-in on entrance, follow the search, wide for the
  // numbers (scale reveal), push to the billboard, pull back for the close.
  const cam1 = CameraRig.lerp(CameraRig.frame(1.0, 540, 960), CameraRig.frame(1.04, 560, 950), easeInOut(range(f, 0, 140)));
  const cam2 = CameraRig.lerp(cam1, CameraRig.frame(1.08, 620, 950), easeInOut(range(f, 215, 348)));
  const cam3 = CameraRig.lerp(cam2, CameraRig.frame(1.0, 540, 960), easeInOut(range(f, 649, 760)));
  const cam4 = CameraRig.lerp(cam3, CameraRig.frame(0.92, 540, 940), easeInOut(range(f, 780, 860)));
  const cam5 = CameraRig.lerp(cam4, CameraRig.frame(1.05, 580, 950), easeInOut(range(f, 941, 1020)));
  const camera = CameraRig.lerp(cam5, CameraRig.frame(1.0, 540, 960), easeInOut(range(f, 1058, 1160)));

  const sub = getSubtitle(f);

  return (
    <g>
      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} />
      <Camera zoom={camera.zoom} cx={camera.cx} cy={camera.cy}>
        <Studio frame={f} />
        <g opacity={laptopO}>
          <Plinth x={790} topY={1260} />
        </g>
        <LaptopProp opacity={laptopO} />
        <WalletCard opacity={walletO} />
        <SalaryCard opacity={salaryO} />
        <EmptyDesk opacity={emptyO} />
        <SearchBoard opacity={searchO} />
        <CustomersCard opacity={customersO} f={f} />
        <StatCard y={620} big="~40 MILLION" small="small businesses in Nigeria" source="NBS / SMEDAN" opacity={stat1O} />
        <StatCard y={890} big="6 IN 10" small="on broadband · 60.08%" source="NCC · OCTOBER 2026" opacity={stat2O} />
        <Billboard opacity={billboardO} />
        <TimerRing opacity={timerO} progress={timerP} />
        <Presenter
          x={presenterX} floorY={1500} scale={1.15} facing={1}
          pose={pose} t={t} walkPhase={walkPhase}
          pointAt={pointAt} expressionOverride={expression}
        />
      </Camera>

      <KineticText text="The least romantic reason." x={540} y={340} size={58} progress={range(f, 52, 72)} exit={range(f, 118, 136)} fromX={-50} />
      <KineticText text="One laptop." x={540} y={340} size={62} progress={range(f, 268, 286)} exit={range(f, 320, 340)} />
      <KineticText text="Customers." x={540} y={340} size={84} color={BRAND.green} progress={range(f, 512, 532)} exit={range(f, 600, 622)} />
      <KineticText text="Never the hard part." x={540} y={340} size={56} progress={range(f, 696, 718)} exit={range(f, 756, 774)} />
      <KineticText text="Understood in ten seconds" x={540} y={322} size={50} progress={range(f, 1072, 1094)} exit={range(f, 1178, 1202)} />
      <KineticText text="is scarce." x={540} y={392} size={62} color={BRAND.green} progress={range(f, 1104, 1124)} exit={range(f, 1196, 1220)} />
      <KineticText text="That is all I work on." x={540} y={352} size={58} progress={range(f, 1180, 1204)} exit={range(f, 1248, 1272)} />

      <NewYearGraphic progress={newYearP} frame={f} />

      <rect x={72} y={1810} width={936} height={4} fill={BRAND.green} opacity={0.22} />
      <rect x={72} y={1810} width={936 * (f / (FILM1_TOTAL_FRAMES - 1))} height={4} fill={BRAND.gold} />

      {showSubtitles && <Subtitle line={sub.line} opacity={sub.opacity} />}

      {showSafeGuides && (
        <g opacity={0.7}>
          <rect
            x={VIDEO.safeSide} y={VIDEO.safeTop}
            width={VIDEO.width - VIDEO.safeSide * 2}
            height={VIDEO.height - VIDEO.safeTop - VIDEO.safeBottom}
            fill="none" stroke="#D4AF37" strokeWidth={5} strokeDasharray="18 12"
          />
          <text x={VIDEO.safeSide + 12} y={VIDEO.safeTop - 14} fill={BRAND.greenDark} fontSize={28} fontFamily={FONTS.body}>
            SAFE AREA · 72px sides · 150px top · 240px bottom
          </text>
        </g>
      )}

      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} opacity={smooth(range(f, 1256, 1281)) * 0.32} />
    </g>
  );
};
