import React from 'react';
import { BRAND, FONTS, VIDEO } from './theme';
import { clamp, easeOut, lerp } from './motion';

/** Beige studio environment with soft daylight and a quiet caption zone. */
export const Studio: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = Math.sin(frame / 80) * 8;
  return (
    <g>
      <rect x={0} y={0} width={VIDEO.width} height={VIDEO.height} fill={BRAND.beige} />
      {/* architectural wall accent */}
      <path d={`M 70 150 L 1010 150 L 1010 ${1350} L 70 ${1350} Z`} fill={BRAND.beigeDeep} opacity={0.28} />
      <path d={`M 70 150 L 70 1350`} stroke={BRAND.green} strokeWidth={3} opacity={0.18} />
      <path d={`M 1010 150 L 1010 1350`} stroke={BRAND.green} strokeWidth={3} opacity={0.18} />
      <path d={`M 120 1350 A 180 180 0 0 1 480 1350`} fill="none" stroke={BRAND.green} strokeWidth={4} opacity={0.14} />
      {/* soft daylight shafts */}
      <polygon points={`${120 + drift},150 ${420 + drift},150 ${260 + drift},1350 ${70 + drift},1350`} fill="#FFF7E8" opacity={0.42} />
      <polygon points={`${680 - drift},150 ${920 - drift},150 ${820 - drift},1350 ${560 - drift},1350`} fill="#FFF7E8" opacity={0.28} />
      {/* floor */}
      <rect x={0} y={1350} width={VIDEO.width} height={VIDEO.height - 1350} fill={BRAND.floor} />
      <line x1={0} y1={1350} x2={VIDEO.width} y2={1350} stroke={BRAND.green} strokeWidth={4} opacity={0.28} />
      {/* quiet caption backing */}
      <rect x={0} y={1560} width={VIDEO.width} height={360} fill={BRAND.beigeDeep} opacity={0.22} />
    </g>
  );
};

/** Plinth holding the stalled-video phone so the presenter can interact at waist height. */
export const Plinth: React.FC<{ x: number; topY: number }> = ({ x, topY }) => (
  <g>
    <rect x={x - 120} y={topY} width={240} height={1500 - topY} fill={BRAND.green} stroke={BRAND.greenDark} strokeWidth={4} />
    <rect x={x - 140} y={topY - 16} width={280} height={22} rx={6} fill={BRAND.greenDark} />
    <rect x={x - 96} y={topY + 40} width={192} height={6} fill={BRAND.gold} opacity={0.7} />
    <ellipse cx={x} cy={1500} rx={160} ry={18} fill="#3D2A18" opacity={0.16} />
  </g>
);

