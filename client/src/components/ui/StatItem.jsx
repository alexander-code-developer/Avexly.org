import React from 'react';

const StatItem = ({ icon: Icon, value, label }) => {
  return (
    <div className="group flex flex-col items-center justify-center p-4 transition-all duration-300">
      <div className="mb-2 rounded-2xl bg-brand-main/10 p-3 text-brand-main transition-all group-hover:scale-110 group-hover:bg-brand-main/15 group-hover:text-brand-hover">
        <Icon size={24} />
      </div>
      <span className="text-2xl font-black text-text-main">{value}</span>
      <span className="text-center text-[10px] font-bold uppercase tracking-widest text-text-subtle">
        {label}
      </span>
    </div>
  );
};

export default StatItem;