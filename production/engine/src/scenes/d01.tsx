import React from 'react';
import { BRAND, FONTS, VIDEO } from '../theme';
import { clamp, easeInOut, easeOut, fadeInOut, keyframes, range, smooth } from '../motion';
import { Presenter } from '../Presenter';
import {
  AutoplayToggle, Camera, CameraRig, ChecklistCard, InterfaceDemo, KineticText, NewYearGraphic,
  OfferCard, Plinth, StalledPhone, Studio, Subtitle, VisitorGlyph,
} from '../Environment';

export const D01_FPS = 30;
export const D01_TOTAL_FRAMES = 1650; // 55.0 s
export const D01_SCENES = [
  { id: 'D01-1', start: 0, end: 123, purpose: 'Hook: stalled video, missing offer', words: "The video stalls. Where's your offer?" },
  { id: 'D01-2', start: 123, end: 460, purpose: 'Problem becomes visible through a visitor pointer', words: 'Nothing readable.' },
  { id: 'D01-3', start: 460, end: 728, purpose: 'Truthful framing; three readable cards float out', words: 'Offer · Conditions · Contact' },
  { id: 'D01-4', start: 728, end: 1023, purpose: 'Demonstration: tap, illuminate, labelled illustrative interface', words: 'Only what you can support.' },
  { id: 'D01-5', start: 1023, end: 1322, purpose: 'Self-test: autoplay off, illustrative checklist', words: 'Test it with playback off.' },
  { id: 'D01-6', start: 1322, end: 1650, purpose: 'Resolution, relevant CTA, Happy New Year 2027 graphic', words: 'Check your post without playing the video.' },
] as const;

export const D01_TARGETS = {
  stalledVideo: { x: 790, y: 960 },
  dashedRows: { x: 790, y: 1180 },
  floatingRows: { x: 600, y: 560 },
  phoneTap: { x: 675, y: 985 },
  interfaceButton: { x: 620, y: 1320 },
  autoplayToggle: { x: 790, y: 700 },
  checklist: { x: 640, y: 700 },
  offerRows: { x: 790, y: 1180 },
} as const;

const D01_SUBTITLES = [
  { start: 150, end: 445, line: 'Offer, conditions, contact — none readable.' },
  { start: 480, end: 710, line: "A stalled video isn't proof of disinterest." },
  { start: 750, end: 1000, line: 'Put the real details in text too.' },
  { start: 1040, end: 1310, line: 'Switch autoplay off and read like a stranger.' },
  { start: 1335, end: 1560, line: 'Start with one post today.' },
];

const getSubtitle = (f: number) => {
  for (const c of D01_SUBTITLES) {
    if (f >= c.start && f < c.end) {
      return { line: c.line, opacity: fadeInOut(f, c.start, c.start + 8, c.end - 8, c.end) };
    }
  }
  return { line: '', opacity: 0 };
};

export interface D01Props {
  frame: number;
  showSubtitles?: boolean;
  showSafeGuides?: boolean;
}

