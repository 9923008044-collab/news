import React from 'react';
import { Sparkles, Recycle } from 'lucide-react';

export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: { container: 'w-8 h-8', icon: 20 },
    md: { container: 'w-12 h-12', icon: 28 },
    lg: { container: 'w-16 h-16', icon: 36 }
  };

  const { container, icon } = sizes[size];

  return (
    <div className="relative">
      <div className={`${container} bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.5)] animate-pulse`}>
        <Recycle size={icon} className="text-white" />
      </div>
      <div className="absolute -top-1 -right-1">
        <Sparkles size={icon * 0.5} className="text-yellow-400" />
      </div>
    </div>
  );
}
