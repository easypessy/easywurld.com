import React from 'react';
import { Composition, useCurrentFrame } from 'remotion';
import { ProofComposition } from './scenes/proof';
import { D01Composition, D01_TOTAL_FRAMES } from './scenes/d01';
import { Day1Film1Composition, FILM1_TOTAL_FRAMES } from './scenes/day1-film1';
import { D01ReworkComposition, REWORK_TOTAL_FRAMES } from './scenes/d01-rework';
import { D02HomepageComposition, D02_TOTAL_FRAMES } from './scenes/d02-homepage';
import { VIDEO } from './theme';

/**
 * Remotion entry point. The same deterministic React components render here
 * when a Chromium executable with the required system libraries is available.
 * In this sandbox Chromium lacks libnspr4.so, so render.mjs uses the
 * SVG -> resvg -> FFmpeg path with identical components and frame timing.
 */
export const ProofVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ProofComposition frame={frame} />
    </svg>
  );
};

export const D01Video: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <D01Composition frame={frame} />
    </svg>
  );
};

export const Day1Film1Video: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <Day1Film1Composition frame={frame} />
    </svg>
  );
};

export const D01ReworkVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <D01ReworkComposition frame={frame} />
    </svg>
  );
};

export const D02HomepageVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <D02HomepageComposition frame={frame} />
    </svg>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="EasywurldProof"
      component={ProofVideo}
      durationInFrames={VIDEO.durationInFrames}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
    <Composition
      id="EasywurldD01"
      component={D01Video}
      durationInFrames={D01_TOTAL_FRAMES}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
    <Composition
      id="EasywurldDay1Film1"
      component={Day1Film1Video}
      durationInFrames={FILM1_TOTAL_FRAMES}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
    <Composition
      id="EasywurldD01Rework"
      component={D01ReworkVideo}
      durationInFrames={REWORK_TOTAL_FRAMES}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
    <Composition
      id="EasywurldD02Homepage"
      component={D02HomepageVideo}
      durationInFrames={D02_TOTAL_FRAMES}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  </>
);
