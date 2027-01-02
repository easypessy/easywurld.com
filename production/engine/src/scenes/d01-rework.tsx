import React from 'react';
import { BRAND, FONTS, VIDEO } from '../theme';
import { clamp, easeInOut, easeOut, fadeInOut, keyframes, range, smooth } from '../motion';
import { Presenter } from '../Presenter';
import {
  AutoplayToggle, Camera, CameraRig, ChecklistCard, KineticText, NewYearGraphic,
  OfferCard, Plinth, StalledPhone, Studio, Subtitle, VisitorGlyph,
} from '../Environment';

/**
 * JAN27 D01 flagship — LAST GENERATED SCRIPT (EIQE/STY rework, Section C).
 * Owner correction 2 Jan 2027: use the last generated script/content, not the
 * old Day 1 lines. Nine lines verbatim from
 * production/month-plan/EIQE-STY-SCRIPT-REWORK.md, voice-00, measured in
 * production/d01-rework/timeline.json (1460 frames @30fps = 48.7s).
 */
export const REWORK_FPS = 30;
export const REWORK_TOTAL_FRAMES = 1460;
export const REWORK_LINES = [
  { id: 'L1', start: 0, end: 106, text: 'Your product post loaded. The offer did not.' },
  { id: 'L2', start: 118, end: 261, text: 'The video hangs. The caption says: watch for details.' },
  { id: 'L3', start: 273, end: 400, text: 'Someone on data closes it and looks for three things.' },
  { id: 'L4', start: 412, end: 531, text: 'The offer. The conditions. A way to reach you.' },
  { id: 'L5', start: 543, end: 735, text: 'In 2026, the ITU estimated 76% worldwide internet use.' },
  { id: 'L6', start: 747, end: 934, text: 'Its Africa region: 42%. Not Nigeria. Not your buyers.' },
  { id: 'L7', start: 946, end: 1086, text: 'Those figures cannot tell you why one video stalled.' },
  { id: 'L8', start: 1098, end: 1250, text: 'Put the real offer, conditions and contact route in text.' },
  { id: 'L9', start: 1262, end: 1403, text: 'Open your own post with playback off. What can you read?' },
] as const;

export const REWORK_TARGETS = {
  stalledVideo: { x: 790, y: 960 },
  captionCard: { x: 800, y: 610 },
  dashedRows: { x: 790, y: 1180 },
  threeRows: { x: 620, y: 560 },
  statWorld: { x: 800, y: 620 },
  statAfrica: { x: 800, y: 660 },
  phoneTap: { x: 690, y: 1000 },
  offerRows: { x: 790, y: 1180 },
  toggle: { x: 790, y: 700 },
  checklist: { x: 700, y: 800 },
} as const;

const SUBTITLES = [
  { start: 8, end: 106, line: 'Product post loaded — offer missing' },
  { start: 118, end: 261, line: 'Caption: “watch for details”' },
  { start: 273, end: 400, line: 'Closes it. Looks for three things.' },
  { start: 412, end: 531, line: 'Offer · Conditions · Contact' },
  { start: 543, end: 735, line: 'ITU 2026 · World 76%' },
  { start: 747, end: 934, line: 'Africa region 42% · bounded' },
  { start: 946, end: 1086, line: 'Figures don’t explain one stall' },
  { start: 1098, end: 1250, line: 'Real details in readable text' },
  { start: 1262, end: 1403, line: 'Playback off: what can you read?' },
];
const getSubtitle = (f: number) => {
  for (const c of SUBTITLES) {
    if (f >= c.start && f < c.end) {
      return { line: c.line, opacity: fadeInOut(f, c.start, c.start + 8, c.end - 8, c.end) };
    }
  }
  return { line: '', opacity: 0 };
};


