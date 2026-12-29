import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowRight, FaChevronDown, FaChevronUp,
  FaCode, FaServer, FaWifi, FaMobile, FaLaptop, FaCloud,
  FaMagnifyingGlass, FaLightbulb, FaPalette, FaTerminal, FaRocket,
  FaChartLine, FaShieldHalved, FaClock, FaStar, FaReact, FaGithub,
  FaDatabase, FaLock, FaBolt, FaCircleCheck, FaArrowUp,
  FaHandshake, FaTrophy, FaGem, FaHeart,
} from 'react-icons/fa6';

/* ────────────────────────────────────────────────────────────
   DATOS
   ──────────────────────────────────────────────────────────── */
const services = [
  {
    icon: FaCode,
    title: 'Desarrollo Web Corporativo',
    description: 'Sitios de alto rendimiento, optimizados para SEO y conversión. Diseño a la medida de tu marca.',
    features: ['React / Next.js', 'Diseño UX/UI', 'Performance 100/100', 'SEO Técnico'],
    accent: 'main',
  },
  {
    icon: FaServer,
    title: 'Plataformas SaaS',
    description: 'Sistemas completos de gestión, suscripciones, dashboards y paneles administrativos multi-tenant.',
    features: ['Multi-tenant', 'Stripe Integration', 'Panel de Admin', 'API REST'],
    accent: 'success',
  },
  {
    icon: FaWifi,
    title: 'Integración NFC & IoT',
    description: 'Conectamos el mundo físico con el digital: chips NFC, tarjetas inteligentes, sensores y hardware.',
    features: ['Chips NFC', 'Gateways IoT', 'Analítica', 'Control de Acceso'],
    accent: 'mauve',
  },
  {
    icon: FaMobile,
    title: 'Aplicaciones Móviles',
    description: 'Apps nativas y multiplataforma para iOS y Android que extienden tu negocio a cada bolsillo.',
    features: ['React Native', 'Flutter', 'Push Notifications', 'Stores'],
    accent: 'main',
  },
  {
    icon: FaLaptop,
    title: 'Diseño UI/UX',
    description: 'Interfaces intuitivas y atractivas que enamoran a tus usuarios y aumentan la retención.',
    features: ['Wireframes', 'Prototipos', 'Design System', 'User Testing'],
    accent: 'success',
  },
  {
    icon: FaCloud,
    title: 'DevOps & Cloud',
    description: 'Infraestructura escalable, despliegues automatizados y monitoreo 24/7 en la nube.',
    features: ['AWS / GCP', 'CI/CD', 'Docker', 'Monitoreo'],
    accent: 'mauve',
  },
];

const process = [
  { step: '01', title: 'Descubrimiento', desc: 'Entendemos tu negocio, objetivos y usuarios.', icon: FaMagnifyingGlass },
  { step: '02', title: 'Estrategia', desc: 'Diseñamos la arquitectura y el roadmap técnico.', icon: FaLightbulb },
  { step: '03', title: 'Diseño', desc: 'Prototipamos la experiencia y la interfaz visual.', icon: FaPalette },
  { step: '04', title: 'Desarrollo', desc: 'Construimos con código limpio y escalable.', icon: FaTerminal },
  { step: '05', title: 'Lanzamiento', desc: 'Desplegamos, monitoreamos y optimizamos.', icon: FaRocket },
];

const stats = [
  { value: '50+', label: 'Proyectos entregados', icon: FaChartLine },
  { value: '99.5%', label: 'Uptime garantizado', icon: FaShieldHalved },
  { value: '<24h', label: 'Tiempo de respuesta', icon: FaClock },
  { value: '6+', label: 'Años de experiencia', icon: FaStar },
];

const techStack = [
  { icon: FaReact, name: 'React' },
  { icon: FaCode, name: 'TypeScript' },
  { icon: FaTerminal, name: 'Node.js' },
  { icon: FaDatabase, name: 'PostgreSQL' },
  { icon: FaCloud, name: 'Cloud' },
  { icon: FaLock, name: 'Auth' },
  { icon: FaBolt, name: 'Performance' },
  { icon: FaGithub, name: 'GitHub' },
];

