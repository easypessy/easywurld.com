import React from 'react';
import { BRAND, FONTS, VIDEO } from '../theme';
import { clamp, easeInOut, easeOut, fadeInOut, keyframes, range, smooth } from '../motion';
import { Presenter } from '../Presenter';
import {
  Camera, CameraRig, InterfaceDemo, KineticText, OfferCard, Plinth, StalledPhone, Studio, Subtitle,
} from '../Environment';

/** Timed shot blueprint — also used as the production storyboard data. */
export const PROOF_SHOTS = [
  {
    id: 'P1', start: 0, end: 45, purpose: 'Establish environment; presenter enters with purposeful movement',
    presenter: 'Walks in from left, three-quarter orientation, floor contact and arm swing',
    camera: 'Static wide, slight tracking', onScreen: 'The video stalls.',
  },
  {
    id: 'P2', start: 45, end: 90, purpose: 'Problem becomes visible; presenter reacts and gestures',
    presenter: 'Plants feet, turns toward stalled phone, concerned then pointing',
    camera: 'Hold wide', onScreen: "Where's your offer?",
  },
  {
    id: 'P3', start: 90, end: 150, purpose: 'Presenter touches the object; object visibly responds',
    presenter: 'Steps closer, reaches and taps phone; offer rows illuminate sequentially',
    camera: 'Subtle push', onScreen: 'Offer · Conditions · Contact',
  },
  {
    id: 'P4', start: 150, end: 225, purpose: 'Transition into clearly labelled illustrative interface; one clear action',
    presenter: 'Steps aside as camera moves in; points at the next-step button',
    camera: 'Dolly in / pan to interface', onScreen: 'ILLUSTRATIVE INTERFACE · One clear next step',
  },
  {
    id: 'P5', start: 225, end: 300, purpose: 'Return to presenter and takeaway; clean finish',
    presenter: 'Camera pulls back; turns to viewer, pleased, points to takeaway',
    camera: 'Dolly out to wide', onScreen: 'Check your post without playing the video.',
  },
] as const;

export const PROOF_SFX_CUES = [
  { frame: 8, kind: 'step' }, { frame: 18, kind: 'step' }, { frame: 28, kind: 'step' }, { frame: 38, kind: 'step' },
  { frame: 52, kind: 'whoosh' },
  { frame: 96, kind: 'step' }, { frame: 106, kind: 'step' },
  { frame: 118, kind: 'click' },
  { frame: 155, kind: 'whoosh' },
  { frame: 194, kind: 'click' },
  { frame: 240, kind: 'chime' },
] as const;

/** Complementary, short sound-off phrases (not a transcript of full narration). */
export const PROOF_SUBTITLES: Array<{ start: number; end: number; line: string }> = [
  { start: 92, end: 149, line: 'Read the offer, conditions and contact.' },
  { start: 152, end: 224, line: 'Tap once to reach the details.' },
  { start: 228, end: 296, line: 'Check your own post with the video off.' },
];

const getSubtitle = (f: number) => {
  for (const cue of PROOF_SUBTITLES) {
    if (f >= cue.start && f < cue.end) {
      return { line: cue.line, opacity: fadeInOut(f, cue.start, cue.start + 6, cue.end - 6, cue.end) };
    }
  }
  return { line: '', opacity: 0 };
};

export interface ProofProps {
  frame: number;
  fps?: number;
  durationInFrames?: number;
  showSubtitles?: boolean;
  showSafeGuides?: boolean;
}

/** World-space points the presenter addresses with gaze and pointing arm. */
export const TARGETS = {
  stalledVideo: { x: 790, y: 960 },
  phoneTap: { x: 675, y: 985 },
  interfaceButton: { x: 540, y: 1320 },
  offerRows: { x: 790, y: 1180 },
} as const;

/**
 * 10-second proof-of-production (v1.1 §6 / v1.0 incremental test).
 * Frame-driven React/SVG composition: reusable Presenter, environment, props,
 * camera rig, kinetic typography and subtitles. Remotion-compatible API.
 */
