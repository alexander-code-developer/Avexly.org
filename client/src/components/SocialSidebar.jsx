import { useState } from 'react';
import { SiGmail } from 'react-icons/si';
import { FaGithub, FaLinkedin, FaWhatsapp, FaShareAlt, FaYoutube } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';
import avexly from '../data/avexly.json';
import { useModal } from '../context/ModalContext';

const socialLinks = [
  { href: avexly.socials.github, icon: FaGithub, color: 'text-text-main', glow: 'shadow-[0_0_20px_rgba(0,0,0,0.08)]', label: 'GitHub' },
  { href: avexly.socials.linkedin, icon: FaLinkedin, color: 'text-[#5A7DB8]', glow: 'shadow-[0_0_20px_rgba(90,125,184,0.2)]', label: 'LinkedIn' },
  { href: `mailto:${avexly.contact.email}`, icon: SiGmail, color: 'text-[#C77B6B]', glow: 'shadow-[0_0_20px_rgba(199,123,107,0.2)]', label: 'Email' },
  { href: avexly.socials.whatsapp, icon: FaWhatsapp, color: 'text-[#6FA38A]', glow: 'shadow-[0_0_20px_rgba(111,163,138,0.2)]', label: 'WhatsApp' },
  { href: avexly.socials.youtube, icon: FaYoutube, color: 'text-[#C77B6B]', glow: 'shadow-[0_0_20px_rgba(199,123,107,0.2)]', label: 'Youtube' },
];

const SocialSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAnyModalOpen } = useModal();
  if (isAnyModalOpen) return null;

  return (
    <div className="fixed top-12 left-6 z-[20] flex flex-col items-center gap-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          relative z-20 p-3 rounded-2xl border transition-all duration-500 mt-16
          ${isOpen
            ? 'bg-brand-main border-brand-hover rotate-180 shadow-[0_0_20px_rgba(123,45,62,0.35)]'
            : 'bg-bg-surface/85 border-border-main backdrop-blur-xl hover:border-brand-main/40'}
        `}
      >
        {isOpen ? (
          <IoClose className="text-2xl text-white" />
        ) : (
          <FaShareAlt className="text-2xl text-brand-main" />
        )}

        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-main/60 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-main" />
          </span>
        )}
      </button>

      <div
        className={`
          flex flex-col gap-3 transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]
          ${isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-10 scale-50 pointer-events-none'}
        `}
      >
        {socialLinks.map((social, idx) => (
          <a
            key={idx}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="group relative flex items-center"
            style={{ transitionDelay: `${idx * 50}ms` }}
          >
            <div
              className={`
                p-3 rounded-xl bg-bg-surface/90 border border-border-main backdrop-blur-xl
                transition-all duration-300 hover:-translate-y-1 hover:border-brand-main/40
                shadow-xl ${social.glow} hover:shadow-2xl
              `}
            >
              <social.icon className={`text-xl transition-colors ${social.color}`} />
            </div>

            <span
              className="
                absolute left-16 opacity-0 -translate-x-4 pointer-events-none
                group-hover:opacity-100 group-hover:translate-x-0
                transition-all duration-300 px-3 py-1 rounded-md
                bg-bg-surface border border-border-main text-[10px]
                font-mono text-brand-main uppercase tracking-[0.2em] whitespace-nowrap
                shadow-md
              "
            >
              {social.label}
            </span>
          </a>
        ))}
      </div>

      <div
        className={`
          w-px bg-gradient-to-b from-brand-main to-transparent transition-all duration-700
          ${isOpen ? 'h-20 opacity-30' : 'h-0 opacity-0'}
        `}
      />
    </div>
  );
};

export default SocialSidebar;