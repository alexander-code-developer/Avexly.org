// utils/icons.js
import {
  FaGithub,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaVideo,
  FaCode,
  FaChartLine,
  FaTimes,
  FaDesktop,
  FaRocket,
  FaAws,
  FaRobot,
} from "react-icons/fa";

import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiPostgresql,
  SiPrisma,
  SiStripe,
  SiExpress,
  SiTensorflow,
  SiRedis,
  SiJavascript,
  SiPython,
  SiDjango,
  SiFlask,
  SiDocker,
  SiKubernetes,
  SiFirebase,
  SiGraphql,
  SiRedux,
} from "react-icons/si";

/* ────────────────────────────────────────────────────────────
   MAPA DE ÍCONOS — colores 100% desde el @theme vino/pastel
   ──────────────────────────────────────────────────────────── */
export const ICON_MAP = {
  // ─── Frontend ───
  "React":          { icon: SiReact,       color: "text-brand-main" },
  "React Native":   { icon: SiReact,       color: "text-brand-hover" },
  "Next.js":        { icon: SiNextdotjs,   color: "text-text-main" },
  "Tailwind":       { icon: SiTailwindcss, color: "text-accent-mauve" },
  "Tailwind CSS":   { icon: SiTailwindcss, color: "text-accent-mauve" },
  "TypeScript":     { icon: SiTypescript,  color: "text-brand-hover" },
  "JavaScript":     { icon: SiJavascript,  color: "text-accent-cream" },
  "Redux":          { icon: SiRedux,       color: "text-accent-mauve" },
  "Framer Motion":  { icon: FaCode,        color: "text-brand-hover" },

  // ─── Backend ───
  "Node.js":        { icon: SiNodedotjs,   color: "text-brand-success" },
  "Express":        { icon: SiExpress,     color: "text-text-muted" },
  "Python":         { icon: SiPython,      color: "text-brand-hover" },
  "Django":         { icon: SiDjango,      color: "text-brand-success" },
  "Flask":          { icon: SiFlask,       color: "text-text-muted" },

  // ─── Bases de datos ───
  "MongoDB":        { icon: SiMongodb,     color: "text-brand-success" },
  "PostgreSQL":     { icon: SiPostgresql,  color: "text-brand-hover" },
  "Prisma":         { icon: SiPrisma,      color: "text-text-main" },
  "Redis":          { icon: SiRedis,       color: "text-brand-error" },

  // ─── DevOps & Cloud ───
  "Docker":         { icon: SiDocker,      color: "text-brand-hover" },
  "Kubernetes":     { icon: SiKubernetes,  color: "text-brand-main" },
  "AWS":            { icon: FaAws,         color: "text-accent-cream" },
  "Firebase":       { icon: SiFirebase,    color: "text-accent-cream" },
  "Cloudinary":     { icon: FaCode,        color: "text-accent-mauve" },
  "Cloud":          { icon: FaCode,        color: "text-accent-mauve" },

  // ─── Payments ───
  "Stripe":         { icon: SiStripe,      color: "text-accent-mauve" },

  // ─── APIs ───
  "GraphQL":        { icon: SiGraphql,     color: "text-brand-hover" },

  // ─── AI/ML ───
  "AI":             { icon: SiTensorflow,  color: "text-accent-mauve" },

  // ─── Categorías ───
  "Frontend":       { icon: FaCode,        color: "text-brand-main" },
  "Backend":        { icon: FaCode,        color: "text-brand-success" },
  "Full Stack":     { icon: SiExpress,     color: "text-brand-hover" },

  // ─── Default ───
  "default":        { icon: FaCode,        color: "text-text-muted" },
};

/* ────────────────────────────────────────────────────────────
   HELPERS
   ──────────────────────────────────────────────────────────── */
export const getTechIcon = (tech) => ICON_MAP[tech] || ICON_MAP.default;

export const getTechIconOnly = (tech) => {
  const iconInfo = ICON_MAP[tech] || ICON_MAP.default;
  return iconInfo.icon;
};

/* ────────────────────────────────────────────────────────────
   EXPORTS DE ÍCONOS COMUNES
   ──────────────────────────────────────────────────────────── */
export {
  FaGithub,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaVideo,
  FaCode,
  FaChartLine,
  FaTimes,
  FaDesktop,
  FaRocket,
  FaAws,
  FaRobot,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiPostgresql,
  SiPrisma,
  SiStripe,
  SiExpress,
  SiTensorflow,
  SiRedis,
  SiJavascript,
  SiPython,
  SiDjango,
  SiFlask,
  SiDocker,
  SiKubernetes,
  SiFirebase,
  SiGraphql,
  SiRedux,
};