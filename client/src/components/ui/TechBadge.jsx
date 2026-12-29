import React from 'react';

const TechBadge = ({ icon: Icon, name, color }) => {
  return (
    <div className="group flex items-center gap-2 rounded-xl border border-border-main bg-bg-elevated px-4 py-2 transition-all hover:border-brand-main/40 hover:bg-brand-main/5">
      {Icon && (
        <Icon className={`text-lg ${color} transition-transform group-hover:scale-110`} />
      )}
      <span className="text-sm font-medium text-text-muted group-hover:text-text-main">
        {name}
      </span>
    </div>
  );
};

export default TechBadge;