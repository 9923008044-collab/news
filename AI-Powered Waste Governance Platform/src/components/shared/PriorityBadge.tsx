import React from 'react';
import { AlertCircle, AlertTriangle, Info, Flame } from 'lucide-react';

interface PriorityBadgeProps {
  urgency: 'Low' | 'Medium' | 'High' | 'Critical';
  score?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function PriorityBadge({ urgency, score, size = 'md' }: PriorityBadgeProps) {
  const config = {
    Low: {
      bg: 'bg-green-500/20',
      border: 'border-green-500/50',
      text: 'text-green-400',
      icon: Info,
      glow: 'shadow-[0_0_20px_rgba(34,197,94,0.3)]'
    },
    Medium: {
      bg: 'bg-yellow-500/20',
      border: 'border-yellow-500/50',
      text: 'text-yellow-400',
      icon: AlertCircle,
      glow: 'shadow-[0_0_20px_rgba(234,179,8,0.3)]'
    },
    High: {
      bg: 'bg-orange-500/20',
      border: 'border-orange-500/50',
      text: 'text-orange-400',
      icon: AlertTriangle,
      glow: 'shadow-[0_0_20px_rgba(249,115,22,0.3)]'
    },
    Critical: {
      bg: 'bg-red-500/20',
      border: 'border-red-500/50',
      text: 'text-red-400',
      icon: Flame,
      glow: 'shadow-[0_0_20px_rgba(239,68,68,0.3)]'
    }
  };

  const style = config[urgency];
  const Icon = style.icon;

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  };

  const iconSizes = {
    sm: 12,
    md: 16,
    lg: 20
  };

  return (
    <div
      className={`
        inline-flex items-center gap-2 rounded-full border
        ${style.bg} ${style.border} ${style.text} ${style.glow}
        ${sizeClasses[size]}
        font-semibold
      `}
    >
      <Icon size={iconSizes[size]} />
      <span>{urgency}</span>
      {score !== undefined && (
        <span className="opacity-80">({score})</span>
      )}
    </div>
  );
}