const testimonials = [
  { quote: 'Avexly transformó completamente nuestra operación. El sistema NFC que implementaron aumentó nuestras ventas un 40%.', author: 'María González', role: 'Directora, Panadería La Tradición', rating: 5 },
  { quote: 'La plataforma SaaS que desarrollaron es robusta, elegante y fácil de usar. El equipo siempre está disponible.', author: 'Carlos Ruiz', role: 'Fundador, Museo Digital MX', rating: 5 },
  { quote: 'Pasamos de hojas de Excel a un sistema completo en 6 semanas. Profesionales de principio a fin.', author: 'Ana Martínez', role: 'Gerente, Concesionario AutoMax', rating: 5 },
];

const faqs = [
  { q: '¿Cuánto tiempo toma desarrollar un proyecto?', a: 'Depende de la complejidad. Una landing page puede tomar 2 semanas; una plataforma SaaS completa entre 6 y 12 semanas. Siempre entregamos un cronograma claro antes de comenzar.' },
  { q: '¿Cómo funcionan los chips NFC?', a: 'Los chips NFC son etiquetas físicas que se comunican con el teléfono por contacto. Los programamos para que al escanearlos abran una URL, formulario o acción específica. Ideales para menús, fichas de producto y tarjetas de presentación.' },
  { q: '¿Qué pasa si el proyecto necesita cambios después de la entrega?', a: 'Todos nuestros planes incluyen un periodo de soporte post-lanzamiento. Después de ese periodo, cualquier cambio o nuevo módulo se cotiza por separado.' },
  { q: '¿Puedo pagar en mensualidades?', a: 'Sí. Ofrecemos planes flexibles: pago único con descuento, 50/50, o instalación + mensualidades. Lo definimos juntos según tu flujo de caja.' },
  { q: '¿Trabajan con clientes fuera de México?', a: 'Sí, trabajamos de forma remota con clientes de toda Latinoamérica y Estados Unidos. Todo el proceso puede llevarse a cabo sin reuniones presenciales.' },
];

const values = [
  { icon: FaGem, title: 'Calidad Premium', desc: 'No entregamos nada que no nos enorgullezca.' },
  { icon: FaHandshake, title: 'Transparencia', desc: 'Comunicación clara en cada etapa del proyecto.' },
  { icon: FaTrophy, title: 'Resultados', desc: 'Nos medimos por el impacto en tu negocio.' },
  { icon: FaHeart, title: 'Pasión', desc: 'Amamos lo que hacemos y se nota en cada línea.' },
];

const team = [
  { name: 'Alexander Martínez', role: 'Fundador & Lead Developer', initials: 'AM' },
  { name: 'María López', role: 'UI/UX Designer', initials: 'ML' },
  { name: 'Carlos Ruiz', role: 'Backend Engineer', initials: 'CR' },
  { name: 'Ana García', role: 'Project Manager', initials: 'AG' },
];

/* ────────────────────────────────────────────────────────────
   MAPA DE ACENTOS (clases reales — Tailwind no acepta dinámicas)
   ──────────────────────────────────────────────────────────── */
const accentMap = {
  main: {
    iconBg: 'bg-brand-main/10 border-brand-main/20',
    iconText: 'text-brand-main',
    check: 'text-brand-main',
    orb: 'bg-brand-main/5',
  },
  success: {
    iconBg: 'bg-accent-sage/40 border-accent-sage/60',
    iconText: 'text-brand-success',
    check: 'text-brand-success',
    orb: 'bg-accent-sage/20',
  },
  mauve: {
    iconBg: 'bg-accent-mauve/30 border-accent-mauve/50',
    iconText: 'text-brand-hover',
    check: 'text-brand-hover',
    orb: 'bg-accent-mauve/20',
  },
};

/* ────────────────────────────────────────────────────────────
   ANIMATION VARIANTS
   ──────────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ────────────────────────────────────────────────────────────
   SUB-COMPONENTES
   ──────────────────────────────────────────────────────────── */
