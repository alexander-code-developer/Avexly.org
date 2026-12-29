import React, { useState } from 'react';
import { HiOutlineExternalLink } from "react-icons/hi";
import { BsLightningCharge, BsArrowRightShort } from "react-icons/bs";
import { IoCodeSlash } from "react-icons/io5";

import skillsData from "../../../data/skills.json";
import {
  SiNextdotjs, SiTypescript, SiMongodb, SiPython,
  SiPostgresql, SiAndroidstudio, SiLaravel, SiTailwindcss, SiUnity,
  SiDocker, SiFigma, SiGithub,
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";

const ICON_MAP = {
  SiNextdotjs, FaNodeJs, SiTypescript, SiMongodb, SiPython,
  SiPostgresql, SiAndroidstudio, SiLaravel, SiTailwindcss,
  SiUnity, SiDocker, SiFigma, SiGithub,
};

const SkillsSection = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [galleryIndices, setGalleryIndices] = useState({});

  const handleCardClick = (e, index, skill) => {
    if (e.target.closest('a')) return;

    const currentIdx = galleryIndices[index] || 0;
    const nextIdx = (currentIdx + 1) % (skill.gallery?.length || 1);
    setGalleryIndices({ ...galleryIndices, [index]: nextIdx });

    if (activeCard === index) {
      setActiveCard(null);
    } else {
      setActiveCard(index);
    }
  };

  return (
    <section className="relative overflow-hidden bg-bg-base px-6 py-24">
      {/* Fondo radial pastel */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(240,228,225,0.5),transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-24 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <h2 className="font-mono text-sm uppercase tracking-[0.4em] text-brand-main/80">
              Tech-Stack Deployment
            </h2>
            <h3 className="text-6xl font-black uppercase leading-none tracking-tighter text-text-main md:text-8xl">
              Core <br />
              <span className="bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve bg-clip-text text-transparent">
                Engines.
              </span>
            </h3>
          </div>
          <p className="max-w-xs font-mono text-xs uppercase leading-relaxed text-text-muted md:text-right">
            // Tap cards to deploy technical specs & scan architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillsData.skills.map((skill, index) => {
            const IconComponent = ICON_MAP[skill.iconType] || IoCodeSlash;
            const isActive = activeCard === index;
            const currentImg = skill.gallery[galleryIndices[index] || 0];

            return (
              <div
                key={skill.id}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
                onClick={(e) => handleCardClick(e, index, skill)}
                className={`group relative h-[450px] cursor-pointer overflow-hidden rounded-[2.5rem] border bg-bg-surface/50 backdrop-blur-3xl transition-all duration-700 transform-gpu ${
                  isActive ? 'scale-[0.98] border-brand-main/50' : 'border-border-main'
                }`}
              >
                {/* Galería de fondo */}
                <div
                  className={`absolute inset-0 z-0 transition-opacity duration-700 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={currentImg}
                    alt="project"
                    className={`h-full w-full object-cover opacity-20 grayscale transition-transform duration-[2s] ${
                      isActive ? 'scale-100' : 'scale-110'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-transparent" />
                </div>

                {/* Brand glow (vino suave) */}
                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
                    isActive ? 'opacity-30' : 'opacity-0'
                  }`}
                  style={{
                    background: 'radial-gradient(circle at 50% 0%, rgba(123,45,62,0.35), transparent 70%)',
                  }}
                />

                <div className="relative z-20 flex h-full flex-col justify-between p-10">
                  <div className="flex items-start justify-between">
                    <div
                      className="text-6xl transition-all duration-700"
                      style={{ color: isActive ? '#7B2D3E' : '#B8A8AB' }}
                    >
                      <IconComponent
                        className={`${isActive ? 'rotate-0' : '-rotate-12'} transition-transform duration-500`}
                      />
                    </div>

                    <div
                      className={`flex flex-col gap-3 transition-all duration-500 transform ${
                        isActive
                          ? 'translate-x-0 opacity-100'
                          : 'pointer-events-none translate-x-10 opacity-0'
                      }`}
                    >
                      <a
                        href={skill.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border-main bg-bg-elevated text-text-main shadow-xl backdrop-blur-xl transition-all hover:bg-brand-main hover:text-white"
                      >
                        <HiOutlineExternalLink size={22} />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-widest text-brand-success">
                        <span
                          className={`h-1.5 w-1.5 rounded-full bg-brand-success ${
                            isActive ? 'animate-pulse' : ''
                          }`}
                        />
                        {skill.status}
                      </span>
                      <h4 className="text-3xl font-black uppercase leading-none tracking-tighter text-text-main">
                        {skill.name}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-lg border px-3 py-1 font-mono text-[10px] uppercase tracking-tighter transition-all ${
                          isActive
                            ? 'border-brand-main/50 text-brand-main'
                            : 'border-border-main text-text-muted'
                        }`}
                      >
                        {skill.tech}
                      </span>
                    </div>

                    <div className="h-4 overflow-hidden">
                      <p
                        className={`flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-brand-main transition-transform duration-500 ${
                          isActive ? 'translate-y-0' : 'translate-y-4'
                        }`}
                      >
                        <BsLightningCharge /> Tap to scan next project
                      </p>
                    </div>
                  </div>

                  {/* Footer con Level dinámico */}
                  <div className="border-t border-border-main pt-6">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-text-subtle">
                        Level.{skill.level || 'Initialized'}
                      </p>
                      <BsArrowRightShort
                        className={`transition-colors ${
                          isActive ? 'text-brand-main' : 'text-text-subtle/40'
                        }`}
                        size={20}
                      />
                    </div>
                    <div className="h-[2px] w-full overflow-hidden rounded-full bg-border-main">
                      <div
                        className={`h-full origin-left transition-all duration-[1s] ease-out ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                        style={{
                          width: '100%',
                          backgroundColor: '#7B2D3E',
                          boxShadow: '0 0 15px rgba(123,45,62,0.5)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                <span
                  className={`pointer-events-none absolute -bottom-10 -left-6 select-none text-[180px] font-black italic transition-all duration-1000 ${
                    isActive ? 'text-text-main/[0.04]' : 'text-text-main/[0.02]'
                  }`}
                >
                  0{index + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;