export const ProofComposition: React.FC<ProofProps> = ({
  frame, showSubtitles = true, showSafeGuides = false,
}) => {
  const f = clamp(frame, 0, VIDEO.durationInFrames - 1);
  const t = f / VIDEO.fps;

  // Presenter path: enter (0-45), plant & react (45-90), approach (90-115),
  // tap (115-150), step aside beside interface (150-225), return & takeaway (225-300)
  const presenterX = keyframes(f, [
    [0, -160], [38, 300], [45, 330], [90, 330], [115, 370], [150, 370], [225, 350], [300, 350],
  ]);
  // Feet settle together at f=45 (phase = 45 * 0.42 ≈ 6π, sin ≈ 0).
  const walkPhase = (f < 45 ? f : f < 90 ? 45 : 45 + (Math.min(f, 114) - 90)) * 0.42;
  const presenterPose =
    f < 45 ? 'walk' :
    f < 60 ? 'concerned' :
    f < 90 ? 'point' :
    f < 115 ? 'walk' :
    f < 150 ? 'tap' :
    f < 255 ? 'pleased' : 'point';
  const presenterTarget =
    f >= 60 && f < 90 ? TARGETS.stalledVideo :
    f >= 115 && f < 150 ? TARGETS.phoneTap :
    f >= 255 ? TARGETS.offerRows : undefined;
  const presenterExpression =
    f >= 60 && f < 74 ? 'curious' :
    f >= 74 && f < 90 ? 'explaining' :
    f >= 255 ? 'explaining' : undefined;

  // Object response: spinner stops, readable rows illuminate sequentially
  const response = range(f, 112, 145);
  const offerCardOpen = easeOut(range(f, 120, 138)) * (1 - smooth(range(f, 150, 168)));
  const interfaceOpacity = smooth(range(f, 155, 174)) * (1 - smooth(range(f, 225, 242)));
  const buttonTap = range(f, 185, 205);

  // Camera: wide -> slight push -> interface focus -> pull back
  const cam = CameraRig.lerp(
    CameraRig.frame(1.0, 540, 960),
    CameraRig.frame(1.04, 560, 950),
    easeInOut(range(f, 90, 150)),
  );
  const cam2 = CameraRig.lerp(cam, CameraRig.frame(1.08, 540, 980), easeInOut(range(f, 150, 190)));
  const camera = CameraRig.lerp(cam2, CameraRig.frame(1.0, 540, 960), easeInOut(range(f, 225, 260)));

  const sub = getSubtitle(f);
  const studioAlpha = clamp(1 - interfaceOpacity);

  return (
    <g>
      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} />
      <Camera zoom={camera.zoom} cx={camera.cx} cy={camera.cy}>
        {/* Studio layer (crossfades to interface demo for shot 4) */}
        <g opacity={studioAlpha}>
          <Studio frame={f} />
          <Plinth x={790} topY={1260} />
          <StalledPhone x={790} y={1040} frame={f} response={response} scale={1.05} />
          <OfferCard x={90} y={520} open={offerCardOpen} scale={1} />
          <Presenter
            x={presenterX} floorY={1500} scale={1.15} facing={1}
            pose={presenterPose as any} t={t} walkPhase={walkPhase}
            pointAt={presenterTarget} expressionOverride={presenterExpression}
          />
        </g>

        {/* Illustrative interface demo layer */}
        <InterfaceDemo frame={f} tapProgress={buttonTap} opacity={interfaceOpacity} />

        {/* Presenter stays in the scene beside the interface, pointing at the button */}
        <Presenter
          x={150} floorY={1480} scale={0.82} facing={1}
          pose="point" t={t} pointAt={TARGETS.interfaceButton}
          expressionOverride="explaining"
          opacity={interfaceOpacity}
        />
      </Camera>

      {/* Kinetic words: short phrases tied to story beats, phone-safe placement */}
      <KineticText
        text="The video stalls."
        x={540} y={410} size={78}
        progress={range(f, 6, 22)} exit={range(f, 42, 56)} fromX={-60}
      />
      <KineticText
        text="Where's your offer?"
        x={540} y={410} size={74} color={BRAND.green}
        progress={range(f, 62, 78)} exit={range(f, 90, 104)} fromX={60}
      />
      <KineticText
        text="OFFER · CONDITIONS · CONTACT"
        x={540} y={330} size={36} display={false} color={BRAND.greenDark}
        progress={range(f, 118, 134)} exit={range(f, 150, 166)}
      />
      <KineticText
        text="One clear next step"
        x={540} y={290} size={54} color={BRAND.greenDark}
        progress={range(f, 162, 180)} exit={range(f, 212, 226)}
      />
      <KineticText
        text="Check your post"
        x={540} y={390} size={68} color={BRAND.greenDark}
        progress={range(f, 236, 252)} exit={range(f, 288, 300)}
      />
      <KineticText
        text="without playing the video."
        x={540} y={462} size={46} display={false} color={BRAND.green}
        progress={range(f, 244, 260)} exit={range(f, 288, 300)}
      />

      {/* Quiet brand rule at bottom, clean ending */}
      <rect x={72} y={1810} width={936} height={4} fill={BRAND.green} opacity={0.25} />
      <rect x={72} y={1810} width={936 * (f / (VIDEO.durationInFrames - 1))} height={4} fill={BRAND.gold} />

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

      {/* Clean finish: brief beige veil, no abrupt cut */}
      <rect width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} opacity={smooth(range(f, 292, 300)) * 0.35} />
      <text x={VIDEO.width - 72} y={1856} textAnchor="end" fill={BRAND.greenDark} opacity={0.55} fontSize={18} fontFamily={FONTS.body}>
        EASYWURLD · PROOF
      </text>
    </g>
  );
};
