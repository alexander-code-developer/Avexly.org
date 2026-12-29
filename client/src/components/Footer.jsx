import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaYoutube,
  FaFileContract,
  FaEnvelope,
  FaLocationDot,
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';
import avexly from '../data/avexly.json';

const legalLinks = [
  { label: 'Aviso Legal', to: '/legal/aviso-legal' },
  { label: 'Privacidad', to: '/legal/privacidad' },
  { label: 'Términos y Condiciones', to: '/legal/terminos' },
  { label: 'Cookies', to: '/legal/cookies' },
];

const legalDocs = [
  { label: 'NDA / Confidencialidad', to: '/legal/nda' },
  { label: 'Contrato de Servicios', to: '/legal/contrato-servicios' },
];

const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Proyectos', to: '/projects' },
  { label: 'Sobre mí', to: '/about' },
  { label: 'Cómo trabajo', to: '/howWorking' },
  { label: 'Contacto', to: '/contact' },
  { label: 'Library', to: '/library' },
];

const socials = [
  { icon: FaGithub, href: avexly.socials.github, label: 'GitHub' },
  { icon: FaLinkedin, href: avexly.socials.linkedin, label: 'LinkedIn' },
  { icon: SiGmail, href: `mailto:${avexly.contact.email}`, label: 'Email' },
  { icon: FaYoutube, href: avexly.socials.youtube, label: 'YouTube' },
  { icon: FaWhatsapp, href: avexly.socials.whatsapp, label: 'WhatsApp' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 w-full bg-brand-main text-white border-t border-white/15">
      <div className="w-full px-6 md:px-10 lg:px-14">

        {/* ─── BLOQUE SUPERIOR: CTA COMPACTO ─── */}
        <div className="flex flex-col gap-5 border-b border-white/15 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.28em] text-accent-rose">
              Engineering the next era
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl lg:text-4xl">
              ¿Listo para construir algo que escale?
            </h2>
          </div>

          <Link
            to="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-main transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span>Iniciar un proyecto</span>
            <FaArrowUpRightFromSquare className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* ─── CONTENIDO PRINCIPAL: 5 COLUMNAS EQUILIBRADAS ─── */}
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">

          {/* COLUMNA 1: Marca + Descripción + Redes (4/12) */}
          <div className="sm:col-span-2 lg:col-span-4 lg:pr-6">
            <Link to="/" className="mb-3 inline-flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-accent-rose" />
              <span className="text-2xl font-black uppercase italic tracking-tighter text-white">
                {avexly.brand.name}
                <span className="text-accent-rose">.org</span>
              </span>
            </Link>

            <p className="mb-5 max-w-sm text-sm leading-relaxed text-white/80">
              Estudiamos, diseñamos y construimos productos digitales que escalan.
              Software a medida, SaaS, NFC y experiencias web de alto rendimiento.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white"
                  >
                    <Icon className="h-4 w-4 text-white transition-colors duration-300 group-hover:text-brand-main" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* COLUMNA 2: Navegación (2/12) */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-rose">
              Navegación
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block text-sm font-medium text-white/80 transition-all duration-200 hover:translate-x-1 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMNA 3: Legal (2/12) */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-rose">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block text-sm font-medium text-white/80 transition-all duration-200 hover:translate-x-1 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMNA 4: Documentos (2/12) */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-rose">
              Documentos
            </h3>
            <ul className="space-y-2.5">
              {legalDocs.map((doc) => (
                <li key={doc.to}>
                  <Link
                    to={doc.to}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
                  >
                    <FaFileContract className="h-3.5 w-3.5 shrink-0 text-accent-rose" />
                    <span>{doc.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMNA 5: Contacto (2/12) */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-rose">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${avexly.contact.email}`}
                  className="inline-flex items-start gap-2.5 text-sm font-medium text-white/85 transition-colors hover:text-white"
                >
                  <FaEnvelope className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-rose" />
                  <span className="break-all">{avexly.contact.email}</span>
                </a>
              </li>
              {avexly.contact.location && (
                <li className="inline-flex items-start gap-2.5 text-sm font-medium text-white/80">
                  <FaLocationDot className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-rose" />
                  <span>{avexly.contact.location}</span>
                </li>
              )}
            </ul>
          </div>

        </div>

        {/* ─── BARRA INFERIOR ─── */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/15 py-5 sm:flex-row">
          <p className="font-mono text-xs text-white/75">
            © {currentYear}{' '}
            <span className="font-bold text-white">{avexly.brand.legalName}</span>.
            Todos los derechos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;