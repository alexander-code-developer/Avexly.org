import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaYoutube,
  FaFileContract,
  FaEnvelope,
  FaLocationDot,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import avexly from "../data/avexly.json";
import { Modal } from "../library/components/overlays";
import LegalNoticeContent from "../legal/LegalNoticeContent";
import PrivacyContent from "../legal/PrivacyContent";
import CookiesContent from "../legal/CookiesContent";
import TermsContent from "../legal/TermsContent";
import NdaContent from "../legal/NdaContent";
import ServiceAgreementContent from "../legal/ServiceAgreementContent";

const legalLinks = [
  { key: "legal", label: "Legal Notice", to: "/legal/aviso-legal" },
  { key: "privacy", label: "Privacy", to: "/legal/privacidad" },
  { key: "terms", label: "Terms and Conditions", to: "/legal/terminos" },
  { key: "cookies", label: "Cookies", to: "/legal/cookies" },
];

const legalDocs = [
  { key: "nda", label: "NDA / Confidentiality" },
  { key: "service", label: "Service Agreement" },
];

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "About me", to: "/about" },
  { label: "How I work", to: "/howWorking" },
  { label: "Contact", to: "/contact" },
  { label: "Library", to: "/library" },
];

const socials = [
  { icon: FaGithub, href: avexly.socials.github, label: "GitHub" },
  { icon: FaLinkedin, href: avexly.socials.linkedin, label: "LinkedIn" },
  { icon: SiGmail, href: `mailto:${avexly.contact.email}`, label: "Email" },
  { icon: FaYoutube, href: avexly.socials.youtube, label: "YouTube" },
  { icon: FaWhatsapp, href: avexly.socials.whatsapp, label: "WhatsApp" },
];

const Footer = () => {
  const [activeLegal, setActiveLegal] = useState(null);
  const currentYear = new Date().getFullYear();

  // Función para cerrar el modal
  const closeModal = () => setActiveLegal(null);

  // Función que devuelve el componente según el key, pasándole onClose
  const renderLegalContent = () => {
    switch (activeLegal) {
      case "legal":
        return <LegalNoticeContent />;
      case "privacy":
        return <PrivacyContent />;
      case "terms":
        return <TermsContent />;
      case "cookies":
        return <CookiesContent />;
      case "nda":
        return <NdaContent onClose={closeModal} />;
      case "service":
        return <ServiceAgreementContent onClose={closeModal} />;
      default:
        return null;
    }
  };

  const getTitle = () => {
    const titles = {
      legal: "Legal Notice",
      privacy: "Privacy Notice",
      terms: "Terms & Conditions",
      cookies: "Cookie Policy",
      nda: "NDA / Confidentiality",
      service: "Service Agreement",
    };
    return titles[activeLegal] || "Legal";
  };

  return (
    <>
      <footer className="relative mt-20 w-full bg-brand-main text-white border-t border-white/15">
        <div className="w-full px-6 md:px-10 lg:px-14">
          {/* ─── TOP BLOCK: COMPACT CTA ─── */}
          <div className="flex flex-col gap-5 border-b border-white/15 py-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.28em] text-accent-rose">
                Engineering the next era
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl lg:text-4xl">
                Ready to build something that scales?
              </h2>
            </div>

            <Link
              to="/contact"
              className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-main transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span>Start a project</span>
              <FaArrowUpRightFromSquare className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* ─── MAIN CONTENT: 5 BALANCED COLUMNS ─── */}
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
            {/* COLUMN 1: Brand + Description + Socials */}
            <div className="sm:col-span-2 lg:col-span-4 lg:pr-6">
              <Link to="/" className="mb-3 inline-flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-accent-rose" />
                <span className="text-2xl font-black uppercase italic tracking-tighter text-white">
                  {avexly.brand.name}
                </span>
              </Link>

              <p className="mb-5 max-w-sm text-sm leading-relaxed text-white/80">
                We study, design, and build digital products that scale. Custom
                software, SaaS, NFC, and high-performance web experiences.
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

            {/* COLUMN 2: Navigation */}
            <div className="lg:col-span-2">
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-rose">
                Navigation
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

            {/* COLUMN 3: Legal */}
            <div className="lg:col-span-2">
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-rose">
                Legal
              </h3>
              <ul className="space-y-2.5">
                {legalLinks.map((link) => (
                  <li key={link.key}>
                    <button
                      type="button"
                      onClick={() => setActiveLegal(link.key)}
                      className="inline-block text-left text-sm font-medium text-white/80 transition-all duration-200 hover:translate-x-1 hover:text-white"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 4: Documents */}
            <div className="lg:col-span-2">
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-rose">
                Documents
              </h3>
              <ul className="space-y-2.5">
                {legalDocs.map((doc) => (
                  <li key={doc.key}>
                    <button
                      type="button"
                      onClick={() => setActiveLegal(doc.key)}
                      className="group inline-flex items-center gap-2 text-left text-sm font-medium text-white/80 transition-colors hover:text-white"
                    >
                      <FaFileContract className="h-3.5 w-3.5 shrink-0 text-accent-rose" />
                      <span>{doc.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 5: Contact */}
            <div className="lg:col-span-2">
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-rose">
                Contact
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

          {/* ─── BOTTOM BAR ─── */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/15 py-5 sm:flex-row">
            <p className="font-mono text-xs text-white/75">
              © {currentYear}{" "}
              <span className="font-bold text-white">
                {avexly.brand.legalName}
              </span>
              . All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* ✅ Modal */}
      <Modal
        isOpen={!!activeLegal}
        onClose={closeModal}
        title={getTitle()}
        subtitle="Avexly · Legal"
        size="lg"
        footer={
          <button
            onClick={closeModal}
            className="rounded-xl bg-brand-main px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover"
          >
            Close
          </button>
        }
      >
        {renderLegalContent()}
      </Modal>
    </>
  );
};

export default Footer;