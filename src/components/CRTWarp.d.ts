import React, { CSSProperties } from 'react';

export type CRTWarpMask = 'none' | 'aperture' | 'shadow' | 'slot';

export interface CRTWarpProps {
  color?: string;
  backgroundColor?: string;
  lightMode?: boolean;
  speed?: number;
  variation?: number;
  waveAmplitude?: number;
  waveFrequency?: number;
  levels?: number;
  columns?: number;
  persistence?: number;
  curvature?: number;
  corners?: number;
  scanlineStrength?: number;
  scanlineFrequency?: number;
  mask?: CRTWarpMask;
  maskStrength?: number;
  bloom?: number;
  bloomRadius?: number;
  rgbShift?: number;
  noise?: number;
  flicker?: number;
  interference?: number;
  vignette?: number;
  brightness?: number;
  intro?: boolean;
  mouseReact?: boolean;
  mouseStrength?: number;
  changeOnClick?: boolean;
  dpr?: number;
  fps?: number;
  paused?: boolean;
  onInitError?: () => void;
  className?: string;
  style?: CSSProperties;
}

declare const CRTWarp: React.FC<CRTWarpProps>;
export default CRTWarp;
