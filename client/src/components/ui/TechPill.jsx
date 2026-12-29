export const TechPill = ({ tech, icon: Icon }) => {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-border-main bg-bg-elevated px-3 py-1.5 text-xs font-medium text-text-muted transition-colors hover:border-brand-main/40 hover:text-text-main">
      <Icon className="h-3.5 w-3.5 text-brand-main" />
      {tech}
    </span>
  );
};