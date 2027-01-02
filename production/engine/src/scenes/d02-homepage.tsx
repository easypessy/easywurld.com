import React from 'react';
import { BRAND, FONTS, VIDEO } from '../theme';
import { clamp, easeInOut, easeOut, fadeInOut, keyframes, range, smooth } from '../motion';
import { Presenter } from '../Presenter';
import {
  Camera, CameraRig, ChecklistCard, KineticText, NewYearGraphic,
  Plinth, Studio, Subtitle, VisitorGlyph,
} from '../Environment';

/**
 * JAN27 D02 S1 (07:30 The Story) — "Your homepage in five seconds".
 * Script v1: production/d02-homepage/SCRIPT.md (calendar hook direction,
 * nine lines <=68 chars, owner approval pending before publication).
 * Voice-00 measured in production/d02-homepage/timeline.json (1244f @30fps).
 * Homepage shown is ILLUSTRATIVE/SAMPLE; only owner-published contact fact used.
 */
export const D02_FPS = 30;
export const D02_TOTAL_FRAMES = 1244;
export const D02_LINES = [
  { id: 'L1', start: 0, end: 115, text: 'Your homepage looks fine. To you.' },
  { id: 'L2', start: 127, end: 238, text: 'On a phone, it opens with a logo and a menu.' },
  { id: 'L3', start: 250, end: 377, text: 'Five seconds pass. The offer is still not there.' },
  { id: 'L4', start: 389, end: 524, text: 'A stranger asks: what is sold here? For whom?' },
  { id: 'L5', start: 536, end: 659, text: 'Where is the price, the condition, the contact?' },
  { id: 'L6', start: 671, end: 783, text: 'If the first screen stays silent, they leave.' },
  { id: 'L7', start: 795, end: 915, text: 'Move the offer above the fold, in plain text.' },
  { id: 'L8', start: 927, end: 1044, text: 'Put one contact route where the thumb already is.' },
  { id: 'L9', start: 1056, end: 1199, text: 'Open your homepage now. What can you read in five seconds?' },
] as const;

export const D02_TARGETS = {
  phone: { x: 790, y: 960 },
  phoneTop: { x: 790, y: 880 },
  q1: { x: 620, y: 511 },
  q2: { x: 620, y: 621 },
  q3: { x: 620, y: 731 },
  phoneTap: { x: 715, y: 995 },
  contactButton: { x: 790, y: 1180 },
  checklist: { x: 700, y: 790 },
} as const;

const SUBTITLES = [
  { start: 8, end: 115, line: 'Looks fine — to you' },
  { start: 127, end: 238, line: 'Logo and menu first' },
  { start: 250, end: 377, line: 'Five seconds — no offer yet' },
  { start: 389, end: 524, line: 'What is sold? For whom?' },
  { start: 536, end: 659, line: 'Price? Condition? Contact?' },
  { start: 671, end: 783, line: 'Silent screen — they leave' },
  { start: 795, end: 915, line: 'Offer above the fold' },
  { start: 927, end: 1044, line: 'One thumb-zone contact route' },
  { start: 1056, end: 1199, line: 'Five-second self-check' },
];
const getSubtitle = (f: number) => {
  for (const c of SUBTITLES) {
    if (f >= c.start && f < c.end) {
      return { line: c.line, opacity: fadeInOut(f, c.start, c.start + 8, c.end - 8, c.end) };
    }
  }
  return { line: '', opacity: 0 };
};

