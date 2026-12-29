import React from 'react';

const GlassCard = ({ children, className = "" }) => {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-border-main bg-bg-surface/80 backdrop-blur-xl transition-all duration-500 group-hover:border-brand-main/30 ${className}`}
    >
      {/* Gradiente sutil vino → mauve */}
      <div className="pointer-events-none absolute -inset-px bg-gradient-to-br from-brand-main/5 via-transparent to-accent-mauve/10 opacity-60" />

      <div className={`relative z-10 ${className.includes('!p-0') ? '' : 'p-8'}`}>
        {children}
      </div>
    </div>
  );
};

export default GlassCard;