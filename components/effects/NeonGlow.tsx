'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface NeonGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: 'primary' | 'secondary' | 'accent';
  intensity?: 'low' | 'medium' | 'high';
  pulse?: boolean;
}

export const NeonGlow: React.FC<NeonGlowProps> = ({
  className,
  color = 'primary',
  intensity = 'medium',
  pulse = false,
  children,
  ...props
}) => {
  const colorClasses = {
    primary: 'text-[var(--primary)]',
    secondary: 'text-[var(--secondary)]',
    accent: 'text-[var(--accent)]',
  };

  const intensityShadows = {
    low: {
      primary: 'drop-shadow-[0_0_5px_var(--primary)]',
      secondary: 'drop-shadow-[0_0_5px_var(--secondary)]',
      accent: 'drop-shadow-[0_0_5px_var(--accent)]',
    },
    medium: {
      primary: 'drop-shadow-[0_0_5px_var(--primary)] drop-shadow-[0_0_10px_var(--primary)] drop-shadow-[0_0_15px_var(--primary)]',
      secondary: 'drop-shadow-[0_0_5px_var(--secondary)] drop-shadow-[0_0_10px_var(--secondary)] drop-shadow-[0_0_15px_var(--secondary)]',
      accent: 'drop-shadow-[0_0_5px_var(--accent)] drop-shadow-[0_0_10px_var(--accent)] drop-shadow-[0_0_15px_var(--accent)]',
    },
    high: {
      primary: 'drop-shadow-[0_0_10px_var(--primary)] drop-shadow-[0_0_20px_var(--primary)] drop-shadow-[0_0_30px_var(--primary)]',
      secondary: 'drop-shadow-[0_0_10px_var(--secondary)] drop-shadow-[0_0_20px_var(--secondary)] drop-shadow-[0_0_30px_var(--secondary)]',
      accent: 'drop-shadow-[0_0_10px_var(--accent)] drop-shadow-[0_0_20px_var(--accent)] drop-shadow-[0_0_30px_var(--accent)]',
    },
  };

  return (
    <div
      className={cn(
        colorClasses[color],
        intensityShadows[intensity][color],
        pulse && "animate-[neon-pulse_2s_ease-in-out_infinite]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