/** Illustrative sample homepage phone: silent first screen (A) rebuilt readable (B). */
const HomepagePhone: React.FC<{
  x: number; y: number; fill: [number, number, number]; dim: number; contactHot: number; scale?: number;
}> = ({ x, y, fill, dim, contactHot, scale = 1 }) => {
  const w = 236; const h = 430;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={34} fill="#111111" stroke="#000" strokeWidth={4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={BRAND.white} />
      <rect x={-38} y={-h / 2 + 10} width={76} height={10} rx={5} fill="#111111" />
      <rect x={-w / 2 + 14} y={-h / 2 + 34} width={w - 28} height={28} rx={8} fill={BRAND.beigeDeep} />
      <text x={0} y={-h / 2 + 53} textAnchor="middle" fill={BRAND.greenDark} fontSize={13} fontFamily={FONTS.body} fontWeight={700} letterSpacing={2}>
        SAMPLE HOMEPAGE
      </text>
      <rect x={-w / 2 + 14} y={-h / 2 + 72} width={58} height={28} rx={7} fill={BRAND.greenSoft} />
      <text x={-w / 2 + 43} y={-h / 2 + 91} textAnchor="middle" fill={BRAND.white} fontSize={13} fontFamily={FONTS.body} fontWeight={700}>
        LOGO
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={w / 2 - 52} y={-h / 2 + 78 + i * 9} width={38} height={5} rx={2.5} fill={BRAND.greenDark} opacity={0.75} />
      ))}
      <line x1={-w / 2 + 14} y1={-h / 2 + 112} x2={w / 2 - 14} y2={-h / 2 + 112} stroke="#D8CDB8" strokeWidth={3} />
      {[0, 1, 2].map((i) => (
        <rect
          key={i} x={-w / 2 + 18} y={-h / 2 + 138 + i * 56} width={w - 36 - i * 26} height={17} rx={8}
          fill="#C9C0B0" opacity={0.5 * (1 - clamp(fill[i]))}
        />
      ))}
      {fill.map((p, i) => {
        const lit = clamp(p);
        const rowY = -h / 2 + 122 + i * 56;
        if (i < 2) {
          return (
            <g key={i} opacity={lit}>
              <rect
                x={-w / 2 + 14} y={rowY} width={w - 28} height={48} rx={9}
                fill={lit > 0.05 ? BRAND.beige : '#F2EDE3'}
                stroke={lit > 0.5 ? BRAND.green : '#B7ADA0'} strokeWidth={lit > 0.5 ? 2.5 : 2}
                strokeDasharray={lit > 0.5 ? undefined : '7 6'}
              />
              <text x={-w / 2 + 26} y={rowY + 17} fill={BRAND.green} fontSize={11} fontFamily={FONTS.body} fontWeight={700} letterSpacing={1}>
                {i === 0 ? 'OFFER' : 'WHERE'}
              </text>
              <text x={-w / 2 + 26} y={rowY + 37} fill={BRAND.greenDark} fontSize={15} fontFamily={FONTS.body} fontWeight={700}>
                {i === 0 ? 'Accessories & repairs' : 'Lagos · WhatsApp'}
              </text>
            </g>
          );
        }
        return (
          <g key={i} opacity={lit}>
            <rect
              x={-w / 2 + 14} y={rowY} width={w - 28} height={48} rx={12}
              fill={lit > 0.5 ? BRAND.green : '#F2EDE3'}
              stroke={contactHot > 0.05 ? BRAND.gold : (lit > 0.5 ? BRAND.greenDark : '#B7ADA0')}
              strokeWidth={contactHot > 0.05 ? 3.5 + contactHot : 2}
              strokeDasharray={lit > 0.5 ? undefined : '7 6'}
            />
            <text x={0} y={rowY + 31} textAnchor="middle" fill={lit > 0.5 ? BRAND.white : '#8C8376'} fontSize={17} fontFamily={FONTS.body} fontWeight={700}>
              0905 069 0837
            </text>
          </g>
        );
      })}
      <rect x={-w / 2 + 14} y={-h / 2 + 34} width={w - 28} height={h - 48} rx={14} fill="#21332E" opacity={dim * 0.35} pointerEvents="none" />
    </g>
  );
};