/** Phone prop: starts as a stalled video, visibly responds when tapped (response 0..1). */
export const StalledPhone: React.FC<{
  x: number; y: number; frame: number; response: number; scale?: number;
}> = ({ x, y, frame, response, scale = 1 }) => {
  const r = clamp(response);
  const spin = (frame * 9) % 360;
  const w = 236;
  const h = 430;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* device */}
      <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={34} fill="#111111" stroke="#000" strokeWidth={4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={BRAND.white} />
      <rect x={-38} y={-h / 2 + 10} width={76} height={10} rx={5} fill="#111111" />
      {/* video frame */}
      <rect x={-w / 2 + 14} y={-h / 2 + 34} width={w - 28} height={206} rx={14} fill={r > 0.5 ? BRAND.green : '#21332E'} />
      {r > 0.5 ? (
        <g opacity={clamp((r - 0.45) * 3)}>
          <circle cx={0} cy={-h / 2 + 130} r={30} fill={BRAND.gold} />
          <polygon points={`-8,${-h / 2 + 115} 18,${-h / 2 + 130} -8,${-h / 2 + 145}`} fill={BRAND.greenDark} />
          <text x={0} y={-h / 2 + 224} textAnchor="middle" fill={BRAND.white} fontSize={15} fontFamily={FONTS.body} fontWeight={700}>
            VIDEO READY
          </text>
        </g>
      ) : (
        <g>
          <circle cx={0} cy={-h / 2 + 130} r={30} fill="none" stroke={BRAND.beige} strokeWidth={6} opacity={0.3} />
          <g transform={`rotate(${spin} 0 ${-h / 2 + 130})`}>
            <path d={`M 0 ${-h / 2 + 100} A 30 30 0 0 1 26 ${-h / 2 + 115}`} fill="none" stroke={BRAND.gold} strokeWidth={7} strokeLinecap="round" />
          </g>
          <text x={0} y={-h / 2 + 224} textAnchor="middle" fill={BRAND.beige} fontSize={15} fontFamily={FONTS.body} fontWeight={700}>
            VIDEO NOT LOADING
          </text>
        </g>
      )}
      {/* readable offer block: dim dashes before tap, solid readable rows after */}
      {[0, 1, 2].map((i) => {
        const rowY = -h / 2 + 264 + i * 46;
        const lit = clamp((r - i * 0.18) * 1.6);
        return (
          <g key={i}>
            <rect
              x={-w / 2 + 14} y={rowY} width={w - 28} height={38} rx={8}
              fill={lit > 0.05 ? BRAND.beige : '#F2EDE3'}
              stroke={lit > 0.05 ? BRAND.green : '#B7ADA0'}
              strokeWidth={lit > 0.05 ? 2.5 : 2}
              strokeDasharray={lit > 0.5 ? undefined : '7 6'}
              opacity={0.55 + lit * 0.45}
            />
            <text
              x={-w / 2 + 28} y={rowY + 25}
              fill={lit > 0.3 ? BRAND.greenDark : '#8C8376'}
              fontSize={17} fontFamily={FONTS.body} fontWeight={700}
            >
              {['OFFER', 'CONDITIONS', 'CONTACT'][i]}
            </text>
            {lit < 0.3 && (
              <text x={w / 2 - 28} y={rowY + 25} textAnchor="end" fill="#A69C90" fontSize={18} fontFamily={FONTS.body}>?</text>
            )}
            {lit >= 0.3 && (
              <rect x={w / 2 - 62} y={rowY + 12} width={40} height={13} rx={6} fill={BRAND.green} opacity={lit * 0.8} />
            )}
          </g>
        );
      })}
    </g>
  );
};