const GlowOrb = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`}
  />
);

const SectionHeading = ({ eyebrow, title, highlight, description, align = 'center' }) => (
  <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <span className="mb-4 block text-[11px] font-bold uppercase tracking-[0.3em] text-brand-main">
      {eyebrow}
    </span>
    <h2 className="mb-4 text-3xl font-black tracking-tighter text-text-main md:text-5xl">
      {title} <span className="text-brand-main">{highlight}</span>
    </h2>
    {description && (
      <p className={`max-w-2xl text-text-muted ${align === 'center' ? 'mx-auto' : ''}`}>
        {description}
      </p>
    )}
  </div>
);

const Marquee = ({ items }) => (
  <div
    className="group relative flex overflow-hidden"
    style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
  >
    <div className="flex w-max animate-[marquee_35s_linear_infinite] gap-12 group-hover:[animation-play-state:paused]">
      {[...items, ...items].map((tech, i) => {
        const Icon = tech.icon;
        return (
          <div key={i} className="flex shrink-0 items-center gap-3 opacity-60 transition-opacity hover:opacity-100">
            <Icon className="h-6 w-6 text-brand-main" aria-hidden="true" />
            <span className="whitespace-nowrap text-sm font-bold text-text-muted">{tech.name}</span>
          </div>
        );
      })}
    </div>
    <style>{`
      @keyframes marquee {
        from { transform: translateX(0); }
        to   { transform: translateX(-50%); }
      }
      @media (prefers-reduced-motion: reduce) {
        .animate-\\[marquee_35s_linear_infinite\\] { animation: none !important; }
      }
    `}</style>
  </div>
);

const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;
  const accent = accentMap[service.accent] || accentMap.main;
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      custom={index}
      viewport={{ once: true, margin: '-80px' }}
      className="group relative overflow-hidden rounded-2xl border border-border-main bg-bg-surface p-8 transition-all duration-500 hover:-translate-y-1 hover:border-border-hover hover:shadow-[0_20px_50px_-25px_rgba(123,45,62,0.25)]"
    >
      <div
        aria-hidden="true"
        className={`absolute -right-20 -top-20 h-56 w-56 rounded-full ${accent.orb} opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100`}
      />
      <div className="relative z-10">
        <div className={`mb-6 inline-flex rounded-2xl border p-4 ${accent.iconBg}`}>
          <Icon className={`h-7 w-7 ${accent.iconText}`} aria-hidden="true" />
        </div>
        <h3 className="mb-3 text-xl font-bold text-text-main md:text-2xl">{service.title}</h3>
        <p className="mb-6 text-sm leading-relaxed text-text-muted">{service.description}</p>
        <ul className="space-y-2">
          {service.features.map((f, j) => (
            <li key={j} className="flex items-center gap-2 text-xs text-text-muted">
              <FaCircleCheck className={`h-3.5 w-3.5 ${accent.check}`} aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};

const FaqItem = ({ faq, index, isOpen, onToggle }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="show"
    custom={index}
    viewport={{ once: true }}
    className="overflow-hidden rounded-2xl border border-border-main bg-bg-surface transition-colors hover:border-border-hover"
  >
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-bg-elevated/60"
    >
      <span className="pr-4 text-sm font-bold text-text-main md:text-base">{faq.q}</span>
      {isOpen ? (
        <FaChevronUp className="h-4 w-4 shrink-0 text-brand-main" aria-hidden="true" />
      ) : (
        <FaChevronDown className="h-4 w-4 shrink-0 text-brand-main" aria-hidden="true" />
      )}
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className="border-t border-border-main px-5 pb-5 pt-4 text-sm leading-relaxed text-text-muted">
            {faq.a}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

/* ────────────────────────────────────────────────────────────
   PÁGINA PRINCIPAL
   ──────────────────────────────────────────────────────────── */
const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollHint(window.scrollY < 100);
      setShowTopBtn(window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const faqItems = useMemo(
    () => faqs.map((faq, i) => ({ ...faq, id: i })),
    []
  );

  return (
    <div className="overflow-x-hidden bg-bg-base text-text-main selection:bg-brand-main/20 -mt-15">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-24">
        {/* Grid decorativa MUY sutil (blanco/rosado, no azul) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#F0E4E1_1px,transparent_1px),linear-gradient(to_bottom,#F0E4E1_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_55%,transparent_100%)]"
        />
        <GlowOrb className="left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 bg-accent-rose/30 md:h-[900px] md:w-[900px]" />
        <GlowOrb className="bottom-0 right-0 h-[300px] w-[300px] bg-accent-mauve/20" />

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="mb-8 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-brand-main/80 md:text-[11px]"
>
  <span className="h-[1px] w-8 bg-brand-main/30" aria-hidden="true" />
  <span className="flex items-center gap-2">
    Disponibles para nuevos proyectos
  </span>
  <span className="h-[1px] w-8 bg-brand-main/30" aria-hidden="true" />
</motion.div> 

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-8 text-4xl font-black leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Convertimos ideas en
            <br />
            <span className="bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve bg-clip-text text-transparent">
              software que escala.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg"
          >
            Somos una agencia especializada en plataformas SaaS, integración de
            hardware NFC y aplicaciones web de alto rendimiento para empresas que
            quieren crecer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-xl bg-brand-main px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-[0_10px_30px_-12px_rgba(123,45,62,0.5)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand-hover hover:shadow-[0_20px_40px_-12px_rgba(155,68,88,0.55)] active:scale-95"
            >
              Iniciar Proyecto
              <FaArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center rounded-xl border border-border-main bg-bg-surface px-8 py-4 text-sm font-bold uppercase tracking-wider text-text-main transition-all duration-300 hover:border-border-hover hover:bg-bg-elevated"
            >
              Ver Portafolio
            </Link>
          </motion.div>


        </div>
      </section>

      {/* ═══════════ MARQUEE TECH ═══════════ */}
      <section className="border-y border-border-main bg-bg-surface/60 py-8">
        <div className="mx-auto mb-6 max-w-7xl px-4">
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-text-subtle">
            Construimos con las mejores tecnologías
          </p>
        </div>
        <Marquee items={techStack} />
      </section>

      {/* ═══════════ SERVICIOS ═══════════ */}
      <section className="relative px-4 py-24">
        <GlowOrb className="left-0 top-1/4 h-96 w-96 bg-accent-rose/20" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Nuestros Servicios"
            title="Soluciones"
            highlight="completas"
            description="Desde la conceptualización hasta el lanzamiento. Cubrimos todo el ciclo de vida de tu producto digital."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PROCESO ═══════════ */}
      <section className="relative overflow-hidden border-y border-border-main bg-bg-surface/60 px-4 py-24">
        <GlowOrb className="right-0 top-0 h-96 w-96 bg-accent-sage/20" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Cómo trabajamos"
            title="Un proceso"
            highlight="transparente"
            description="Cinco pasos claros para llevar tu proyecto del concepto al mercado sin sorpresas."
          />
          <div className="grid gap-4 md:grid-cols-5">
            {process.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.step}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  custom={i}
                  viewport={{ once: true, margin: '-60px' }}
                  className="group relative"
                >
                  <div className="h-full rounded-2xl border border-border-main bg-bg-surface p-6 transition-all duration-300 hover:-translate-y-2 hover:border-border-hover">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-4xl font-black text-text-subtle transition-colors group-hover:text-brand-main/40">
                        {p.step}
                      </span>
                      <Icon className="h-6 w-6 text-brand-main" aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 font-bold text-text-main">{p.title}</h3>
                    <p className="text-xs leading-relaxed text-text-muted">{p.desc}</p>
                  </div>
                  {i < process.length - 1 && (
                    <FaArrowRight
                      className="absolute -right-3 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-brand-main/30 md:block"
                      aria-hidden="true"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ VALORES ═══════════ */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Nuestros Valores" title="Lo que nos" highlight="define" />
          <div className="grid gap-6 md:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  custom={i}
                  viewport={{ once: true }}
                  className="rounded-3xl border border-border-main bg-bg-surface p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-[0_20px_45px_-25px_rgba(123,45,62,0.3)]"
                >
                  <div className="mb-4 inline-flex rounded-2xl bg-brand-main/10 p-4">
                    <Icon className="h-7 w-7 text-brand-main" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 font-bold text-text-main">{v.title}</h3>
                  <p className="text-sm text-text-muted">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ ESTADÍSTICAS ═══════════ */}
      <section className="border-y border-border-main bg-bg-surface/60 px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  custom={i}
                  viewport={{ once: true }}
                  className="group rounded-2xl border border-border-main bg-bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-border-hover md:p-8"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-brand-main/10 p-3 transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6 text-brand-main" aria-hidden="true" />
                  </div>
                  <p className="mb-1 text-3xl font-black text-text-main md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-text-muted">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIOS ═══════════ */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Testimonios"
            title="Lo que dicen"
            highlight="nuestros clientes"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.author}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                custom={i}
                viewport={{ once: true }}
                className="rounded-3xl border border-border-main bg-bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-[0_20px_45px_-25px_rgba(123,45,62,0.3)]"
              >
                <div className="mb-4 flex gap-1" aria-label={`${t.rating} de 5 estrellas`}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <FaStar key={j} className="h-4 w-4 text-brand-main" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mb-6 text-sm italic leading-relaxed text-text-muted">
                  "{t.quote}"
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-border-main pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-main to-accent-mauve">
                    <span className="text-sm font-black text-white">{t.author.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-main">{t.author}</p>
                    <p className="text-xs text-text-subtle">{t.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ EQUIPO ═══════════ */}
      <section className="border-y border-border-main bg-bg-surface/60 px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Nuestro Equipo"
            title="Personas"
            highlight="detrás del código"
          />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                custom={i}
                viewport={{ once: true }}
                className="rounded-2xl border border-border-main bg-bg-surface p-6 text-center transition-all duration-300 hover:border-border-hover"
              >
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-main to-accent-mauve text-2xl font-black text-white">
                  {member.initials}
                </div>
                <h3 className="mb-1 font-bold text-text-main">{member.name}</h3>
                <p className="text-xs text-text-muted">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Preguntas Frecuentes"
            title="¿Tienes"
            highlight="dudas?"
          />
          <div className="space-y-3">
            {faqItems.map((faq) => (
              <FaqItem
                key={faq.id}
                faq={faq}
                index={faq.id}
                isOpen={openFaq === faq.id}
                onToggle={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA FINAL ═══════════ */}
      <section className="relative overflow-hidden px-4 py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-rose/20 to-transparent"
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2.5rem] border border-border-hover bg-gradient-to-br from-accent-rose/30 via-bg-surface to-accent-cream/40 p-12 md:p-16"
          >
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-[2px] w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-main to-transparent"
            />
            <div className="mb-6 inline-flex rounded-2xl bg-brand-main/10 p-4">
              <FaRocket className="h-8 w-8 text-brand-main" aria-hidden="true" />
            </div>
            <h2 className="mb-4 text-3xl font-black tracking-tighter text-text-main md:text-5xl">
              ¿Listo para <span className="text-brand-main">despegar</span>?
            </h2>
            <p className="mx-auto mb-10 max-w-xl leading-relaxed text-text-muted">
              Agenda una llamada de 30 minutos sin compromiso. Analizamos tu
              proyecto y te decimos exactamente cómo podemos ayudarte.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-brand-main px-10 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-[0_10px_30px_-12px_rgba(123,45,62,0.5)] transition-all hover:-translate-y-1 hover:bg-brand-hover hover:shadow-[0_20px_40px_-12px_rgba(155,68,88,0.55)] active:scale-95"
              >
                Agendar Llamada
                <FaArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                to="/how-working"
                className="inline-flex items-center justify-center rounded-xl border border-border-main bg-bg-surface px-10 py-4 text-sm font-bold uppercase tracking-wider text-text-main transition-all hover:border-border-hover hover:bg-bg-elevated"
              >
                Ver cómo trabajamos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════ SCROLL TO TOP ═══════════ */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            aria-label="Volver arriba"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-main text-white shadow-[0_10px_30px_-12px_rgba(123,45,62,0.6)] transition-colors hover:bg-brand-hover active:scale-95"
          >
            <FaArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;