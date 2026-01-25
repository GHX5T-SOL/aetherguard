import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', glow = false, children, ...props }, ref) => {
    const baseStyles = "font-heading font-semibold rounded-lg transition-all duration-300 relative overflow-hidden group";
    
    const variants = {
      primary: "bg-transparent border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--background)] hover:shadow-[0_0_20px_rgba(0,217,255,0.5)] hover:scale-105",
      secondary: "bg-transparent border-2 border-[var(--secondary)] text-[var(--secondary)] hover:bg-[var(--secondary)] hover:text-[var(--background)] hover:shadow-[0_0_20px_rgba(255,107,157,0.5)] hover:scale-105",
      accent: "bg-transparent border-2 border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--background)] hover:shadow-[0_0_20px_rgba(0,255,136,0.5)] hover:scale-105",
      ghost: "bg-transparent border-2 border-transparent text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/10",
    };

    const sizes = {
      sm: "px-5 py-2.5 text-sm tracking-wide",
      md: "px-7 py-3.5 text-base tracking-wide",
      lg: "px-10 py-4.5 text-lg tracking-wide",
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          glow && "animate-neon-pulse",
          className
        )}
        {...props}
      >
        {glow && (
          <span className="absolute inset-0 bg-[var(--primary)] opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl" />
        )}
        <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent animate-pulse" />
        </span>
      </button>
    );
  }
);

Button.displayName = "Button";