/** Expanding offer panel that unfolds out of the phone on interaction. */
export const OfferCard: React.FC<{ x: number; y: number; open: number; scale?: number }> = ({
  x, y, open, scale = 1,
}) => {
  const o = easeOut(clamp(open));
  if (o <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * (0.9 + o * 0.1)} ${scale})`} opacity={o}>
      <rect x={0} y={-140} width={430} height={280} rx={20} fill={BRAND.white} stroke={BRAND.green} strokeWidth={4} />
      <rect x={0} y={-140} width={430} height={46} rx={20} fill={BRAND.green} />
      <rect x={0} y={-110} width={430} height={16} fill={BRAND.green} />
      <text x={24} y={-110} fill={BRAND.white} fontSize={19} fontFamily={FONTS.body} fontWeight={700}>
        WITHOUT PLAYING THE VIDEO
      </text>
      {['OFFER — what is included', 'CONDITIONS — what applies', 'CONTACT — a monitored route'].map((line, i) => (
        <g key={i}>
          <circle cx={32} cy={-58 + i * 52} r={7} fill={BRAND.gold} />
          <text x={52} y={-50 + i * 52} fill={BRAND.black} fontSize={18} fontFamily={FONTS.body}>{line}</text>
        </g>
      ))}
    </g>
  );
};

/**
 * Enlarged demonstrative interface. Explicitly labelled ILLUSTRATIVE —
 * never presented as a real client site, screenshot, offer or result.
 */
export const InterfaceDemo: React.FC<{
  frame: number; tapProgress: number; opacity: number; cx?: number; cy?: number;
}> = ({
  frame, tapProgress, opacity, cx = 540, cy = 980,
}) => {
  const tap = clamp(tapProgress);
  const pulse = 1 + Math.sin(frame * 0.35) * 0.015;
  return (
    <g opacity={clamp(opacity)} transform={`translate(${cx} ${cy}) scale(${pulse})`}>
      <rect x={-330} y={-500} width={660} height={1000} rx={42} fill="#111111" stroke="#000" strokeWidth={6} />
      <rect x={-312} y={-482} width={624} height={964} rx={34} fill={BRAND.white} />
      <rect x={-90} y={-466} width={180} height={14} rx={7} fill="#111111" />
      {/* illustrative label */}
      <rect x={-280} y={-430} width={560} height={48} rx={10} fill={BRAND.beige} stroke={BRAND.gold} strokeWidth={2} />
      <text x={0} y={-399} textAnchor="middle" fill={BRAND.greenDark} fontSize={17} fontFamily={FONTS.body} fontWeight={700} letterSpacing={1}>
        ILLUSTRATIVE INTERFACE · NOT A LIVE SITE
      </text>
      {/* abstract post visual: no fake screenshot */}
      <rect x={-280} y={-360} width={560} height={250} rx={16} fill={BRAND.green} />
      <circle cx={-120} cy={-250} r={54} fill={BRAND.beige} opacity={0.85} />
      <rect x={-10} y={-320} width={240} height={24} rx={12} fill={BRAND.beige} opacity={0.85} />
      <rect x={-10} y={-276} width={180} height={18} rx={9} fill={BRAND.beige} opacity={0.6} />
      <rect x={-10} y={-238} width={210} height={18} rx={9} fill={BRAND.beige} opacity={0.45} />
      <text x={0} y={-140} textAnchor="middle" fill={BRAND.white} fontSize={26} fontFamily={FONTS.display} fontWeight={700}>
        Your product post
      </text>
      {/* readable rows */}
      {['Offer · what you actually get', 'Conditions · what applies', 'Contact · a route someone monitors'].map((line, i) => (
        <g key={i}>
          <rect x={-280} y={-100 + i * 88} width={560} height={70} rx={12} fill={BRAND.beige} stroke={BRAND.green} strokeWidth={2} />
          <text x={-252} y={-56 + i * 88} fill={BRAND.greenDark} fontSize={24} fontFamily={FONTS.body} fontWeight={600}>{line}</text>
        </g>
      ))}
      {/* action button with visible response to tap */}
      <g transform={`translate(0 ${340}) scale(${1 + (tap > 0.35 && tap < 0.7 ? 0.04 : 0)})`}>
        <rect
          x={-280} y={-42} width={560} height={84} rx={18}
          fill={tap > 0.6 ? BRAND.gold : BRAND.green}
          stroke={BRAND.greenDark} strokeWidth={3}
        />
        <text x={0} y={10} textAnchor="middle" fill={tap > 0.6 ? BRAND.greenDark : BRAND.white} fontSize={26} fontFamily={FONTS.body} fontWeight={700}>
          {tap > 0.6 ? 'OFFER & CONTACT OPEN' : 'VIEW OFFER & CONTACT'}
        </text>
      </g>
      {tap > 0.6 && (
        <g opacity={clamp((tap - 0.6) * 2.5)}>
          <rect x={-280} y={410} width={560} height={56} rx={12} fill={BRAND.green} />
          <text x={0} y={446} textAnchor="middle" fill={BRAND.white} fontSize={21} fontFamily={FONTS.body} fontWeight={700}>
            READABLE WITHOUT PLAYBACK
          </text>
        </g>
      )}
    </g>
  );
};

/** Kinetic typography bound to story beats (short phrases, never full narration). */
export const KineticText: React.FC<{
  text: string;
  x: number;
  y: number;
  progress: number;
  exit?: number;
  size?: number;
  color?: string;
  align?: 'start' | 'middle' | 'end';
  display?: boolean;
  fromX?: number;
}> = ({
  text, x, y, progress, exit = 0, size = 74, color = BRAND.greenDark,
  align = 'middle', display = true, fromX = 0,
}) => {
  const p = easeOut(clamp(progress));
  const e = easeOut(clamp(exit));
  if (p <= 0 || e >= 1) return null;
  return (
    <g opacity={p * (1 - e)} transform={`translate(${x + fromX * (1 - p)} ${y - (1 - p) * 26 + e * 26})`}>
      <text
        x={0} y={0} textAnchor={align}
        fill={color} fontSize={size}
        fontFamily={display ? FONTS.display : FONTS.body}
        fontWeight={700}
      >
        {text}
      </text>
    </g>
  );
};

/** Short, phone-safe caption band; complementary to kinetic words, not full script. */
export const Subtitle: React.FC<{ line: string; opacity?: number }> = ({ line, opacity = 1 }) => {
  if (!line || opacity <= 0.01) return null;
  return (
    <g opacity={clamp(opacity)}>
      <rect x={72} y={VIDEO.captionY - 52} width={936} height={92} rx={20} fill={BRAND.greenDark} opacity={0.92} />
      <text x={540} y={VIDEO.captionY + 10} textAnchor="middle" fill={BRAND.white} fontSize={34} fontFamily={FONTS.body} fontWeight={600}>
        {line}
      </text>
    </g>
  );
};

/** Abstract visitor pointer showing where a hypothetical reader looks and taps. */
export const VisitorGlyph: React.FC<{ x: number; y: number; tap?: number; opacity?: number }> = ({
  x, y, tap = 0, opacity = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${1 - clamp(tap) * 0.14})`} opacity={clamp(opacity)}>
    <circle cx={0} cy={0} r={28 + tap * 12} fill="none" stroke={BRAND.gold} strokeWidth={4} opacity={0.65 - tap * 0.5} />
    <path d="M -10 -22 L -10 22 L 0 12 L 9 28 L 17 24 L 8 8 L 22 7 Z" fill={BRAND.white} stroke={BRAND.greenDark} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
);

