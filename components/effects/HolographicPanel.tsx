'use client';

import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface HolographicPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  intensity?: number;
}

export const HolographicPanel: React.FC<HolographicPanelProps> = ({
  className,
  intensity = 0.1,
  children,
  ...props
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = panel.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      panel.style.setProperty('--mouse-x', `${x}%`);
      panel.style.setProperty('--mouse-y', `${y}%`);
    };

    panel.addEventListener('mousemove', handleMouseMove);
    return () => panel.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={panelRef}
      className={cn(
        "relative overflow-hidden",
        "before:absolute before:inset-0 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500",
        "before:bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(0,240,255,0.15),transparent_50%)]",
        className
      )}
      style={{
        '--intensity': intensity,
      } as React.CSSProperties}
      {...props}
    >
      <div className="relative z-10">{children}</div>
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-[var(--primary)]/10 to-transparent animate-pulse" />
      </div>
    </div>
  );
};
