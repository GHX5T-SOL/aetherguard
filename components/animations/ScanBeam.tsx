'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface ScanBeamProps {
  active?: boolean;
  speed?: number;
  color?: 'primary' | 'secondary' | 'accent';
}

export const ScanBeam: React.FC<ScanBeamProps> = ({
  active = true,
  speed = 3,
  color = 'primary',
}) => {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      setPosition((prev) => {
        if (prev >= 100) return 0;
        return prev + 0.5 * speed;
      });
    }, 16);

    return () => clearInterval(interval);
  }, [active, speed]);

  const colorClasses = {
    primary: 'from-[var(--primary)]/50 via-[var(--primary)] to-[var(--primary)]/50',
    secondary: 'from-[var(--secondary)]/50 via-[var(--secondary)] to-[var(--secondary)]/50',
    accent: 'from-[var(--accent)]/50 via-[var(--accent)] to-[var(--accent)]/50',
  };

  if (!active) return null;

  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none overflow-hidden"
      )}
    >
      <div
        className={cn(
          "absolute w-full h-1 bg-gradient-to-r",
          colorClasses[color],
          "blur-sm"
        )}
        style={{
          top: `${position}%`,
          transition: 'top 0.016s linear',
        }}
      />
      <div
        className={cn(
          "absolute w-1 h-full bg-gradient-to-b",
          colorClasses[color],
          "blur-sm"
        )}
        style={{
          left: `${position}%`,
          transition: 'left 0.016s linear',
        }}
      />
    </div>
  );
};
