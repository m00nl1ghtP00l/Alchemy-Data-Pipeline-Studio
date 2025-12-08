import React from 'react';
export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}
export function Card({
  children,
  className = '',
  padding = 'md'
}: CardProps) {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };
  return <div className={`bg-slate-900 border border-slate-800 rounded-xl ${paddings[padding]} ${className}`}>
      {children}
    </div>;
}