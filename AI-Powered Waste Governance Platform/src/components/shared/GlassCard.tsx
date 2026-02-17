import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({ children, className = '', hover = false, glow = false }: GlassCardProps) {
  return (
    <div
      className={`
        backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6
        shadow-2xl
        ${hover ? 'transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-3xl hover:-translate-y-1' : ''}
        ${glow ? 'shadow-[0_0_30px_rgba(59,130,246,0.3)]' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
