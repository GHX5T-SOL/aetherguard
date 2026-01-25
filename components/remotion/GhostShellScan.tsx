'use client';

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface GhostShellScanProps {
  text: string;
  delay?: number;
}

export const GhostShellScan: React.FC<GhostShellScanProps> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const scanPosition = interpolate(
    frame - delay * fps,
    [0, fps * 2],
    [-100, 100],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill className="relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="text-6xl font-heading text-[var(--primary)] font-bold tracking-wider">
            {text}
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--primary)]/50 to-transparent"
            style={{
              transform: `translateX(${scanPosition}%)`,
              width: '200%',
              height: '100%',
              mixBlendMode: 'screen',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
