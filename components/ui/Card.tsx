import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  holographic?: boolean;
  glow?: 'primary' | 'secondary' | 'accent' | 'none';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, glass = true, holographic = false, glow = 'none', children, ...props }, ref) => {
    const glowColors = {
      primary: 'shadow-[0_0_20px_rgba(0,240,255,0.3)]',
      secondary: 'shadow-[0_0_20px_rgba(255,0,255,0.3)]',
      accent: 'shadow-[0_0_20px_rgba(0,255,65,0.3)]',
      none: '',
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl p-6 transition-all duration-300",
          glass && "glass glass-hover",
          holographic && "holographic",
          glowColors[glow],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