/** Clearly labelled autoplay-off toggle used in the self-test scene. */
export const AutoplayToggle: React.FC<{ x: number; y: number; progress: number; opacity?: number }> = ({
  x, y, progress, opacity = 1,
}) => {
  const on = clamp(progress);
  return (
    <g transform={`translate(${x} ${y})`} opacity={clamp(opacity)}>
      <rect x={-150} y={-34} width={300} height={68} rx={34} fill={BRAND.white} stroke={BRAND.green} strokeWidth={3} />
      <rect x={-140} y={-25} width={94} height={50} rx={25} fill={on > 0.5 ? BRAND.gold : '#C9C0B0'} />
      <circle cx={on > 0.5 ? -64 : -116} cy={0} r={19} fill={BRAND.white} stroke={BRAND.greenDark} strokeWidth={2} />
      <text x={38} y={9} textAnchor="middle" fill={BRAND.greenDark} fontSize={22} fontFamily={FONTS.body} fontWeight={700}>
        AUTOPLAY OFF
      </text>
    </g>
  );
};

/** Three-row illustrative self-test checklist with animated ticks. */
export const ChecklistCard: React.FC<{ x: number; y: number; ticks: [number, number, number]; opacity?: number }> = ({
  x, y, ticks, opacity = 1,
}) => (
  <g transform={`translate(${x} ${y})`} opacity={clamp(opacity)}>
    <rect x={0} y={0} width={430} height={290} rx={20} fill={BRAND.white} stroke={BRAND.green} strokeWidth={4} />
    <rect x={0} y={0} width={430} height={52} rx={20} fill={BRAND.green} />
    <rect x={0} y={32} width={430} height={20} fill={BRAND.green} />
    <text x={24} y={35} fill={BRAND.white} fontSize={21} fontFamily={FONTS.body} fontWeight={700}>
      ILLUSTRATIVE SELF-CHECK
    </text>
    {['Offer is readable', 'Conditions are readable', 'Contact route is monitored'].map((label, i) => {
      const t = easeOut(clamp(ticks[i]));
      return (
        <g key={i} transform={`translate(24 ${82 + i * 66})`}>
          <rect x={0} y={0} width={382} height={52} rx={10} fill={BRAND.beige} opacity={0.4 + t * 0.6} />
          <circle cx={28} cy={26} r={16} fill={t > 0.5 ? BRAND.green : BRAND.white} stroke={BRAND.green} strokeWidth={3} />
          {t > 0.4 && (
            <path d="M 20 26 L 26 32 L 37 19" fill="none" stroke={BRAND.white} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={t} />
          )}
          <text x={60} y={34} fill={BRAND.greenDark} fontSize={20} fontFamily={FONTS.body} fontWeight={600}>{label}</text>
        </g>
      );
    })}
  </g>
);