const TextReadyPhone: React.FC<{ x: number; y: number; frame: number; rows: [number, number, number]; scale?: number }> = ({
  x, y, frame, rows, scale = 1,
}) => {
  const spin = (frame * 9) % 360;
  const w = 236; const h = 430;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={34} fill="#111111" stroke="#000" strokeWidth={4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={BRAND.white} />
      <rect x={-38} y={-h / 2 + 10} width={76} height={10} rx={5} fill="#111111" />
      <rect x={-w / 2 + 14} y={-h / 2 + 34} width={w - 28} height={206} rx={14} fill="#21332E" />
      <circle cx={0} cy={-h / 2 + 130} r={30} fill="none" stroke={BRAND.beige} strokeWidth={6} opacity={0.3} />
      <g transform={`rotate(${spin} 0 ${-h / 2 + 130})`}>
        <path d={`M 0 ${-h / 2 + 100} A 30 30 0 0 1 26 ${-h / 2 + 115}`} fill="none" stroke={BRAND.gold} strokeWidth={7} strokeLinecap="round" />
      </g>
      <text x={0} y={-h / 2 + 224} textAnchor="middle" fill={BRAND.beige} fontSize={15} fontFamily={FONTS.body} fontWeight={700}>
        VIDEO MAY NOT LOAD
      </text>
      {[0, 1, 2].map((i) => {
        const rowY = -h / 2 + 264 + i * 46;
        const lit = clamp(rows[i]);
        return (
          <g key={i}>
            <rect
              x={-w / 2 + 14} y={rowY} width={w - 28} height={38} rx={8}
              fill={lit > 0.5 ? BRAND.beige : '#F2EDE3'}
              stroke={lit > 0.5 ? BRAND.green : '#B7ADA0'}
              strokeWidth={lit > 0.5 ? 2.5 : 2}
              strokeDasharray={lit > 0.5 ? undefined : '7 6'}
              opacity={0.55 + lit * 0.45}
            />
            <text x={-w / 2 + 28} y={rowY + 25} fill={lit > 0.3 ? BRAND.greenDark : '#8C8376'} fontSize={17} fontFamily={FONTS.body} fontWeight={700}>
              {['OFFER', 'CONDITIONS', 'CONTACT'][i]}
            </text>
            {lit < 0.3 ? (
              <text x={w / 2 - 28} y={rowY + 25} textAnchor="end" fill="#A69C90" fontSize={18} fontFamily={FONTS.body}>?</text>
            ) : (
              <rect x={w / 2 - 62} y={rowY + 12} width={40} height={13} rx={6} fill={BRAND.green} opacity={lit * 0.8} />
            )}
          </g>
        );
      })}
    </g>
  );
};

const CaptionCard: React.FC<{ opacity: number }> = ({ opacity }) => (
  <g opacity={opacity} transform="translate(800 610)">
    <rect x={-205} y={-105} width={410} height={210} rx={18} fill={BRAND.white} stroke={BRAND.green} strokeWidth={4} />
    <rect x={-205} y={-105} width={410} height={52} rx={18} fill={BRAND.green} />
    <rect x={-205} y={-68} width={410} height={15} fill={BRAND.green} />
    <text x={0} y={-70} textAnchor="middle" fill={BRAND.white} fontSize={20} fontFamily={FONTS.body} fontWeight={700} letterSpacing={2}>
      ILLUSTRATIVE CAPTION
    </text>
    <text x={0} y={-8} textAnchor="middle" fill={BRAND.greenDark} fontSize={27} fontFamily={FONTS.display} fontWeight={700}>
      “watch for details”
    </text>
    <text x={0} y={38} textAnchor="middle" fill={BRAND.green} fontSize={20} fontFamily={FONTS.body} fontWeight={600}>
      details are inside the video
    </text>
    <rect x={-150} y={62} width={300} height={14} rx={7} fill={BRAND.beigeDeep} />
  </g>
);

const StatCard: React.FC<{
  y: number; big: string; small: string; source: string; limit?: string; opacity: number;
}> = ({ y, big, small, source, limit, opacity }) => (
  <g opacity={opacity} transform={`translate(800 ${y})`}>
    <rect x={-205} y={-118} width={410} height={236} rx={18} fill={BRAND.white} stroke={BRAND.green} strokeWidth={4} />
    <rect x={-205} y={-118} width={410} height={10} fill={BRAND.gold} />
    <text x={0} y={-34} textAnchor="middle" fill={BRAND.greenDark} fontSize={46} fontFamily={FONTS.display} fontWeight={700}>{big}</text>
    <text x={0} y={18} textAnchor="middle" fill={BRAND.greenDark} fontSize={24} fontFamily={FONTS.body} fontWeight={600}>{small}</text>
    <text x={0} y={62} textAnchor="middle" fill={BRAND.green} fontSize={18} fontFamily={FONTS.body} fontWeight={700} letterSpacing={1}>{source}</text>
    {limit && (
      <text x={0} y={94} textAnchor="middle" fill="#8C5A38" fontSize={18} fontFamily={FONTS.body} fontWeight={700}>{limit}</text>
    )}
  </g>
);

export interface ReworkProps {
  frame: number;
  showSubtitles?: boolean;
  showSafeGuides?: boolean;
}

