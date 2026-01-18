'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  blur?: number;
  opacity?: number;
}

export const LiquidGlass: React.FC<LiquidGlassProps> = ({
  className,
  blur = 10,
  opacity = 0.4,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        "relative rounded-xl overflow-hidden",
        className
      )}
      style={{
        background: `rgba(10, 14, 39, ${opacity})`,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        border: '1px solid rgba(0, 240, 255, 0.2)',
        boxShadow: `
          0 8px 32px 0 rgba(0, 240, 255, 0.1),
          inset 0 0 0 1px rgba(255, 255, 255, 0.05)
        `,
      }}
      {...props}
    >
      {children}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-[var(--primary)]/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-[var(--secondary)]/20 to-transparent rounded-full blur-3xl" />
      </div>
    </div>
  );
};
