import React from 'react';
import { BRAND } from './theme';

export type Expression = 'neutral' | 'curious' | 'concerned' | 'explaining' | 'pleased';
export type PoseName = 'idle' | 'walk' | 'point' | 'pointLow' | 'gesture' | 'tap' | 'concerned' | 'pleased' | 'explain';

export interface Pose {
  leftHip: number;
  rightHip: number;
  leftKnee: number;
  rightKnee: number;
  leftShoulder: number;
  leftElbow: number;
  rightShoulder: number;
  rightElbow: number;
  lean: number;
  headTilt: number;
  headTurn: number;
  bob: number;
  expression: Expression;
  hand: 'relaxed' | 'point' | 'open' | 'tap';
}

const rad = (d: number) => (d * Math.PI) / 180;
const joint = (x: number, y: number, angleDeg: number, len: number) => ({
  x: x + Math.sin(rad(angleDeg)) * len,
  y: y + Math.cos(rad(angleDeg)) * len,
});

export function getPose(name: PoseName, t = 0, walkPhase = 0): Pose {
  const base: Pose = {
    leftHip: 3, rightHip: -3, leftKnee: -4, rightKnee: -4,
    leftShoulder: -6, leftElbow: -10, rightShoulder: 6, rightElbow: -10,
    lean: 0, headTilt: 0, headTurn: 0, bob: 0,
    expression: 'neutral', hand: 'relaxed',
  };
  switch (name) {
    case 'walk': {
      const s = Math.sin(walkPhase);
      return {
        ...base,
        leftHip: 27 * s,
        rightHip: -27 * s,
        leftKnee: -Math.max(0, s) * 36 - 4,
        rightKnee: -Math.max(0, -s) * 36 - 4,
        leftShoulder: -22 * s + 4,
        leftElbow: -14,
        rightShoulder: 22 * s + 4,
        rightElbow: -14,
        lean: 5,
        headTilt: -1,
        bob: -Math.abs(s) * 13,
        expression: 'neutral',
      };
    }
    case 'point':
      return {
        ...base,
        rightShoulder: 97,
        rightElbow: -7,
        leftShoulder: -16,
        leftElbow: -12,
        lean: 3,
        headTurn: 6,
        expression: 'explaining',
        hand: 'point',
      };
    case 'pointLow':
      return {
        ...base,
        rightShoulder: 52,
        rightElbow: -6,
        leftShoulder: -14,
        leftElbow: -12,
        lean: 4,
        headTurn: 8,
        expression: 'explaining',
        hand: 'point',
      };
    case 'gesture':
    case 'explain': {
      const w = Math.sin(t * 3.2) * 5;
      return {
        ...base,
        bob: Math.sin(t * 2.2) * 1.5,
        rightShoulder: 40 + w,
        rightElbow: -18,
        leftShoulder: -36 - w,
        leftElbow: 18,
        lean: 2,
        expression: 'explaining',
        hand: 'open',
      };
    }
    case 'tap': {
      const w = Math.sin(t * 9) * 7;
      return {
        ...base,
        rightShoulder: 82 + w,
        rightElbow: -24,
        leftShoulder: -12,
        leftElbow: -14,
        lean: 9,
        headTilt: 4,
        headTurn: 8,
        expression: 'curious',
        hand: 'tap',
      };
    }
    case 'concerned':
      return {
        ...base,
        rightShoulder: 30,
        rightElbow: -76,
        leftShoulder: -18,
        leftElbow: -12,
        lean: -4,
        headTilt: -7,
        headTurn: 6,
        expression: 'concerned',
        hand: 'open',
      };
    case 'pleased':
      return {
        ...base,
        rightShoulder: 14,
        rightElbow: -12,
        leftShoulder: -12,
        leftElbow: -10,
        expression: 'pleased',
        hand: 'open',
      };
    default:
      return base;
  }
}

const Limb: React.FC<{
  x1: number; y1: number; x2: number; y2: number;
  width: number; color: string; outline?: string; highlight?: string;
}> = ({ x1, y1, x2, y2, width, color, outline = '#241A15', highlight }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={outline} strokeWidth={width + 6} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeLinecap="round" />
    {highlight && (
      <line
        x1={x1 - width * 0.18} y1={y1} x2={x2 - width * 0.18} y2={y2}
        stroke={highlight} strokeWidth={width * 0.22} strokeLinecap="round" opacity={0.35}
      />
    )}
  </g>
);