export const D01ReworkComposition: React.FC<ReworkProps> = ({
  frame, showSubtitles = true, showSafeGuides = false,
}) => {
  const f = clamp(frame, 0, REWORK_TOTAL_FRAMES - 1);
  const t = f / REWORK_FPS;

  const presenterX = keyframes(f, [
    [0, -160], [38, 300], [45, 330], [412, 330], [445, 375], [1098, 375],
    [1130, 410], [1262, 410], [1295, 360], [1460, 360],
  ]);
  const presenterScale = (f >= 543 && f < 1098) ? 1.02 : 1.15;
  const walkPhase = (
    f < 45 ? f :
    f < 412 ? 45 :
    f < 445 ? 45 + (f - 412) :
    f < 1098 ? 78 :
    f < 1130 ? 78 + (f - 1098) :
    f < 1262 ? 110 :
    f < 1295 ? 110 + (f - 1262) : 143
  ) * 0.42;

  let pose: any = 'idle';
  let pointAt: { x: number; y: number } | undefined;
  let expression: any = undefined;
  if (f < 45) pose = 'walk';
  else if (f < 60) { pose = 'concerned'; expression = 'concerned'; }
  else if (f < 118) { pose = 'point'; pointAt = REWORK_TARGETS.stalledVideo; expression = f < 78 ? 'curious' : 'explaining'; }
  else if (f < 190) { pose = 'point'; pointAt = REWORK_TARGETS.captionCard; expression = 'curious'; }
  else if (f < 273) { pose = 'point'; pointAt = REWORK_TARGETS.stalledVideo; expression = 'concerned'; }
  else if (f < 340) { pose = 'concerned'; expression = 'concerned'; }
  else if (f < 412) { pose = 'point'; pointAt = REWORK_TARGETS.dashedRows; expression = 'curious'; }
  else if (f < 445) pose = 'walk';
  else if (f < 472) { pose = 'point'; pointAt = { x: 600, y: 520 }; expression = 'explaining'; }
  else if (f < 505) { pose = 'point'; pointAt = { x: 600, y: 630 }; expression = 'explaining'; }
  else if (f < 543) { pose = 'point'; pointAt = { x: 600, y: 740 }; expression = 'explaining'; }
  else if (f < 747) { pose = 'point'; pointAt = REWORK_TARGETS.statWorld; expression = 'explaining'; }
  else if (f < 946) { pose = 'point'; pointAt = REWORK_TARGETS.statAfrica; expression = 'explaining'; }
  else if (f < 1098) { pose = 'explain'; expression = 'explaining'; }
  else if (f < 1130) pose = 'walk';
  else if (f < 1205) { pose = 'tap'; pointAt = REWORK_TARGETS.phoneTap; expression = 'curious'; }
  else if (f < 1262) { pose = 'point'; pointAt = REWORK_TARGETS.offerRows; expression = 'explaining'; }
  else if (f < 1295) pose = 'walk';
  else if (f < 1330) { pose = 'tap'; pointAt = REWORK_TARGETS.toggle; expression = 'curious'; }
  else if (f < 1403) { pose = 'point'; pointAt = REWORK_TARGETS.checklist; expression = 'explaining'; }
  else { pose = 'pleased'; expression = 'pleased'; }

  const phoneResponse = range(f, 1120, 1215);
  const phoneRows: [number, number, number] = [range(f, 1125, 1162), range(f, 1158, 1195), range(f, 1191, 1228)];
  const offerCardOpen = easeOut(range(f, 1148, 1210)) * (1 - smooth(range(f, 1252, 1272)));
  const captionO = fadeInOut(f, 132, 158, 238, 262);
  const statWorldO = fadeInOut(f, 555, 592, 718, 744);
  const statAfricaO = fadeInOut(f, 760, 798, 918, 944);
  const toggleProgress = range(f, 1288, 1320);
  const toggleOpacity = fadeInOut(f, 1268, 1292, 1318, 1340);
  const checklistOpacity = fadeInOut(f, 1332, 1360, 1400, 1424);
  const ticks: [number, number, number] = [range(f, 1364, 1384), range(f, 1384, 1404), range(f, 1402, 1422)];
  const newYearProgress = range(f, 1340, 1378);

  const cam1 = CameraRig.lerp(CameraRig.frame(1.0, 540, 960), CameraRig.frame(1.03, 550, 955), easeInOut(range(f, 0, 120)));
  const cam2 = CameraRig.lerp(cam1, CameraRig.frame(1.10, 600, 960), easeInOut(range(f, 240, 400)));
  const cam3 = CameraRig.lerp(cam2, CameraRig.frame(0.92, 540, 940), easeInOut(range(f, 543, 660)));
  const cam4 = CameraRig.lerp(cam3, CameraRig.frame(1.0, 540, 960), easeInOut(range(f, 946, 1086)));
  const cam5 = CameraRig.lerp(cam4, CameraRig.frame(1.06, 580, 960), easeInOut(range(f, 1098, 1240)));
  const camera = CameraRig.lerp(cam5, CameraRig.frame(1.0, 540, 960), easeInOut(range(f, 1262, 1400)));

  const sub = getSubtitle(f);

  return (
    <g>
      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} />
      <Camera zoom={camera.zoom} cx={camera.cx} cy={camera.cy}>
        <Studio frame={f} />
        <Plinth x={790} topY={1260} />
        <TextReadyPhone x={790} y={1040} frame={f} rows={phoneRows} scale={1.05} />
        <OfferCard x={90} y={540} open={offerCardOpen} scale={1} />
        <CaptionCard opacity={captionO} />

        {f >= 418 && f < 543 && (
          <g opacity={fadeInOut(f, 425, 455, 512, 540)}>
            {[
              { label: 'OFFER', targetY: 438 },
              { label: 'CONDITIONS', targetY: 548 },
              { label: 'CONTACT ROUTE', targetY: 658 },
            ].map((row, i) => {
              const p = easeOut(range(f, 425 + i * 34, 475 + i * 34));
              const x = 590 + (1 - p) * 40;
              const y = row.targetY + (1 - p) * 300;
              return (
                <g key={row.label} transform={`translate(${x} ${y})`} opacity={p}>
                  <rect width={380} height={82} rx={14} fill={BRAND.white} stroke={BRAND.green} strokeWidth={3} />
                  <circle cx={28} cy={41} r={8} fill={BRAND.gold} />
                  <text x={52} y={50} fill={BRAND.greenDark} fontSize={22} fontFamily={FONTS.body} fontWeight={700}>{row.label}</text>
                </g>
              );
            })}
          </g>
        )}

        {f >= 280 && f < 405 && (
          <VisitorGlyph
            x={keyframes(f, [[280, 790], [318, 790], [352, 862], [382, 862], [405, 790]])}
            y={keyframes(f, [[280, 720], [318, 960], [352, 960], [382, 1150], [405, 1020]])}
            tap={(f > 312 && f < 330) || (f > 348 && f < 366) ? Math.sin(range(f, f > 330 ? 348 : 312, f > 330 ? 366 : 330) * Math.PI) : 0}
            opacity={fadeInOut(f, 282, 304, 384, 404)}
          />
        )}

        <StatCard
          y={620} big="WORLD 76%" small="internet use · 2026"
          source="ITU · FACTS AND FIGURES 2026" limit="population estimate"
          opacity={statWorldO}
        />
        <StatCard
          y={660} big="AFRICA 42%" small="ITU Africa region · 2026"
          source="ITU · NOT NIGERIA ALONE" limit="Not buyers · not connection quality"
          opacity={statAfricaO}
        />

        <AutoplayToggle x={790} y={700} progress={toggleProgress} opacity={toggleOpacity} />
        <ChecklistCard x={560} y={520} ticks={ticks} opacity={checklistOpacity} />

        <Presenter
          x={presenterX} floorY={1500} scale={presenterScale} facing={1}
          pose={pose} t={t} walkPhase={walkPhase}
          pointAt={pointAt} expressionOverride={expression}
        />
      </Camera>

      <KineticText text="Your product post loaded." x={540} y={330} size={54} progress={range(f, 8, 24)} exit={range(f, 48, 60)} fromX={-50} />
      <KineticText text="The offer did not." x={540} y={402} size={68} color={BRAND.green} progress={range(f, 58, 76)} exit={range(f, 94, 110)} fromX={50} />
      <KineticText text="The video hangs." x={540} y={340} size={64} progress={range(f, 132, 150)} exit={range(f, 220, 240)} />
      <KineticText text="Looking for three things." x={540} y={340} size={50} color={BRAND.green} progress={range(f, 286, 306)} exit={range(f, 372, 394)} />
      <KineticText text="World: 76%" x={540} y={340} size={62} progress={range(f, 560, 582)} exit={range(f, 700, 724)} />
      <KineticText text="Africa region: 42%" x={540} y={336} size={56} color={BRAND.green} progress={range(f, 768, 790)} exit={range(f, 900, 926)} />
      <KineticText text="Not Nigeria. Not buyers." x={540} y={398} size={44} display={false} progress={range(f, 836, 858)} exit={range(f, 908, 932)} />
      <KineticText text="Those figures cannot tell you why." x={540} y={340} size={46} progress={range(f, 956, 980)} exit={range(f, 1058, 1082)} />
      <KineticText text="Put it in text." x={540} y={346} size={68} color={BRAND.green} progress={range(f, 1110, 1134)} exit={range(f, 1220, 1246)} />
      <KineticText text="Playback off." x={540} y={322} size={60} progress={range(f, 1272, 1294)} exit={range(f, 1328, 1344)} />
      <KineticText text="What can you read?" x={540} y={392} size={60} color={BRAND.green} progress={range(f, 1346, 1368)} exit={range(f, 1398, 1424)} />

      <NewYearGraphic progress={newYearProgress} frame={f} />

      <rect x={72} y={1810} width={936} height={4} fill={BRAND.green} opacity={0.22} />
      <rect x={72} y={1810} width={936 * (f / (REWORK_TOTAL_FRAMES - 1))} height={4} fill={BRAND.gold} />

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

      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} opacity={smooth(range(f, 1435, 1460)) * 0.32} />
    </g>
  );
};
