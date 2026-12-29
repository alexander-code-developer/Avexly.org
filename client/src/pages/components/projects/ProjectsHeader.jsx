const ProjectsHeader = () => {
  return (
    <div className="text-center mb-12 md:mb-16 space-y-4">
      <h2 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-brand-main/80 flex justify-center items-center gap-4">
        <span className="w-8 h-[1px] bg-brand-main/30" />
        PORTFOLIO
        <span className="w-8 h-[1px] bg-brand-main/30" />
      </h2>

      <h1 className="text-4xl md:text-7xl font-black text-text-main tracking-tighter">
        Selected{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve">
          Works.
        </span>
      </h1>

      <p className="text-text-muted text-sm md:text-base max-w-2xl mx-auto">
        Exploring the intersection of design, technology, and innovation.
      </p>
    </div>
  );
};

export default ProjectsHeader;