const Hand: React.FC<{ x: number; y: number; angle: number; kind: Pose['hand']; skin: string }> = ({
  x, y, angle, kind, skin,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${180 - angle})`}>
    <circle cx={0} cy={8} r={17} fill={skin} stroke="#241A15" strokeWidth={3} />
    {kind === 'point' ? (
      <g>
        <rect x={-6} y={-52} width={13} height={52} rx={6.5} fill={skin} stroke="#241A15" strokeWidth={3} />
        <ellipse cx={11} cy={-4} rx={10} ry={14} fill={skin} stroke="#241A15" strokeWidth={2.5} />
      </g>
    ) : kind === 'open' ? (
      <g>
        <rect x={-16} y={-20} width={32} height={30} rx={12} fill={skin} stroke="#241A15" strokeWidth={3} />
        <line x1={-7} y1={-16} x2={-7} y2={2} stroke="#5E3822" strokeWidth={2} opacity={0.6} />
        <line x1={2} y1={-17} x2={2} y2={2} stroke="#5E3822" strokeWidth={2} opacity={0.6} />
      </g>
    ) : null}
  </g>
);

const Head: React.FC<{ expression: Expression; headTurn: number; headTilt: number }> = ({
  expression, headTurn, headTilt,
}) => {
  const brow =
    expression === 'concerned' ? { l: -12, r: 12, y: -14 } :
    expression === 'curious' ? { l: -14, r: -2, y: -16 } :
    expression === 'explaining' ? { l: -6, r: 6, y: -17 } :
    expression === 'pleased' ? { l: -3, r: 3, y: -15 } :
    { l: -4, r: 4, y: -16 };

  const mouth =
    expression === 'concerned' ? 'M -18 34 Q 0 24 18 34' :
    expression === 'curious' ? 'M -13 32 Q 0 38 14 30' :
    expression === 'explaining' ? 'M -19 29 Q 0 41 19 29' :
    expression === 'pleased' ? 'M -22 27 Q 0 46 22 27' :
    'M -16 32 Q 0 36 16 32';

  const eyeShift = headTurn * 0.6;

  return (
    <g transform={`translate(${headTurn * 0.7} 0) rotate(${headTilt} 0 0)`}>
      {/* ears */}
      <ellipse cx={-52} cy={4} rx={11} ry={17} fill={BRAND.skinShade} stroke="#241A15" strokeWidth={3} />
      <ellipse cx={52} cy={4} rx={11} ry={17} fill={BRAND.skinShade} stroke="#241A15" strokeWidth={3} />
      {/* face */}
      <path
        d="M -49 -32 C -51 -66 51 -66 49 -32 L 47 20 C 45 55 24 72 0 72 C -24 72 -45 55 -47 20 Z"
        fill={BRAND.skin} stroke="#241A15" strokeWidth={3.5}
      />
      <path d="M -38 -26 C -30 -52 25 -56 38 -32" fill="none" stroke={BRAND.skinLight} strokeWidth={9} opacity={0.45} strokeLinecap="round" />
      {/* close-cropped hair with subtle grey temples */}
      <path
        d="M -50 -26 C -54 -78 54 -78 50 -26 C 44 -42 30 -46 16 -44 C 2 -52 -26 -48 -38 -40 C -44 -36 -47 -31 -50 -26 Z"
        fill={BRAND.hair} stroke="#241A15" strokeWidth={2}
      />
      <path d="M -48 -28 C -46 -40 -41 -45 -35 -47" fill="none" stroke={BRAND.hairGrey} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
      <path d="M 48 -28 C 46 -40 41 -45 35 -47" fill="none" stroke={BRAND.hairGrey} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
      {/* short beard + moustache */}
      <path
        d="M -43 14 C -42 48 -22 74 0 74 C 22 74 42 48 43 14 C 36 32 26 42 14 46 C 8 42 -8 42 -14 46 C -26 42 -36 32 -43 14 Z"
        fill={BRAND.hair} opacity={0.94}
      />
      <path d="M -21 22 Q 0 15 21 22 Q 0 28 -21 22 Z" fill={BRAND.hair} />
      {/* brows */}
      <line x1={-30} y1={brow.y} x2={-10} y2={brow.y + brow.l * 0.35} stroke="#1B1411" strokeWidth={6} strokeLinecap="round" />
      <line x1={10} y1={brow.y + brow.r * 0.35} x2={30} y2={brow.y} stroke="#1B1411" strokeWidth={6} strokeLinecap="round" />
      {/* eyes */}
      <ellipse cx={-20 + eyeShift} cy={-2} rx={5.5} ry={6} fill="#17110E" />
      <ellipse cx={20 + eyeShift} cy={-2} rx={5.5} ry={6} fill="#17110E" />
      <circle cx={-22 + eyeShift} cy={-4} r={1.8} fill="#FFF" opacity={0.9} />
      <circle cx={18 + eyeShift} cy={-4} r={1.8} fill="#FFF" opacity={0.9} />
      {/* nose */}
      <path d="M 0 0 Q 5 16 -2 20" fill="none" stroke={BRAND.skinShade} strokeWidth={3.5} strokeLinecap="round" />
      {/* mouth */}
      <path d={mouth} fill="none" stroke="#3B2117" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

export interface PresenterProps {
  x: number;
  floorY: number;
  scale?: number;
  facing?: 1 | -1;
  pose: PoseName;
  t?: number;
  walkPhase?: number;
  opacity?: number;
  /** Aim the right arm and gaze at a specific world-space point (object or UI). */
  pointAt?: { x: number; y: number };
  /** Override the expression from the pose preset for a specific story beat. */
  expressionOverride?: Expression;
}

/**
 * Articulated 2D/2.5D vector presenter, canonical design EW-PRESENTER-01.
 * Local coordinates: feet at y=0, head top near y=-715.
 * All limbs are forward-kinematic from joint rotations, so walking, turning,
 * pointing, tapping and reacting are real frame-by-frame motion.
 */
export const Presenter: React.FC<PresenterProps> = ({
  x, floorY, scale = 1, facing = 1, pose, t = 0, walkPhase = 0, opacity = 1,
  pointAt, expressionOverride,
}) => {
  const p = getPose(pose, t, walkPhase);
  if (expressionOverride) p.expression = expressionOverride;
  if (pointAt) {
    // Right shoulder in world space, then aim the limb and gaze at the target.
    const sx = x + facing * scale * 86;
    const sy = floorY + scale * (-556 + p.bob);
    const dx = (pointAt.x - sx) / facing;
    const dy = pointAt.y - sy;
    const aim = Math.max(-12, Math.min(125, (Math.atan2(dx, dy) * 180) / Math.PI));
    if (pose === 'tap') {
      p.rightShoulder = aim - 10 + Math.sin(t * 9) * 4;
      p.rightElbow = -16;
      p.hand = 'tap';
    } else {
      p.rightShoulder = aim;
      p.rightElbow = -6;
      p.hand = 'point';
    }
    p.headTurn = Math.max(-8, Math.min(10, dx / 130));
    p.headTilt = Math.max(-4, Math.min(6, dy / 260));
    p.lean = Math.max(0, Math.min(8, dx / 220));
  }
  const hipY = -330 + p.bob;
  const shoulderY = -556 + p.bob;
  const neckY = -584 + p.bob;
  const headY = -648 + p.bob;

  const lHip = { x: -38, y: hipY };
  const rHip = { x: 38, y: hipY };
  const lShoulder = { x: -86, y: shoulderY };
  const rShoulder = { x: 86, y: shoulderY };

  const lKnee = joint(lHip.x, lHip.y, p.leftHip, 166);
  const rKnee = joint(rHip.x, rHip.y, p.rightHip, 166);
  const lAnkle = joint(lKnee.x, lKnee.y, p.leftHip + p.leftKnee, 158);
  const rAnkle = joint(rKnee.x, rKnee.y, p.rightHip + p.rightKnee, 158);

  const lElbow = joint(lShoulder.x, lShoulder.y, p.leftShoulder, 118);
  const rElbow = joint(rShoulder.x, rShoulder.y, p.rightShoulder, 118);
  const lWrist = joint(lElbow.x, lElbow.y, p.leftShoulder + p.leftElbow, 104);
  const rWrist = joint(rElbow.x, rElbow.y, p.rightShoulder + p.rightElbow, 104);

  return (
    <g transform={`translate(${x} ${floorY}) scale(${scale * facing} ${scale})`} opacity={opacity}>
      {/* soft ground contact shadow */}
      <ellipse cx={0} cy={4} rx={112} ry={17} fill="#3D2A18" opacity={0.16} />

      {/* legs: back first, then front */}
      <g>
        <Limb x1={lHip.x} y1={lHip.y} x2={lKnee.x} y2={lKnee.y} width={58} color={BRAND.trousers} outline="#0C1011" highlight="#2B3336" />
        <Limb x1={lKnee.x} y1={lKnee.y} x2={lAnkle.x} y2={lAnkle.y} width={48} color={BRAND.trousers} outline="#0C1011" highlight="#2B3336" />
        <path d={`M ${lAnkle.x - 28} ${lAnkle.y - 8} Q ${lAnkle.x + 14} ${lAnkle.y - 16} ${lAnkle.x + 52} ${lAnkle.y + 8} L ${lAnkle.x + 52} ${lAnkle.y + 18} L ${lAnkle.x - 30} ${lAnkle.y + 18} Z`} fill={BRAND.shoe} stroke="#0B0908" strokeWidth={3} />
        <Limb x1={rHip.x} y1={rHip.y} x2={rKnee.x} y2={rKnee.y} width={60} color={BRAND.trousers} outline="#0C1011" highlight="#2B3336" />
        <Limb x1={rKnee.x} y1={rKnee.y} x2={rAnkle.x} y2={rAnkle.y} width={50} color={BRAND.trousers} outline="#0C1011" highlight="#2B3336" />
        <path d={`M ${rAnkle.x - 28} ${rAnkle.y - 8} Q ${rAnkle.x + 14} ${rAnkle.y - 16} ${rAnkle.x + 54} ${rAnkle.y + 8} L ${rAnkle.x + 54} ${rAnkle.y + 18} L ${rAnkle.x - 30} ${rAnkle.y + 18} Z`} fill={BRAND.shoe} stroke="#0B0908" strokeWidth={3} />
      </g>

      {/* torso group with lean */}
      <g transform={`rotate(${p.lean} 0 ${hipY})`}>
        {/* white crew-neck tee */}
        <path
          d={`M -70 ${shoulderY - 8} Q 0 ${shoulderY - 28} 70 ${shoulderY - 8} L 62 ${hipY + 12} Q 0 ${hipY + 26} -62 ${hipY + 12} Z`}
          fill={BRAND.white} stroke="#241A15" strokeWidth={3}
        />
        {/* open collarless deep-green overshirt panels */}
        <path
          d={`M -92 ${shoulderY - 14} Q -58 ${shoulderY - 30} -22 ${shoulderY - 22} L -18 ${hipY + 30} L -74 ${hipY + 28} Q -94 ${hipY - 100} -92 ${shoulderY - 14} Z`}
          fill={BRAND.green} stroke="#0A2B21" strokeWidth={3.5}
        />
        <path
          d={`M 92 ${shoulderY - 14} Q 58 ${shoulderY - 30} 22 ${shoulderY - 22} L 18 ${hipY + 30} L 74 ${hipY + 28} Q 94 ${hipY - 100} 92 ${shoulderY - 14} Z`}
          fill={BRAND.green} stroke="#0A2B21" strokeWidth={3.5}
        />
        <path d={`M -78 ${hipY - 78} L -34 ${hipY - 78} L -34 ${hipY - 58} L -78 ${hipY - 58} Z`} fill={BRAND.greenSoft} opacity={0.45} stroke="#0A2B21" strokeWidth={2} />
        <path d={`M 34 ${hipY - 78} L 78 ${hipY - 78} L 78 ${hipY - 58} L 34 ${hipY - 58} Z`} fill={BRAND.greenSoft} opacity={0.45} stroke="#0A2B21" strokeWidth={2} />
        {/* neck */}
        <rect x={-22} y={neckY - 20} width={44} height={56} rx={18} fill={BRAND.skinShade} stroke="#241A15" strokeWidth={3} />
        {/* left arm (sleeve + forearm + hand, restrained gold watch on left wrist) */}
        <Limb x1={lShoulder.x} y1={lShoulder.y} x2={lElbow.x} y2={lElbow.y} width={48} color={BRAND.green} outline="#0A2B21" highlight={BRAND.greenSoft} />
        <Limb x1={lElbow.x} y1={lElbow.y} x2={lWrist.x} y2={lWrist.y} width={38} color={BRAND.skin} outline="#241A15" highlight={BRAND.skinLight} />
        <circle cx={lWrist.x} cy={lWrist.y} r={19} fill="none" stroke={BRAND.gold} strokeWidth={7} />
        <Hand x={lWrist.x} y={lWrist.y} angle={p.leftShoulder + p.leftElbow} kind="relaxed" skin={BRAND.skin} />
        {/* right arm */}
        <Limb x1={rShoulder.x} y1={rShoulder.y} x2={rElbow.x} y2={rElbow.y} width={48} color={BRAND.green} outline="#0A2B21" highlight={BRAND.greenSoft} />
        <Limb x1={rElbow.x} y1={rElbow.y} x2={rWrist.x} y2={rWrist.y} width={38} color={BRAND.skin} outline="#241A15" highlight={BRAND.skinLight} />
        <Hand x={rWrist.x} y={rWrist.y} angle={p.rightShoulder + p.rightElbow} kind={p.hand} skin={BRAND.skin} />
        {/* head */}
        <g transform={`translate(0 ${headY})`}>
          <Head expression={p.expression} headTurn={p.headTurn} headTilt={p.headTilt} />
        </g>
      </g>
    </g>
  );
};
