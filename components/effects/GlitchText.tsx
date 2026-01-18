'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface GlitchTextProps {
  text: string;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
  trigger?: boolean;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  className,
  intensity = 'medium',
  trigger = false,
}) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (trigger) {
      setIsGlitching(true);
      const timer = setTimeout(() => setIsGlitching(false), 500);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  const intensityClasses = {
    low: 'text-shadow-[1px_1px_0_var(--primary),-1px_-1px_0_var(--secondary)]',
    medium: 'text-shadow-[2px_2px_0_var(--primary),-2px_-2px_0_var(--secondary)]',
    high: 'text-shadow-[3px_3px_0_var(--primary),-3px_-3px_0_var(--secondary)]',
  };

  return (
    <span
      className={cn(
        "inline-block relative",
        isGlitching && "animate-[glitch_0.3s_infinite]",
        intensityClasses[intensity],
        className
      )}
    >
      {text}
    </span>
  );
};
