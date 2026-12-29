// ProjectCard.jsx
import {
  FaGithub,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaVideo,
  FaChartLine,
} from "react-icons/fa";
import GlassCard from "../../../components/ui/GlassCard";
import TechBadge from "../../../components/ui/TechBadge";
import { getTechIcon } from "../../../utils/icons";

/* ────────────────────────────────────────────────────────────
   CARD PRINCIPAL
   ──────────────────────────────────────────────────────────── */
const ProjectCard = ({
  project,
  index,
  isActive,
  isMobile,
  onCardClick,
  onInfoClick,
  onMouseEnter,
  onMouseLeave,
  onMobileActivate,
}) => {
  const techInfo = getTechIcon(project.category);
  const IconComponent = techInfo.icon;

  return (
    <div
      className="group relative animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
      onMouseEnter={() => onMouseEnter(project.id)}
      onMouseLeave={onMouseLeave}
    >
      <GlassCard
        className={`!p-0 h-full cursor-pointer overflow-hidden border transition-all duration-500 ${
          isActive
            ? 'scale-[1.02] border-brand-main/50 shadow-[0_20px_50px_-25px_rgba(123,45,62,0.4)]'
            : 'border-border-main hover:-translate-y-2 hover:border-brand-main/30 hover:shadow-[0_20px_50px_-25px_rgba(123,45,62,0.3)]'
        }`}
        onClick={() => onCardClick(project)}
      >
        {/* ─── MEDIA (imagen / video / fallback) ─── */}
        <div className="relative h-48 overflow-hidden bg-bg-elevated sm:h-52 md:h-56">
          {isActive && project.video ? (
            <video
              src={project.video}
              autoPlay
              loop
              playsInline
              muted
              className="h-full w-full animate-fade-in object-cover transition-all duration-700"
            />
          ) : project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className={`h-full w-full object-cover transition-all duration-700 ${
                isActive ? 'scale-110' : 'group-hover:scale-110'
              }`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <IconComponent className="text-6xl text-text-subtle" />
            </div>
          )}

          {/* Overlay gradiente sutil (oscuro abajo para legibilidad) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-text-main/50 via-transparent to-transparent opacity-70"
          />

          {/* Categoría flotante */}
          <div
            className={`absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full border px-2.5 py-1 backdrop-blur-md transition-all duration-300 ${
              isActive
                ? 'scale-110 border-brand-main bg-brand-main text-white'
                : 'border-border-main bg-bg-surface/90 text-text-main'
            }`}
          >
            <IconComponent
              className={`text-[10px] ${
                isActive ? 'text-white' : 'text-brand-main'
              }`}
            />
            <span className="text-[9px] font-bold uppercase tracking-wider">
              {project.category}
            </span>
          </div>

          {/* Indicador de video */}
          {project.video && (
            <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 rounded-full border border-border-main bg-bg-surface/90 px-2 py-1 backdrop-blur-md">
              <FaVideo
                className={`text-[10px] ${
                  isActive ? 'animate-pulse text-brand-error' : 'text-brand-error/80'
                }`}
              />
              <span className="text-[9px] font-medium text-text-main">Demo</span>
            </div>
          )}

          {/* Botones flotantes */}
          <ProjectCardButtons
            project={project}
            isActive={isActive}
            isMobile={isMobile}
            onInfoClick={onInfoClick}
          />

          {/* Overlay táctil para móvil */}
          {isMobile && (
            <div
              className="absolute inset-0 z-[5]"
              onClick={(e) => {
                e.stopPropagation();
                onMobileActivate(project.id, e);
              }}
              style={{ pointerEvents: isActive ? 'none' : 'auto' }}
            />
          )}
        </div>

        {/* ─── CONTENIDO ─── */}
        <ProjectCardContent
          project={project}
          isActive={isActive}
          isMobile={isMobile}
        />
      </GlassCard>
    </div>
  );
};

/* ────────────────────────────────────────────────────────────
   BOTONES FLOTANTES (GitHub / Demo / Info)
   ──────────────────────────────────────────────────────────── */
const ProjectCardButtons = ({ project, isActive, isMobile, onInfoClick }) => {
  const showButtons = isMobile
    ? 'opacity-100'
    : `opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 ${
        isActive ? 'opacity-100 translate-x-0' : ''
      }`;

  return (
    <div
      className={`absolute right-3 top-3 z-20 flex gap-2 transition-all duration-300 ${showButtons}`}
    >
      {project.github && project.github !== '#' && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label="Ver código en GitHub"
          className="rounded-lg border border-border-main bg-bg-surface/95 p-2 text-text-main backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-brand-main hover:text-white active:scale-95"
        >
          <FaGithub size={16} />
        </a>
      )}

      {project.demo && project.demo !== '#' && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label="Ver demo en vivo"
          className="rounded-lg border border-border-main bg-bg-surface/95 p-2 text-text-main backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-brand-success hover:text-white active:scale-95"
        >
          <FaExternalLinkAlt size={14} />
        </a>
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onInfoClick(project, e);
        }}
        aria-label="Más información"
        className="rounded-lg border border-border-main bg-bg-surface/95 p-2 text-text-main backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-brand-hover hover:text-white active:scale-95"
      >
        <FaInfoCircle size={16} />
      </button>
    </div>
  );
};

/* ────────────────────────────────────────────────────────────
   CONTENIDO DE LA TARJETA
   ──────────────────────────────────────────────────────────── */
const ProjectCardContent = ({ project, isActive, isMobile }) => {
  const maxTech = isMobile ? 3 : 4;
  const visibleTech = project.tech.slice(0, maxTech);
  const remaining = project.tech.length - maxTech;

  return (
    <div
      className={`space-y-3 p-5 transition-all duration-300 md:p-6 ${
        isActive ? 'bg-brand-main/5' : ''
      }`}
    >
      {/* Título */}
      <h3
        className={`text-lg font-bold tracking-tight transition-colors duration-300 md:text-xl ${
          isActive ? 'text-brand-main' : 'text-text-main group-hover:text-brand-main'
        }`}
      >
        {project.title}
      </h3>

      {/* Descripción */}
      <p className="line-clamp-2 text-xs leading-relaxed text-text-muted md:text-sm">
        {project.description}
      </p>

      {/* Tecnologías */}
      <div className="flex flex-wrap gap-1.5 border-t border-border-main pt-3">
        {visibleTech.map((tech) => {
          const techInfo = getTechIcon(tech);
          return (
            <TechBadge
              key={tech}
              name={tech}
              icon={techInfo.icon}
              color={techInfo.color}
            />
          );
        })}
        {remaining > 0 && (
          <span className="self-center px-2 text-[9px] font-medium text-text-subtle md:text-[10px]">
            +{remaining}
          </span>
        )}
      </div>

      {/* Stats rápidas */}
      {project.features?.length > 0 && (
        <div className="flex items-center gap-3 pt-2 text-[10px] text-text-subtle">
          <span className="flex items-center gap-1">
            <FaChartLine size={10} />
            {project.features.length} features
          </span>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;