/** Five-second timer ring that runs (and empties) while the silent screen is up. */
const TimerRing: React.FC<{ progress: number; opacity: number }> = ({ progress, opacity }) => {
  const p = clamp(progress);
  const secs = Math.max(0, Math.ceil(5 * (1 - p)));
  const r = 56;
  const circ = 2 * Math.PI * r;
  return (
    <g opacity={clamp(opacity)} transform="translate(790 688)">
      <circle cx={0} cy={0} r={r + 12} fill={BRAND.white} stroke={BRAND.green} strokeWidth={3} opacity={0.95} />
      <circle cx={0} cy={0} r={r} fill="none" stroke={BRAND.beigeDeep} strokeWidth={9} />
      <circle
        cx={0} cy={0} r={r} fill="none" stroke={BRAND.gold} strokeWidth={9} strokeLinecap="round"
        strokeDasharray={`${circ * (1 - p)} ${circ}`} transform="rotate(-90)"
      />
      <text x={0} y={6} textAnchor="middle" fill={BRAND.greenDark} fontSize={34} fontFamily={FONTS.display} fontWeight={700}>
        {secs}s
      </text>
      <text x={0} y={30} textAnchor="middle" fill={BRAND.green} fontSize={13} fontFamily={FONTS.body} fontWeight={700} letterSpacing={1}>
        FIRST SCREEN
      </text>
    </g>
  );
};

const QuestionCards: React.FC<{ f: number; start: number; labels: string[]; dashed: boolean }> = ({ f, start, labels, dashed }) => (
  <g opacity={fadeInOut(f, start + 6, start + 36, start + 128, start + 152)}>
    {labels.map((label, i) => {
      const p = easeOut(range(f, start + 8 + i * 34, start + 50 + i * 34));
      const x = 590 + (1 - p) * 40;
      const y = 470 + i * 110 + (1 - p) * 300;
      return (
        <g key={label} transform={`translate(${x} ${y})`} opacity={p}>
          <rect
            width={380} height={82} rx={14} fill={BRAND.white}
            stroke={dashed ? '#B7ADA0' : BRAND.green} strokeWidth={3}
            strokeDasharray={dashed ? '9 7' : undefined}
          />
          <circle cx={28} cy={41} r={8} fill={dashed ? '#B7ADA0' : BRAND.gold} />
          <text x={52} y={50} fill={BRAND.greenDark} fontSize={dashed ? 21 : 20} fontFamily={FONTS.body} fontWeight={700}>{label}</text>
          {dashed && (
            <text x={352} y={52} textAnchor="end" fill="#A69C90" fontSize={24} fontFamily={FONTS.body} fontWeight={700}>?</text>
          )}
        </g>
      );
    })}
  </g>
);

export interface D02Props {
  frame: number;
  showSubtitles?: boolean;
  showSafeGuides?: boolean;
}

