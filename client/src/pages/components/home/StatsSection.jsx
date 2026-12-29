import React, { useState } from 'react';
import { LuRocket, LuAward, LuSparkles } from "react-icons/lu";
import statsData from "../../../data/stats.json";

const ICON_MAP = {
  LuRocket: <LuRocket />,
  LuAward: <LuAward />,
  LuSparkles: <LuSparkles />,
};

/* Colores → tokens vino/pastel (antes blue/emerald/purple) */
const COLOR_MAP = {
  blue: {
    bg: 'from-brand-main/15 to-transparent',
    text: 'text-brand-main',
  },
  emerald: {
    bg: 'from-brand-success/15 to-transparent',
    text: 'text-brand-success',
  },
  purple: {
    bg: 'from-accent-mauve/30 to-transparent',
    text: 'text-brand-hover',
  },
};

const StatsSection = () => {
  const [activeIdx, setActiveIdx] = useState(null);

  return (
    <section className="relative overflow-hidden bg-bg-base py-12 lg:pb-10 lg:pt-20">
      {/* Grid decorativa sutil */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#F0E4E1_1px,transparent_1px),linear-gradient(to_bottom,#F0E4E1_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-0 overflow-hidden rounded-[2.5rem] border border-border-main bg-bg-surface/60 backdrop-blur-md md:grid-cols-3">
          {statsData.stats.map((stat, idx) => {
            const colors = COLOR_MAP[stat.colorID] || COLOR_MAP.blue;
            const isActive = activeIdx === idx;

            return (
              <div
                key={stat.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                onClick={() => setActiveIdx(isActive ? null : idx)}
                className={`group relative cursor-pointer border-border-main p-12 transition-all duration-700 ${
                  idx !== statsData.stats.length - 1 ? 'md:border-r' : ''
                } border-b md:border-b-0 ${
                  isActive ? 'bg-bg-elevated/80' : 'hover:bg-bg-elevated/50'
                }`}
              >
                {/* Glow de fondo dinámico */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${colors.bg} transition-opacity duration-700 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div className="relative z-10">
                  <div className="mb-8 flex items-center justify-between">
                    <div
                      className={`transform rounded-2xl border bg-bg-surface p-4 transition-all duration-500 ${
                        isActive
                          ? `scale-110 border-border-hover shadow-2xl ${colors.text}`
                          : 'border-border-main text-text-subtle'
                      }`}
                    >
                      {React.cloneElement(ICON_MAP[stat.icon], { size: 24 })}
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-text-subtle">
                      Data_Point.0{idx + 1}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <div className="group relative overflow-hidden">
                      <span
                        className={`block text-6xl font-black tracking-tighter transition-all duration-700 md:text-7xl ${
                          isActive ? 'translate-x-2 text-text-main' : 'text-text-muted'
                        }`}
                      >
                        {stat.value}
                      </span>
                    </div>

                    <span
                      className={`mt-4 text-sm font-bold uppercase tracking-widest transition-colors duration-500 ${
                        isActive ? 'text-text-main' : 'text-text-muted'
                      }`}
                    >
                      {stat.label}
                    </span>

                    <div className="mt-6 flex items-center gap-3">
                      <div
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                          isActive
                            ? 'animate-pulse bg-brand-success shadow-[0_0_10px_rgba(143,166,142,0.6)]'
                            : 'bg-border-hover'
                        }`}
                      />
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 ${
                          isActive ? 'text-text-muted' : 'text-text-subtle'
                        }`}
                      >
                        {stat.detail}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Esquina técnica */}
                <div
                  className={`absolute right-0 top-0 p-4 transition-opacity duration-700 ${
                    isActive ? 'opacity-100' : 'opacity-10'
                  }`}
                >
                  <div
                    className={`h-6 w-6 border-r-2 border-t-2 ${
                      isActive ? 'border-brand-main/40' : 'border-border-hover'
                    }`}
                  />
                </div>

                {/* Indicador inferior */}
                <div
                  className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-brand-main/40 to-transparent transition-all duration-1000 ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;