import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaEnvelope, FaMapMarkerAlt, FaPhoneAlt,
  FaCheckCircle, FaGithub, FaLinkedin, FaWhatsapp, FaPaperPlane,
} from "react-icons/fa";
import { IoSendSharp } from "react-icons/io5";
import { useContact } from "../hooks/useContact";
import data from "../data/avexly.json";

const Contact = () => {
  const { contact, socials, brand } = data;
  const API_URL = import.meta.env.VITE_API_URL;
  console.log("API URL PRODUCCIÓN:", API_URL);

  const {
    formData,
    handleChange,
    sendEmail,
    isLoading,
    isSuccess,
    isError,
    resetStatus,
  } = useContact(API_URL);

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (isSuccess) {
      setShowModal(true);
      const timer = setTimeout(() => {
        setShowModal(false);
        resetStatus();
      }, 4000);
      return () => clearTimeout(timer);
    } else {
      setShowModal(false);
    }
  }, [isSuccess, resetStatus]);

  const handleCloseModal = () => {
    setShowModal(false);
    resetStatus();
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg-base px-4 pt-20 lg:pt-12">
      {/* Glows pastel */}
      <div className="pointer-events-none absolute -left-4 top-0 h-72 w-72 rounded-full bg-accent-rose/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-4 bottom-0 h-96 w-96 rounded-full bg-accent-mauve/25 blur-[120px]" />

      <div className="relative z-10 w-full max-w-5xl antialiased">

        {/* ─── HEADER ─── */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-main/80">
              Ready to work?
            </h2>
            <h1 className="text-5xl font-black leading-none tracking-tighter text-text-main md:text-7xl">
              Let's build{' '}
              <span className="bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve bg-clip-text text-transparent">
                together.
              </span>
            </h1>
          </div>
          <p className="max-w-[260px] text-sm font-medium leading-relaxed text-text-muted md:text-right">
            Available for freelance projects and high-impact digital collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">

          {/* ─── INFO CARDS ─── */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-12">
            {[
              { icon: <FaEnvelope />, val: contact.email, label: 'Email', href: `mailto:${contact.email}` },
              { icon: <FaPhoneAlt />, val: contact.phone.display, label: 'Phone', href: `tel:${contact.phone.link}` },
              { icon: <FaMapMarkerAlt />, val: brand.location.city, label: 'Location', href: '#' },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="group rounded-2xl border border-border-main bg-bg-surface p-5 transition-all duration-300 hover:border-brand-main/40 hover:bg-bg-elevated"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-brand-main/10 p-3 text-brand-main transition-colors group-hover:bg-brand-main/15">
                    {item.icon}
                  </div>
                  <div>
                    <p className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-text-subtle">
                      {item.label}
                    </p>
                    <p className="text-sm font-bold text-text-main transition-colors group-hover:text-brand-main">
                      {item.val}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* ─── FORMULARIO ─── */}
          <div className="rounded-3xl border border-border-main bg-bg-surface p-8 transition-all duration-500 lg:col-span-8">
            <form onSubmit={sendEmail} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="ml-1 text-[10px] font-bold uppercase tracking-widest text-text-subtle">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full rounded-xl border border-border-main bg-bg-elevated px-4 py-3 text-sm text-text-main transition-all placeholder:text-text-subtle focus:border-brand-main/50 focus:outline-none"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="ml-1 text-[10px] font-bold uppercase tracking-widest text-text-subtle">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full rounded-xl border border-border-main bg-bg-elevated px-4 py-3 text-sm text-text-main transition-all placeholder:text-text-subtle focus:border-brand-main/50 focus:outline-none"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="ml-1 text-[10px] font-bold uppercase tracking-widest text-text-subtle">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  className="w-full resize-none rounded-xl border border-border-main bg-bg-elevated px-4 py-3 text-sm text-text-main transition-all placeholder:text-text-subtle focus:border-brand-main/50 focus:outline-none"
                  placeholder="How can I help you?"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className={`group flex w-full items-center justify-center gap-3 rounded-xl py-4 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                  isSuccess
                    ? 'bg-brand-success text-white'
                    : 'bg-brand-main text-white shadow-[0_10px_30px_-12px_rgba(123,45,62,0.5)] hover:bg-brand-hover active:scale-95 disabled:opacity-70'
                }`}
              >
                {isLoading ? (
                  <span className="animate-pulse">Sending message...</span>
                ) : isSuccess ? (
                  <>
                    <FaCheckCircle size={16} className="animate-bounce" /> Sent Successfully
                  </>
                ) : (
                  <>
                    <IoSendSharp size={14} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /> Send Message
                  </>
                )}
              </button>

              {isError && (
                <p className="animate-pulse text-center text-[10px] font-bold uppercase tracking-widest text-brand-error">
                  ✕ Error sending message. Please try again.
                </p>
              )}
            </form>
          </div>

          {/* ─── SOCIAL CONNECT ─── */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="flex flex-1 flex-col items-center justify-center rounded-3xl border border-border-main bg-bg-surface p-6 text-center transition-all hover:border-brand-main/30">
              <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-text-subtle">
                Connect
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { icon: <FaGithub />, link: socials.github, color: 'hover:bg-text-main hover:text-white' },
                  { icon: <FaLinkedin />, link: socials.linkedin, color: 'hover:bg-brand-main hover:text-white' },
                  { icon: <FaWhatsapp />, link: socials.whatsapp, color: 'hover:bg-brand-success hover:text-white' },
                ].map((soc, i) => (
                  <a
                    key={i}
                    href={soc.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-2xl border border-border-main bg-bg-elevated p-4 text-text-muted transition-all hover:-translate-y-1 ${soc.color}`}
                  >
                    {soc.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="group flex flex-col items-center justify-center rounded-3xl border border-brand-main/20 bg-gradient-to-br from-brand-main/5 to-transparent p-6 text-center">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-brand-main transition-colors group-hover:text-brand-hover">
                Fast Response
              </p>
              <p className="text-[11px] font-medium leading-relaxed text-text-muted">
                Guaranteed response in less than{' '}
                <span className="font-bold text-text-main">24 hours</span>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── MODAL ─── */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 cursor-pointer bg-text-main/60 backdrop-blur-2xl"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="pointer-events-none relative w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-border-main bg-bg-surface p-12 text-center shadow-[0_30px_80px_-30px_rgba(123,45,62,0.4)]"
            >
              <div className="absolute left-1/2 top-0 h-[1px] w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-main/50 to-transparent" />

              <div className="relative mb-4 flex h-44 w-full items-center justify-center">
                <motion.div
                  initial={{ x: -180, y: 100, opacity: 0, rotate: 20 }}
                  animate={{
                    x: [-180, 0, 280],
                    y: [100, 0, -180],
                    opacity: [0, 1, 0],
                    rotate: [20, 0, -20],
                  }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                  className="text-6xl text-brand-main"
                >
                  <FaPaperPlane className="drop-shadow-[0_0_20px_rgba(123,45,62,0.4)]" />
                </motion.div>

                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: [0, 0.3, 0] }}
                  transition={{ duration: 2, delay: 0.2 }}
                  className="absolute h-[1px] w-full origin-left rotate-[-35deg] bg-gradient-to-r from-transparent via-border-hover to-transparent"
                />
              </div>

              <h3 className="mb-2 text-2xl font-black tracking-tighter text-text-main">
                ¡MENSAJE EN CAMINO!
              </h3>
              <p className="text-xs font-bold uppercase tracking-widest text-text-muted">
                Gracias, <span className="text-brand-main">{formData.name}</span>
              </p>
              <p className="mt-4 text-sm italic leading-relaxed text-text-muted">
                "Tu mensaje ha sido enviado con éxito. <br /> Estaremos en contacto pronto."
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;