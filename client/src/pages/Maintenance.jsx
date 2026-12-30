import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaWrench, FaArrowRight, FaRotateRight,
  FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope,
  FaCircleCheck, FaClock,
} from 'react-icons/fa6';
import data from '../data/avexly.json';

/* ────────────────────────────────────────────────────────────
   CONFIG — Edita aquí los tiempos y textos
   ──────────────────────────────────────────────────────────── */
const MAINTENANCE_CONFIG = {
  estimatedHours: 2,          // Horas estimadas de mantenimiento
  progressStart: 35,          // % inicial de la barra
  progressEnd: 85,            // % máximo que alcanza mientras esperas
  progressDuration: 60000,    // ms que tarda en subir del start al end
  showCountdown: true,        // Mostrar contador regresivo
};

const Maintenance = () => {
  const { socials, brand, contact } = data;

  const [progress, setProgress] = useState(MAINTENANCE_CONFIG.progressStart);
  const [timeLeft, setTimeLeft] = useState(MAINTENANCE_CONFIG.estimatedHours * 3600);

  /* ─── Barra de progreso animada ─── */
  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const ratio = Math.min(elapsed / MAINTENANCE_CONFIG.progressDuration, 1);
      const next =
        MAINTENANCE_CONFIG.progressStart +
        (MAINTENANCE_CONFIG.progressEnd - MAINTENANCE_CONFIG.progressStart) * ratio;
      setProgress(next);
      if (ratio >= 1) clearInterval(interval);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  /* ─── Contador regresivo ─── */
  useEffect(() => {
    if (!MAINTENANCE_CONFIG.showCountdown) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleReload = () => window.location.reload();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg-base px-4 py-20">

      {/* Grid decorativa pastel */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#F0E4E1_1px,transparent_1px),linear-gradient(to_bottom,#F0E4E1_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      {/* Glows pastel */}
      <div className="pointer-events-none absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-accent-rose/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-accent-mauve/25 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">

        {/* ─── Eyebrow con líneas (mismo formato que PORTFOLIO) ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-brand-main/80 md:text-[11px]"
        >
          <span className="h-[1px] w-8 bg-brand-main/30" aria-hidden="true" />
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-error" aria-hidden="true" />
            Mantenimiento en curso
          </span>
          <span className="h-[1px] w-8 bg-brand-main/30" aria-hidden="true" />
        </motion.div>

        {/* ─── Icono central ─── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mb-8 inline-flex"
        >
          <div className="relative flex h-24 w-24 items-center justify-center rounded-[2rem] border border-border-main bg-bg-surface shadow-[0_20px_50px_-20px_rgba(123,45,62,0.3)]">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <FaWrench className="h-10 w-10 text-brand-main" />
            </motion.div>
            {/* Anillo pulsante */}
            <motion.div
              animate={{ scale: [1, 1.4], opacity: [0.4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
              className="absolute inset-0 rounded-[2rem] border-2 border-brand-main/30"
            />
          </div>
        </motion.div>

        {/* ─── Título principal con gradiente ─── */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-6 text-4xl font-black leading-[0.95] tracking-tighter text-text-main sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Estamos afinando
          <br />
          <span className="bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve bg-clip-text text-transparent">
            los últimos detalles.
          </span>
        </motion.h1>

        {/* ─── Descripción ─── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-text-muted md:text-lg"
        >
          Estamos realizando mejoras programadas para brindarte una experiencia
          más rápida y estable. Volvemos en muy poco tiempo.
        </motion.p>

        {/* ─── Barra de progreso ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mb-8 max-w-md rounded-2xl border border-border-main bg-bg-surface p-6 shadow-[0_20px_50px_-25px_rgba(123,45,62,0.25)]"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">
              Progreso del despliegue
            </span>
            <span className="font-mono text-xs font-bold text-brand-main">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-bg-elevated">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>

          {MAINTENANCE_CONFIG.showCountdown && (
            <div className="mt-4 flex items-center justify-center gap-2 text-text-muted">
              <FaClock className="h-3.5 w-3.5 text-brand-main" />
              <span className="text-xs font-medium">
                Tiempo estimado: <span className="font-mono font-bold text-text-main">{formatTime(timeLeft)}</span>
              </span>
            </div>
          )}
        </motion.div>

        {/* ─── Botones ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={handleReload}
            className="group inline-flex items-center gap-3 rounded-xl bg-brand-main px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-[0_10px_30px_-12px_rgba(123,45,62,0.5)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand-hover hover:shadow-[0_20px_40px_-12px_rgba(155,68,88,0.55)] active:scale-95"
          >
            <FaRotateRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
            Reintentar ahora
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-border-main bg-bg-surface px-8 py-4 text-sm font-bold uppercase tracking-wider text-text-main transition-all duration-300 hover:border-border-hover hover:bg-bg-elevated"
          >
            Volver al inicio
            <FaArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* ─── Contacto rápido ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 border-t border-border-main pt-8"
        >
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-text-subtle">
            ¿Necesitas algo urgente?
          </p>
          <div className="flex items-center justify-center gap-3">
            {[
              { icon: FaEnvelope, href: `mailto:${contact.email}`, label: 'Email' },
              { icon: FaGithub, href: socials.github, label: 'GitHub' },
              { icon: FaLinkedin, href: socials.linkedin, label: 'LinkedIn' },
              { icon: FaWhatsapp, href: socials.whatsapp, label: 'WhatsApp' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group flex h-11 w-11 items-center justify-center rounded-xl border border-border-main bg-bg-elevated text-text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-main/40 hover:bg-bg-surface hover:text-brand-main"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* ─── Footer minimal ─── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10 font-mono text-[10px] uppercase tracking-[0.3em] text-text-subtle"
        >
          {brand?.name || 'Avexly'} — Maintenance mode
        </motion.p>
      </div>
    </section>
  );
};

export default Maintenance;