export const D02HomepageComposition: React.FC<D02Props> = ({
  frame, showSubtitles = true, showSafeGuides = false,
}) => {
  const f = clamp(frame, 0, D02_TOTAL_FRAMES - 1);
  const t = f / D02_FPS;
  const L = D02_LINES;

  const presenterX = keyframes(f, [
    [0, -160], [38, 300], [45, 330], [389, 330], [421, 375], [795, 375],
    [827, 410], [1056, 410], [1088, 360], [1244, 360],
  ]);
  const presenterScale = (f >= 389 && f < 671) ? 1.05 : 1.15;
  const walkPhase = (
    f < 45 ? f :
    f < 389 ? 45 :
    f < 421 ? 45 + (f - 389) :
    f < 795 ? 77 :
    f < 827 ? 77 + (f - 795) :
    f < 1056 ? 109 :
    f < 1088 ? 109 + (f - 1056) : 141
  ) * 0.42;

  let pose: any = 'idle';
  let pointAt: { x: number; y: number } | undefined;
  let expression: any = undefined;
  if (f < 45) pose = 'walk';
  else if (f < 60) { pose = 'concerned'; expression = 'concerned'; }
  else if (f < 127) { pose = 'point'; pointAt = D02_TARGETS.phone; expression = f < 78 ? 'curious' : 'explaining'; }
  else if (f < 238) { pose = 'point'; pointAt = D02_TARGETS.phoneTop; expression = f < 190 ? 'curious' : 'concerned'; }
  else if (f < 340) { pose = 'point'; pointAt = D02_TARGETS.phone; expression = 'curious'; }
  else if (f < 389) { pose = 'concerned'; expression = 'concerned'; }
  else if (f < 421) pose = 'walk';
  else if (f < 470) { pose = 'point'; pointAt = D02_TARGETS.q1; expression = 'curious'; }
  else if (f < 504) { pose = 'point'; pointAt = D02_TARGETS.q2; expression = 'curious'; }
  else if (f < 536) { pose = 'point'; pointAt = D02_TARGETS.q3; expression = 'explaining'; }
  else if (f < 614) { pose = 'point'; pointAt = D02_TARGETS.q1; expression = 'concerned'; }
  else if (f < 648) { pose = 'point'; pointAt = D02_TARGETS.q2; expression = 'concerned'; }
  else if (f < 671) { pose = 'point'; pointAt = D02_TARGETS.q3; expression = 'concerned'; }
  else if (f < 722) { pose = 'concerned'; expression = 'concerned'; }
  else if (f < 795) { pose = 'point'; pointAt = D02_TARGETS.phone; expression = 'concerned'; }
  else if (f < 827) pose = 'walk';
  else if (f < 920) { pose = 'tap'; pointAt = D02_TARGETS.phoneTap; expression = 'curious'; }
  else if (f < 1056) { pose = 'point'; pointAt = D02_TARGETS.contactButton; expression = 'explaining'; }
  else if (f < 1088) pose = 'walk';
  else if (f < 1199) { pose = 'point'; pointAt = D02_TARGETS.checklist; expression = 'explaining'; }
  else { pose = 'pleased'; expression = 'pleased'; }

  const fill: [number, number, number] = [
    range(f, 832, 868), range(f, 860, 896), range(f, 888, 920),
  ];
  const phoneDim = range(f, 682, 722) * (1 - range(f, 800, 838));
  const contactHot = fadeInOut(f, 932, 962, 1040, 1064);
  const timerP = range(f, 258, 372);
  const timerO = fadeInOut(f, 252, 274, 376, 398);
  const checklistOpacity = fadeInOut(f, 1092, 1120, 1196, 1220);
  const ticks: [number, number, number] = [range(f, 1100, 1120), range(f, 1120, 1140), range(f, 1140, 1160)];
  const newYearProgress = range(f, 1146, 1182);

  const cam1 = CameraRig.lerp(CameraRig.frame(1.0, 540, 960), CameraRig.frame(1.03, 550, 955), easeInOut(range(f, 0, 120)));
  const cam2 = CameraRig.lerp(cam1, CameraRig.frame(1.10, 600, 960), easeInOut(range(f, 250, 380)));
  const cam3 = CameraRig.lerp(cam2, CameraRig.frame(0.92, 540, 940), easeInOut(range(f, 389, 530)));
  const cam4 = CameraRig.lerp(cam3, CameraRig.frame(1.0, 540, 960), easeInOut(range(f, 671, 790)));
  const cam5 = CameraRig.lerp(cam4, CameraRig.frame(1.06, 580, 960), easeInOut(range(f, 795, 920)));
  const camera = CameraRig.lerp(cam5, CameraRig.frame(1.0, 540, 960), easeInOut(range(f, 1056, 1196)));

  const sub = getSubtitle(f);

  return (
    <g>
      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} />
      <Camera zoom={camera.zoom} cx={camera.cx} cy={camera.cy}>
        <Studio frame={f} />
        <Plinth x={790} topY={1260} />
        <HomepagePhone x={790} y={1040} fill={fill} dim={phoneDim} contactHot={contactHot} scale={1.05} />
        <TimerRing progress={timerP} opacity={timerO} />

        {f >= L[3].start && f < L[4].start && (
          <QuestionCards f={f} start={L[3].start} labels={['WHAT IS SOLD HERE?', 'FOR WHOM?', 'WHERE ARE YOU?']} dashed={false} />
        )}
        {f >= L[4].start && f < L[5].start && (
          <QuestionCards f={f} start={L[4].start} labels={['PRICE', 'CONDITION', 'CONTACT']} dashed />
        )}

        {f >= 258 && f < 389 && (
          <VisitorGlyph
            x={keyframes(f, [[258, 790], [296, 790], [330, 856], [360, 856], [389, 790]])}
            y={keyframes(f, [[258, 720], [296, 960], [330, 960], [360, 1080], [389, 1020]])}
            tap={(f > 292 && f < 312) || (f > 326 && f < 346) ? Math.sin(range(f, f > 320 ? 326 : 292, f > 320 ? 346 : 312) * Math.PI) : 0}
            opacity={fadeInOut(f, 260, 282, 368, 388)}
          />
        )}
        {f >= L[5].start && f < L[6].start && (
          <VisitorGlyph
            x={keyframes(f, [[671, 790], [710, 830], [758, 920], [783, 960]])}
            y={keyframes(f, [[671, 1000], [710, 940], [758, 800], [783, 740]])}
            opacity={fadeInOut(f, 673, 695, 752, 780)}
          />
        )}

        <ChecklistCard x={560} y={520} ticks={ticks} opacity={checklistOpacity} />

        <Presenter
          x={presenterX} floorY={1500} scale={presenterScale} facing={1}
          pose={pose} t={t} walkPhase={walkPhase}
          pointAt={pointAt} expressionOverride={expression}
        />
      </Camera>

      <KineticText text="Your homepage looks fine." x={540} y={330} size={56} progress={range(f, 8, 26)} exit={range(f, 52, 64)} fromX={-50} />
      <KineticText text="To you." x={540} y={402} size={64} color={BRAND.green} progress={range(f, 62, 80)} exit={range(f, 92, 108)} fromX={50} />
      <KineticText text="Logo. Menu." x={540} y={340} size={64} progress={range(f, 136, 154)} exit={range(f, 212, 232)} />
      <KineticText text="Five seconds." x={540} y={340} size={66} progress={range(f, 262, 282)} exit={range(f, 352, 372)} />
      <KineticText text="Still no offer." x={540} y={404} size={44} display={false} progress={range(f, 302, 320)} exit={range(f, 360, 380)} />
      <KineticText text="What is sold here?" x={540} y={340} size={54} progress={range(f, 402, 422)} exit={range(f, 502, 522)} />
      <KineticText text="Where are the answers?" x={540} y={340} size={52} progress={range(f, 550, 570)} exit={range(f, 638, 658)} />
      <KineticText text="The first screen stayed silent." x={540} y={336} size={48} progress={range(f, 684, 704)} exit={range(f, 762, 782)} />
      <KineticText text="Above the fold." x={540} y={346} size={68} color={BRAND.green} progress={range(f, 808, 832)} exit={range(f, 894, 914)} />
      <KineticText text="Where the thumb is." x={540} y={340} size={60} progress={range(f, 940, 960)} exit={range(f, 1022, 1042)} />
      <KineticText text="In five seconds?" x={540} y={322} size={60} progress={range(f, 1070, 1092)} exit={range(f, 1116, 1132)} />
      <KineticText text="What can you read?" x={540} y={392} size={60} color={BRAND.green} progress={range(f, 1138, 1160)} exit={range(f, 1198, 1222)} />

      <NewYearGraphic progress={newYearProgress} frame={f} />

      <rect x={72} y={1810} width={936} height={4} fill={BRAND.green} opacity={0.22} />
      <rect x={72} y={1810} width={936 * (f / (D02_TOTAL_FRAMES - 1))} height={4} fill={BRAND.gold} />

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

      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} opacity={smooth(range(f, 1220, 1244)) * 0.32} />
    </g>
  );
};
