import React from "react";
import { Link } from "react-router-dom";
import {
  FaCode,
  FaCoffee,
  FaBookOpen,
  FaAward,
  FaHeart,
  FaRocket,
  FaCheckCircle,
  FaTerminal,
  FaArrowRight,
  FaStar,
  FaCss3,
  FaGuitar,
  FaChess,
  FaFutbol,
  FaKeyboard,
  FaBook,
  FaServer,
  FaNetworkWired,
  FaGlobe,
} from "react-icons/fa";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiGithub,
  SiGit,
  SiNpm,
  SiVite,
  SiFigma,
  SiJavascript,
  SiHtml5,
  SiPostgresql,
} from "react-icons/si";
import { GiPoolTriangle } from "react-icons/gi";
import GlassCard from "../components/ui/GlassCard";
import data from "../data/about.json";

const profileImageMain =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop";
const profileImageSecondary =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop";
const ctaImage =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop";

const About = () => {
  const { about } = data;

  /* ─── STATS ─── */
  const statsData = [
    {
      icon: FaCode,
      value: about.bio.stats[0]?.value,
      label: about.bio.stats[0]?.label,
      animation:
        "group-hover/stat:rotate-12 group-hover/stat:scale-125 group-hover/stat:text-brand-main",
    },
    {
      icon: FaCoffee,
      value: about.bio.stats[1]?.value,
      label: about.bio.stats[1]?.label,
      animation:
        "group-hover/stat:-translate-y-2 group-hover/stat:scale-125 group-hover/stat:text-brand-hover",
    },
    {
      icon: FaBookOpen,
      value: about.bio.stats[2]?.value,
      label: about.bio.stats[2]?.label,
      animation:
        "group-hover/stat:rotate-[-15deg] group-hover/stat:scale-125 group-hover/stat:text-brand-main",
    },
    {
      icon: FaAward,
      value: about.bio.stats[3]?.value,
      label: about.bio.stats[3]?.label,
      animation:
        "group-hover/stat:scale-125 group-hover/stat:rotate-[360deg] group-hover/stat:text-brand-main",
    },
  ];

  /* ─── HOBBIES ─── */
  const hobbies = [
    { icon: FaCode, name: "Coding", color: "text-brand-main" },
    { icon: FaGuitar, name: "Playing Guitar", color: "text-brand-hover" },
    { icon: FaKeyboard, name: "Playing Keyboard", color: "text-text-muted" },
    { icon: FaBook, name: "Reading", color: "text-brand-main" },
    { icon: FaChess, name: "Chess", color: "text-brand-hover" },
    { icon: FaFutbol, name: "Soccer", color: "text-brand-main" },
    { icon: GiPoolTriangle, name: "Billar", color: "text-brand-hover" },
  ];

  /* ─── CAPACIDADES END-TO-END (NUEVO) ─── */
  const capabilities = [
    {
      title: "Software Engineering",
      icon: FaCode,
      items: [
        "Web Apps & SaaS Development",
        "Cross-platform Mobile Apps",
        "REST APIs & Scalable Architectures",
        "Custom UI Libraries & Design Systems",
      ],
      color: "text-brand-main",
      bg: "bg-brand-main/10",
      border: "border-brand-main/20",
    },
    {
      title: "Infrastructure & DevOps",
      icon: FaServer,
      items: [
        "Domain Purchase & DNS Configuration",
        "Production Deployments (VPS, Railway, Vercel)",
        "Linux Servers, Nginx, Apache, IIS",
        "CI/CD, Docker & System Monitoring",
      ],
      color: "text-brand-hover",
      bg: "bg-brand-hover/10",
      border: "border-brand-hover/20",
    },
    {
      title: "Networks, Systems & Hardware",
      icon: FaNetworkWired,
      items: [
        "Router & Access Point Configuration",
        "IP Addressing, Subnets & VLANs",
        "OS Installation & Executable Builds",
        "Hardware Integration (NFC, IoT, Sensors)",
      ],
      color: "text-brand-success",
      bg: "bg-brand-success/10",
      border: "border-brand-success/20",
    },
  ];

  /* ─── TECNOLOGÍAS (colores → tokens vino/pastel) ─── */
  const technologies = [
    { icon: SiReact, name: "React", color: "text-brand-main" },
    { icon: SiNextdotjs, name: "Next.js", color: "text-text-main" },
    { icon: SiTypescript, name: "TypeScript", color: "text-brand-hover" },
    { icon: SiJavascript, name: "JavaScript", color: "text-accent-cream" },
    { icon: SiTailwindcss, name: "Tailwind", color: "text-accent-mauve" },
    { icon: SiHtml5, name: "HTML5", color: "text-brand-error" },
    { icon: FaCss3, name: "CSS3", color: "text-brand-hover" },
    { icon: SiNodedotjs, name: "Node.js", color: "text-brand-success" },
    { icon: SiMongodb, name: "MongoDB", color: "text-brand-success" },
    { icon: SiPostgresql, name: "PostgreSQL", color: "text-brand-hover" },
    { icon: SiGithub, name: "GitHub", color: "text-text-main" },
    { icon: SiGit, name: "Git", color: "text-brand-error" },
    { icon: SiNpm, name: "NPM", color: "text-brand-error" },
    { icon: SiVite, name: "Vite", color: "text-accent-mauve" },
    { icon: SiFigma, name: "Figma", color: "text-brand-hover" },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-bg-base px-4 pt-12 text-text-main selection:bg-brand-main/20 lg:py-24">
      {/* Luz ambiental pastel */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-full -translate-x-1/2">
        <div className="absolute left-10 top-20 h-[500px] w-[500px] animate-pulse rounded-full bg-accent-rose/30 blur-[150px]" />
        <div className="absolute bottom-20 right-10 h-[500px] w-[500px] animate-pulse rounded-full bg-accent-mauve/25 blur-[150px]" />
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-cream/40 blur-[180px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* ─── ENCABEZADO ─── */}
        <div className="mb-16 text-center md:mb-20">
          <h2 className="mb-4 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-brand-main/80 md:text-[11px]">
            <span className="h-[2px] w-12 bg-brand-main/40" />
            {about.header.subtitle}
            <span className="h-[2px] w-12 bg-brand-main/40" />
          </h2>
          <h1 className="text-4xl font-black leading-tight tracking-tight text-text-main md:text-6xl lg:text-7xl">
            {about.header.title_main}{" "}
            <span className="bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve bg-clip-text text-transparent">
              {about.header.title_highlight}
            </span>
          </h1>
        </div>

        {/* ─── GRID PRINCIPAL ─── */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* ═══ FILA 1: ABOUT ME ═══ */}
          <GlassCard className="group relative overflow-hidden rounded-[3rem] border border-border-main bg-bg-surface/70 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:bg-bg-surface/90 md:p-12 lg:col-span-12">
            {/* Encabezado tipo terminal */}
            <div className="mb-8 flex items-center gap-4 border-b border-border-main pb-6">
              <div className="rounded-2xl bg-bg-elevated p-3.5 text-text-main shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-brand-main group-hover:text-white">
                <FaTerminal size={22} />
              </div>
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-text-main md:text-3xl">
                  {about.bio.title}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Columna izquierda: texto, hobbies, stats */}
              <div className="flex h-full flex-col justify-between lg:col-span-7">
                <div>
                  <div className="space-y-4 text-base font-normal leading-relaxed text-text-muted md:text-lg">
                    <p
                      dangerouslySetInnerHTML={{
                        __html: about.bio.description_1,
                      }}
                    />
                    <p className="text-text-muted/90">
                      {about.bio.description_2}
                    </p>
                  </div>

                  {/* Hobbies */}
                  <div className="mt-8 border-t border-border-main pt-6">
                    <h4 className="mb-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-main/80">
                      <FaHeart className="text-brand-main" size={12} />
                      Hobbies
                    </h4>
                    <div className="flex flex-wrap gap-2.5">
                      {hobbies.map((hobby, i) => (
                        <div
                          key={i}
                          className="group/hobby flex cursor-default items-center gap-2 rounded-xl border border-border-main bg-bg-elevated/80 px-3 py-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-main/40 hover:shadow-md"
                        >
                          <hobby.icon
                            className={`text-sm ${hobby.color} transition-transform duration-300 group-hover/hobby:scale-125`}
                          />
                          <span className="text-xs font-semibold text-text-main">
                            {hobby.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border-main pt-6 md:grid-cols-4">
                  {statsData.map((s, i) => {
                    const StatIcon = s.icon;
                    return (
                      <div
                        key={i}
                        className="group/stat flex cursor-pointer flex-col items-center text-center"
                      >
                        <div className="mb-2 rounded-xl bg-bg-elevated p-3 shadow-sm transition-all duration-300 group-hover/stat:bg-brand-main">
                          <StatIcon
                            className={`text-xl text-text-main transition-all duration-500 group-hover/stat:text-white ${s.animation}`}
                          />
                        </div>
                        <span className="text-2xl font-black tracking-tight text-text-main">
                          {s.value}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                          {s.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Columna derecha: imágenes superpuestas */}
              <div className="relative flex h-[350px] items-center justify-center lg:col-span-5 md:h-[450px]">
                {/* Imagen principal */}
                <div className="absolute right-0 top-0 z-10 h-[75%] w-[85%] overflow-hidden rounded-[2rem] border-4 border-bg-surface shadow-2xl transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]">
                  <img
                    src={profileImageMain}
                    alt="Profile main"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Imagen secundaria */}
                <div className="absolute bottom-0 left-0 z-20 h-[55%] w-[70%] overflow-hidden rounded-[2rem] border-4 border-bg-surface shadow-2xl transition-transform duration-500 group-hover:rotate-2 group-hover:scale-[1.05]">
                  <img
                    src={profileImageSecondary}
                    alt="Profile secondary"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Badge flotante */}
                <div className="absolute -bottom-4 right-4 z-30 flex items-center gap-2 rounded-full border border-border-main bg-bg-surface/95 px-4 py-2 shadow-xl backdrop-blur-md transition-all duration-500 group-hover:-translate-y-1 md:right-8">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-success" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-text-main">
                    End-to-End Solver
                  </span>
                </div>

                {/* Círculo decorativo */}
                <div className="absolute left-1/2 top-1/2 -z-0 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-rose/40 blur-2xl" />
              </div>
            </div>

            {/* ─── NUEVO: CAPACIDADES END-TO-END ─── */}
            <div className="mt-10 border-t border-border-main pt-8">
              <h4 className="mb-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-main/80">
                <FaGlobe className="text-brand-main" size={12} />
                What I Can Solve For You
              </h4>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {capabilities.map((cap, idx) => {
                  const CapIcon = cap.icon;
                  return (
                    <div
                      key={idx}
                      className={`group/cap rounded-2xl border ${cap.border} ${cap.bg} p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md`}
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div className="rounded-lg bg-bg-surface/80 p-2.5 shadow-sm">
                          <CapIcon className={`h-5 w-5 ${cap.color}`} />
                        </div>
                        <h5 className="text-sm font-black uppercase tracking-wider text-text-main">
                          {cap.title}
                        </h5>
                      </div>
                      <ul className="space-y-2">
                        {cap.items.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs leading-relaxed text-text-muted"
                          >
                            <FaCheckCircle className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${cap.color}`} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </GlassCard>

          {/* ═══ FILA 2 y 3: COLUMNA IZQUIERDA (CTA + Comunidad) ═══ */}
          <div className="flex flex-col gap-8 lg:col-span-5 lg:row-span-2">
            {/* CTA Card */}
            <div className="group relative flex flex-col items-center justify-center gap-6 overflow-hidden rounded-[3rem] border border-border-main p-8 shadow-2xl transition-all duration-500 hover:-translate-y-2 md:p-10">
              <div className="absolute inset-0 z-0">
                <img
                  src={ctaImage}
                  alt="CTA Background"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-main/95 via-brand-main/85 to-text-main/70" />
              </div>

              <div className="relative z-10 space-y-3 text-center">
                <h4 className="text-2xl font-black tracking-tight text-white md:text-3xl">
                  {about.cta.title}
                </h4>
                <p className="text-base font-normal text-accent-rose">
                  {about.cta.subtitle}
                </p>
              </div>

              <Link
                to="/contact"
                className="group/btn relative z-10 shrink-0 overflow-hidden whitespace-nowrap rounded-2xl bg-bg-surface px-8 py-4 text-lg font-black text-brand-main shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-3">
                  {about.cta.button}
                  <FaArrowRight className="text-sm transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                </span>
                <div className="absolute inset-0 bg-accent-rose opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
              </Link>
            </div>

            {/* Tarjeta de Comunidad */}
            <div className="group flex flex-1 flex-col items-center justify-center gap-5 rounded-[3rem] border border-border-main bg-bg-surface/70 p-8 text-center shadow-2xl backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:bg-bg-surface/90">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-rose/40 to-brand-main/20 text-text-main shadow-md transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                <FaHeart size={28} className="animate-pulse text-brand-main" />
              </div>
              <p className="px-4 text-xs font-bold uppercase leading-relaxed tracking-wider text-text-muted md:text-sm">
                {about.cta.community}
              </p>
              <div className="flex gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    size={12}
                    className="cursor-pointer text-brand-main transition-transform duration-300 hover:scale-150"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ═══ COLUMNA DERECHA: TECNOLOGÍAS ═══ */}
          <GlassCard className="flex flex-col rounded-[3rem] border border-border-main bg-bg-surface/70 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:bg-bg-surface/90 md:p-10 lg:col-span-7 lg:row-span-2">
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border-main pb-6 md:flex-row md:items-center">
              <h3 className="flex items-center gap-3 text-2xl font-bold text-text-main">
                <div className="rounded-xl bg-bg-elevated p-2.5 text-brand-main">
                  <FaRocket size={20} />
                </div>
                {about.skills.title}
              </h3>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-bg-elevated px-3 py-1 text-[10px] font-black uppercase tracking-wider text-brand-main/80">
                  Stack
                </span>
              </div>
            </div>

            <div className="grid flex-grow grid-cols-2 content-start gap-3 md:grid-cols-3">
              {technologies.map((tech, i) => (
                <div
                  key={i}
                  className="group/tech flex cursor-default items-center gap-2.5 rounded-2xl border border-border-main bg-bg-surface/80 p-3 shadow-sm transition-all duration-300 hover:border-brand-main/40 hover:shadow-md"
                >
                  <tech.icon
                    className={`shrink-0 text-lg ${tech.color} transition-transform duration-300 group-hover/tech:scale-125`}
                  />
                  <span className="truncate text-xs font-semibold text-text-main">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-3xl border border-border-main bg-gradient-to-br from-bg-elevated to-bg-base p-6 transition-all duration-300 hover:shadow-inner">
              <h4 className="mb-5 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-main/80">
                <FaStar className="text-brand-main" size={12} />
                {about.skills.methodologies_label}
              </h4>
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {about.skills.methodologies.map((item, i) => (
                  <li
                    key={i}
                    className="group/item flex items-start gap-3 text-sm font-medium text-text-muted"
                  >
                    <FaCheckCircle className="mt-0.5 shrink-0 text-brand-success transition-transform group-hover/item:scale-110" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default About;