import React from 'react';

const WorkflowImage = ({ src, alt, active }) => {
  if (!src) return null;

  return (
    <div
      className={`relative h-32 w-full overflow-hidden rounded-xl transition-all duration-700 md:h-40 lg:h-48 ${
        active ? 'scale-100 opacity-100' : 'scale-95 opacity-70'
      }`}
    >
      <img src={src} alt={alt} className="h-full w-full object-contain" loading="lazy" />
      <div
        className={`absolute inset-0 bg-gradient-to-t from-text-main/40 to-transparent transition-opacity duration-700 ${
          active ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
};

export default WorkflowImage;