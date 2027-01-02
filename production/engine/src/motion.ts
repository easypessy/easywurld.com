export const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Segment progress from frame f between start and end frames. */
export const range = (f: number, start: number, end: number) => clamp((f - start) / (end - start));

export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;
export const smooth = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};

/** Smooth keyframe interpolation for any numeric channel. */
export const keyframes = (f: number, stops: Array<[number, number]>, ease = easeInOut): number => {
  if (f <= stops[0][0]) return stops[0][1];
  for (let i = 0; i < stops.length - 1; i++) {
    const [f0, v0] = stops[i];
    const [f1, v1] = stops[i + 1];
    if (f <= f1) return lerp(v0, v1, ease((f - f0) / Math.max(1, f1 - f0)));
  }
  return stops[stops.length - 1][1];
};

/** Damped spring-like overshoot, deterministic by frame. */
export const pop = (t: number) => {
  const c = clamp(t);
  return 1 + Math.sin(c * Math.PI * 1.6) * (1 - c) * 0.18 - (1 - easeOut(c));
};

export const fadeInOut = (f: number, inStart: number, inEnd: number, outStart: number, outEnd: number) =>
  easeOut(range(f, inStart, inEnd)) * (1 - smooth(range(f, outStart, outEnd)));
