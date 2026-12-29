import React from 'react';

const GlassCardInteractive = ({
  children,
  className = "",
  active = false,
  onClick,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl border backdrop-blur-xl transition-all duration-700 ${
        active
          ? 'scale-[1.01] border-brand-main/50 bg-bg-surface shadow-[0_0_40px_-10px_rgba(123,45,62,0.35)]'
          : 'border-border-main bg-bg-surface/70 hover:border-brand-main/30 hover:shadow-[0_0_30px_-10px_rgba(123,45,62,0.25)]'
      } ${className}`}
      {...props}
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-brand-main/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-accent-mauve/10 blur-3xl" />
      {children}
    </div>
  );
};

export default GlassCardInteractive;