/** Full 55-second D01 remake — same reusable React components as the approved proof. */
export const D01Composition: React.FC<D01Props> = ({
  frame, showSubtitles = true, showSafeGuides = false,
}) => {
  const f = clamp(frame, 0, D01_TOTAL_FRAMES - 1);
  const t = f / D01_FPS;

  // Presenter path: only motivated steps (entrance, reveal of the three cards, closing CTA).
  // Otherwise he stays planted and moves only with the graphics — no filler pacing in empty space.
  const presenterX = keyframes(f, [
    [0, -160], [38, 300], [45, 330],
    [460, 330], [490, 370], [728, 370],
    [1322, 370], [1355, 410], [1650, 410],
  ]);
  const presenterScale = f >= 460 && f < 728 ? 1.05 : 1.15;
  const walkPhase =
    f < 45 ? f * 0.42 :
    f < 460 ? 45 * 0.42 :
    f < 490 ? 45 * 0.42 + (f - 460) * 0.42 :
    f < 1322 ? 45 * 0.42 + 30 * 0.42 :
    f < 1355 ? 45 * 0.42 + 30 * 0.42 + (f - 1322) * 0.42 : 0;

  let pose: any = 'idle';
  let pointAt: { x: number; y: number } | undefined;
  let expression: any = undefined;
  if (f < 45) pose = 'walk';
  else if (f < 60) { pose = 'concerned'; expression = 'concerned'; }
  else if (f < 123) { pose = 'point'; pointAt = D01_TARGETS.stalledVideo; expression = f < 78 ? 'curious' : 'explaining'; }
  else if (f < 200) { pose = 'concerned'; expression = 'concerned'; }
  else if (f < 300) { pose = 'idle'; expression = 'concerned'; }
  else if (f < 460) { pose = 'point'; pointAt = D01_TARGETS.dashedRows; expression = 'concerned'; }
  else if (f < 490) pose = 'walk';
  else if (f < 560) { pose = 'explain'; expression = 'explaining'; }
  else if (f < 728) { pose = 'point'; pointAt = D01_TARGETS.floatingRows; expression = 'explaining'; }
  else if (f < 760) { pose = 'idle'; expression = 'explaining'; }
  else if (f < 900) { pose = 'tap'; pointAt = D01_TARGETS.phoneTap; expression = 'curious'; }
  else if (f < 1045) { pose = 'point'; pointAt = D01_TARGETS.interfaceButton; expression = 'explaining'; }
  else if (f < 1120) { pose = 'tap'; pointAt = D01_TARGETS.autoplayToggle; expression = 'curious'; }
  else if (f < 1200) { pose = 'explain'; expression = 'curious'; }
  else if (f < 1322) { pose = 'point'; pointAt = D01_TARGETS.checklist; expression = 'explaining'; }
  else if (f < 1355) pose = 'walk';
  else if (f < 1450) { pose = 'pleased'; expression = 'pleased'; }
  else { pose = 'point'; pointAt = D01_TARGETS.offerRows; expression = 'explaining'; }

  // Object responses
  const phoneResponse = range(f, 800, 900);
  const offerCardOpen = easeOut(range(f, 840, 900)) * (1 - smooth(range(f, 900, 940)));
  const interfaceOpacity = smooth(range(f, 890, 930)) * (1 - smooth(range(f, 1010, 1045)));
  const buttonTap = range(f, 945, 980);
  const toggleProgress = range(f, 1060, 1090);
  const toggleOpacity = fadeInOut(f, 1045, 1060, 1120, 1140);
  const checklistOpacity = fadeInOut(f, 1130, 1150, 1300, 1322);
  const ticks: [number, number, number] = [range(f, 1160, 1180), range(f, 1195, 1215), range(f, 1230, 1250)];
  const newYearProgress = range(f, 1460, 1495);

  // Deliberate camera: entrance hold -> WIDE ZOOM-OUT at the quiet beat ->
  // push in to inspect dashed rows -> reveal cards -> interface push -> wide.
  const cam1 = CameraRig.lerp(CameraRig.frame(1.0, 540, 960), CameraRig.frame(1.03, 550, 955), easeInOut(range(f, 0, 120)));
  const wideOut = CameraRig.lerp(cam1, CameraRig.frame(0.88, 540, 920), easeInOut(range(f, 123, 230)));
  const cam2 = CameraRig.lerp(wideOut, CameraRig.frame(1.10, 600, 960), easeInOut(range(f, 300, 440)));
  const cam3 = CameraRig.lerp(cam2, CameraRig.frame(1.0, 540, 960), easeInOut(range(f, 460, 560)));
  const cam4 = CameraRig.lerp(cam3, CameraRig.frame(1.05, 560, 960), easeInOut(range(f, 728, 900)));
  const cam5 = CameraRig.lerp(cam4, CameraRig.frame(1.0, 540, 960), easeInOut(range(f, 1023, 1120)));
  const camera = cam5;

  const studioAlpha = clamp(1 - interfaceOpacity);
  const sub = getSubtitle(f);

  return (
    <g>
      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} />
      <Camera zoom={camera.zoom} cx={camera.cx} cy={camera.cy}>
        <g opacity={studioAlpha}>
          <Studio frame={f} />
          <Plinth x={790} topY={1260} />
          <StalledPhone x={790} y={1040} frame={f} response={phoneResponse} scale={1.05} />
          <OfferCard x={90} y={520} open={offerCardOpen} scale={1} />

          {/* Scene 3: readable rows float out of the phone into clean cards */}
          {f >= 480 && f < 728 && (
            <g opacity={fadeInOut(f, 485, 525, 700, 728)}>
              {['OFFER — what is included', 'CONDITIONS — what applies', 'CONTACT — a monitored route'].map((line, i) => {
                const p = easeOut(range(f, 490 + i * 22, 540 + i * 22));
                const x = 580 + (1 - p) * 180;
                const y = 440 + i * 110 + (1 - p) * 280;
                return (
                  <g key={i} transform={`translate(${x} ${y})`} opacity={p}>
                    <rect width={400} height={82} rx={14} fill={BRAND.white} stroke={BRAND.green} strokeWidth={3} />
                    <circle cx={28} cy={41} r={8} fill={BRAND.gold} />
                    <text x={52} y={48} fill={BRAND.greenDark} fontSize={20} fontFamily={FONTS.body} fontWeight={700}>{line}</text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Scene 2: abstract visitor pointer inspects the stalled post */}
          {f >= 130 && f < 450 && (
            <VisitorGlyph
              x={keyframes(f, [[130, 790], [190, 790], [250, 860], [310, 860], [370, 790], [450, 790]])}
              y={keyframes(f, [[130, 720], [190, 960], [250, 960], [310, 1150], [370, 1150], [450, 1000]])}
              tap={f > 185 && f < 205 ? Math.sin(range(f, 185, 205) * Math.PI) : 0}
              opacity={fadeInOut(f, 130, 150, 425, 450)}
            />
          )}

          {/* Scene 5: autoplay toggle + illustrative self-check */}
          <AutoplayToggle x={790} y={700} progress={toggleProgress} opacity={toggleOpacity} />
          <ChecklistCard x={560} y={520} ticks={ticks} opacity={checklistOpacity} />

          <Presenter
            x={presenterX} floorY={1500} scale={presenterScale} facing={1}
            pose={pose} t={t} walkPhase={walkPhase}
            pointAt={pointAt} expressionOverride={expression}
          />
        </g>

        {/* Scene 4: enlarged labelled illustrative interface */}
        <InterfaceDemo frame={f} tapProgress={buttonTap} opacity={interfaceOpacity} cx={620} />
        <Presenter
          x={110} floorY={1500} scale={0.78} facing={1}
          pose="point" t={t} pointAt={D01_TARGETS.interfaceButton}
          expressionOverride="explaining" opacity={interfaceOpacity}
        />
      </Camera>

      {/* Kinetic typography: short phrases tied to story beats */}
      <KineticText text="The video stalls." x={540} y={400} size={78} progress={range(f, 8, 24)} exit={range(f, 52, 66)} fromX={-60} />
      <KineticText text="Where's your offer?" x={540} y={400} size={74} color={BRAND.green} progress={range(f, 62, 78)} exit={range(f, 112, 124)} fromX={60} />
      <KineticText text="Someone opens your post." x={540} y={340} size={52} color={BRAND.greenDark} progress={range(f, 135, 150)} exit={range(f, 235, 248)} />
      <KineticText text="The video hangs." x={540} y={340} size={64} color={BRAND.greenDark} progress={range(f, 248, 262)} exit={range(f, 315, 328)} />
      <KineticText text="Nothing readable." x={540} y={340} size={64} color={BRAND.greenDark} progress={range(f, 328, 342)} exit={range(f, 430, 452)} />
      <KineticText text="Still readable." x={540} y={340} size={64} color={BRAND.green} progress={range(f, 490, 515)} exit={range(f, 605, 625)} />
      <KineticText text="OFFER · CONDITIONS · CONTACT" x={540} y={340} size={34} display={false} progress={range(f, 620, 645)} exit={range(f, 705, 728)} />
      <KineticText text="Only what you can support." x={540} y={290} size={48} display={false} progress={range(f, 900, 925)} exit={range(f, 1000, 1023)} />
      <KineticText text="Test it with playback off." x={540} y={290} size={50} display={false} progress={range(f, 1050, 1075)} exit={range(f, 1165, 1190)} />
      <KineticText text="Check the route." x={540} y={290} size={54} progress={range(f, 1200, 1225)} exit={range(f, 1300, 1322)} />
      <KineticText text="Check your post" x={540} y={390} size={68} color={BRAND.greenDark} progress={range(f, 1350, 1375)} exit={range(f, 1550, 1580)} />
      <KineticText text="without playing the video." x={540} y={462} size={44} display={false} color={BRAND.green} progress={range(f, 1370, 1395)} exit={range(f, 1550, 1580)} />
      <KineticText text="EASYWURLD · CLEAR, HONEST DIGITAL SUPPORT" x={540} y={1610} size={24} display={false} color={BRAND.greenDark} progress={range(f, 1560, 1585)} />

      {/* Restrained Happy New Year 2027 graphic */}
      <NewYearGraphic progress={newYearProgress} frame={f} />

      <rect x={72} y={1810} width={936} height={4} fill={BRAND.green} opacity={0.22} />
      <rect x={72} y={1810} width={936 * (f / (D01_TOTAL_FRAMES - 1))} height={4} fill={BRAND.gold} />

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

      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} opacity={smooth(range(f, 1625, 1650)) * 0.32} />
    </g>
  );
};
