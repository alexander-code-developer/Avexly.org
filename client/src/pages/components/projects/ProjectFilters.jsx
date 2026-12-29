import { getTechIcon } from "../../../utils/icons";

const ProjectFilters = ({ filters, activeFilter, onFilterChange, isMobile }) => {
  return (
    <div className="relative mb-12 md:mb-16">
      <div
        className={`flex ${
          isMobile
            ? 'overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-brand-main/20 scrollbar-track-transparent'
            : 'flex-wrap justify-center gap-2'
        } gap-2 max-w-7xl mx-auto`}
      >
        {filters.map((filter) => {
          const techInfo = getTechIcon(filter);
          const IconComponent = techInfo.icon;
          const isActive = activeFilter === filter;

          return (
            <button
              key={filter}
              onClick={() => onFilterChange(filter)}
              className={`flex-shrink-0 flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-95 border ${
                isActive
                  ? 'bg-brand-main border-brand-main text-white shadow-[0_8px_20px_-10px_rgba(123,45,62,0.6)] scale-105'
                  : 'bg-bg-surface border-border-main text-text-muted hover:border-brand-main/40 hover:text-text-main hover:bg-bg-elevated'
              }`}
            >
              {IconComponent && (
                <IconComponent
                  className={`text-sm ${isActive ? 'text-white' : 'text-brand-main'}`}
                />
              )}
              <span className="whitespace-nowrap">{filter}</span>
              {isActive && (
                <span className="ml-1 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </button>
          );
        })}
      </div>

      {isMobile && filters.length > 8 && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex gap-1 mt-2">
          <div className="w-1 h-1 rounded-full bg-brand-main/60" />
          <div className="w-1 h-1 rounded-full bg-border-hover" />
          <div className="w-1 h-1 rounded-full bg-border-hover" />
        </div>
      )}
    </div>
  );
};

export default ProjectFilters;