/** Restrained Happy New Year 2027 graphic — small, brand-coloured, safe-area placed. */
export const NewYearGraphic: React.FC<{ progress: number; frame: number; opacity?: number }> = ({
  progress, frame, opacity = 1,
}) => {
  const p = easeOut(clamp(progress));
  if (p <= 0.01) return null;
  const twinkle = 0.6 + 0.4 * Math.sin(frame * 0.09);
  return (
    <g transform={`translate(790 225) scale(${0.88 + p * 0.12})`} opacity={p * clamp(opacity)}>
      <rect x={-205} y={-56} width={410} height={112} rx={18} fill={BRAND.beige} stroke={BRAND.gold} strokeWidth={3} />
      {/* small gold starburst */}
      <g transform="translate(-156 0)">
        <path d="M 0 -22 L 5 -5 L 22 0 L 5 5 L 0 22 L -5 5 L -22 0 L -5 -5 Z" fill={BRAND.gold} />
        <circle cx={0} cy={0} r={4} fill={BRAND.white} />
      </g>
      <text x={24} y={-4} textAnchor="middle" fill={BRAND.greenDark} fontSize={30} fontFamily={FONTS.display} fontStyle="italic" fontWeight={700}>
        Happy New Year
      </text>
      <text x={24} y={30} textAnchor="middle" fill={BRAND.green} fontSize={24} fontFamily={FONTS.body} fontWeight={700} letterSpacing={5}>
        2027
      </text>
      {/* three restrained sparkles */}
      <path d="M -188 -74 L -185 -64 L -175 -61 L -185 -58 L -188 -48 L -191 -58 L -201 -61 L -191 -64 Z" fill={BRAND.gold} opacity={twinkle} />
      <path d="M 186 62 L 189 72 L 199 75 L 189 78 L 186 88 L 183 78 L 173 75 L 183 72 Z" fill={BRAND.gold} opacity={1 - twinkle * 0.5} />
      <circle cx={192} cy={-68} r={5} fill={BRAND.gold} opacity={twinkle} />
    </g>
  );
};

/** Camera group: dolly (zoom) and pan around a focal point with smooth easing. */
export const Camera: React.FC<{
  zoom: number; cx: number; cy: number; children: React.ReactNode;
}> = ({ zoom, cx, cy, children }) => (
  <g transform={`translate(${VIDEO.width / 2} ${VIDEO.height / 2}) scale(${zoom}) translate(${-cx} ${-cy})`}>
    {children}
  </g>
);

export const CameraRig = {
  /** Focal point interpolator for deliberate dolly / tracking moves. */
  frame: (zoom: number, cx: number, cy: number) => ({ zoom, cx, cy }),
  lerp: (a: { zoom: number; cx: number; cy: number }, b: { zoom: number; cx: number; cy: number }, t: number) => ({
    zoom: lerp(a.zoom, b.zoom, clamp(t)),
    cx: lerp(a.cx, b.cx, clamp(t)),
    cy: lerp(a.cy, b.cy, clamp(t)),
  }),
};
