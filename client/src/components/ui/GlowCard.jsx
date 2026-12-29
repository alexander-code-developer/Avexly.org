export const GlowCard = ({ children, className = "" }) => {
  return (
    <div className={`group relative ${className}`}>
      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-brand-main to-accent-mauve opacity-0 blur transition duration-300 group-hover:opacity-30" />
      <div className="relative rounded-2xl bg-bg-surface">
        {children}
      </div>
    </div>
  );
};