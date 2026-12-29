// EmptyState.jsx
import { FaCode } from "react-icons/fa";

const EmptyState = ({ onResetFilter }) => {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      {/* Icono circular con borde sutil */}
      <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full border border-border-main bg-bg-elevated">
        <FaCode className="h-7 w-7 text-brand-main/60" />
      </div>

      {/* Título */}
      <h3 className="mb-2 text-lg font-bold text-text-main">
        Sin resultados
      </h3>

      {/* Descripción */}
      <p className="mb-6 max-w-xs text-sm text-text-muted">
        No se encontraron proyectos con este filtro.
      </p>

      {/* Botón */}
      <button
        type="button"
        onClick={onResetFilter}
        className="rounded-xl bg-brand-main px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(123,45,62,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-hover active:scale-95"
      >
        Ver todos los proyectos
      </button>
    </div>
  );
};

export default EmptyState;