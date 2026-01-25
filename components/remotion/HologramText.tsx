'use client';

import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring } from 'remotion';

interface HologramTextProps {
  text: string;
  delay?: number;
}

export const HologramText: React.FC<HologramTextProps> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  
  const opacity = interpolate(
    frame - delay * 30,
    [0, 10, 20],
    [0, 1, 1],
    { extrapolateRight: 'clamp' }
  );

  const glitch = spring({
    frame: frame - delay * 30,
    fps: 30,
    config: { damping: 200, stiffness: 200 },
  });

  const glitchX = Math.sin(glitch * Math.PI * 2) * 2;
  const glitchY = Math.cos(glitch * Math.PI * 2) * 2;

  return (
    <AbsoluteFill className="flex items-center justify-center">
      <div
        className="text-4xl font-heading text-[var(--primary)]"
        style={{
          opacity,
          transform: `translate(${glitchX}px, ${glitchY}px)`,
          textShadow: `
            0 0 10px rgba(0, 217, 255, 0.8),
            0 0 20px rgba(0, 217, 255, 0.6),
            0 0 30px rgba(0, 217, 255, 0.4),
            2px 2px 0 rgba(0, 217, 255, 0.3),
            -2px -2px 0 rgba(255, 107, 157, 0.3)
          `,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
