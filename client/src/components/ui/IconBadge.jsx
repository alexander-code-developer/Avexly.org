export const IconBadge = ({ icon: Icon, label, color = "brand" }) => {
  const colors = {
    brand: "bg-brand-main/10 border-brand-main/20 text-brand-main",
    blue: "bg-brand-main/10 border-brand-main/20 text-brand-main",
    purple: "bg-accent-mauve/30 border-accent-mauve/50 text-brand-hover",
    emerald: "bg-accent-sage/40 border-accent-sage/60 text-brand-success",
    amber: "bg-accent-cream/50 border-accent-cream text-brand-hover",
  };

  return (
    <span
      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
        colors[color] || colors.brand
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </span>
  );
};