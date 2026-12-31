import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCheckCircle,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaPaperPlane,
  FaCode,
  FaServer,
  FaNetworkWired,
  FaClock,
} from "react-icons/fa";
import { IoSendSharp } from "react-icons/io5";
import { useContact } from "../hooks/useContact";
import data from "../data/contact.json";

const Contact = () => {
  const location = useLocation();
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
      }, 5000);
      return () => clearTimeout(timer);
    } else {
      setShowModal(false);
    }
  }, [isSuccess, resetStatus]);

  const handleCloseModal = () => {
    setShowModal(false);
    resetStatus();
  };

  const infoCards = [
    {
      icon: <FaEnvelope />,
      val: contact.email,
      label: "Email",
      href: `mailto:${contact.email}`,
      hint: "Response in < 24h",
    },
    {
      icon: <FaPhoneAlt />,
      val: contact.phone.display,
      label: "Phone / WhatsApp",
      href: `tel:${contact.phone.link}`,
      hint: "Mon–Fri · 9:00–18:00",
    },
    {
      icon: <FaMapMarkerAlt />,
      val: brand.location.city,
      label: "Location",
      href: "#",
      hint: contact.locationNote,
    },
  ];

  const capabilities = [
    { icon: FaCode, label: "Software & SaaS" },
    { icon: FaServer, label: "Infrastructure & DevOps" },
    { icon: FaNetworkWired, label: "Networks & Hardware" },
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.search]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg-base px-4 pt-20 lg:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#F0E4E1_1px,transparent_1px),linear-gradient(to_bottom,#F0E4E1_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_55%,transparent_100%)]"
      />
      <div className="pointer-events-none absolute -left-4 top-0 h-72 w-72 rounded-full bg-accent-rose/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-4 bottom-0 h-96 w-96 rounded-full bg-accent-mauve/25 blur-[120px]" />

      <div className="relative z-10 w-full max-w-6xl antialiased">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-main/80">
              Ready to work?
            </h2>
            <h1 className="text-5xl font-black leading-none tracking-tighter text-text-main md:text-7xl">
              Let's build{" "}
              <span className="bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve bg-clip-text text-transparent">
                together.
              </span>
            </h1>
          </div>

          <p className="max-w-[280px] text-sm font-medium leading-relaxed text-text-muted md:text-right">
            Software, infrastructure, domains and networks for projects that
            need real problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-12">
            {infoCards.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="group relative overflow-hidden rounded-2xl border border-border-main bg-bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-main/40 hover:bg-bg-elevated hover:shadow-[0_20px_40px_-25px_rgba(123,45,62,0.3)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-main/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative flex items-center gap-4">
                  <div className="rounded-xl bg-brand-main/10 p-3 text-brand-main transition-all group-hover:scale-110 group-hover:bg-brand-main group-hover:text-white">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-text-subtle">
                      {item.label}
                    </p>
                    <p className="truncate text-sm font-bold text-text-main transition-colors group-hover:text-brand-main">
                      {item.val}
                    </p>
                    <p className="mt-1 text-[10px] text-text-muted">
                      {item.hint}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-border-main bg-bg-surface p-6 transition-all duration-500 md:p-8 lg:col-span-8">
            <div className="mb-6 border-b border-border-main pb-4">
              <h3 className="text-lg font-bold text-text-main">
                Send me a message
              </h3>
              <p className="mt-1 text-sm text-text-muted">
                Tell me about your idea, domain, infrastructure or problem to
                solve.
              </p>
            </div>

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
                    className="w-full rounded-xl border border-border-main bg-bg-elevated px-4 py-3 text-sm text-text-main transition-all placeholder:text-text-subtle focus:border-brand-main/50 focus:outline-none focus:ring-2 focus:ring-brand-main/10"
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
                    className="w-full rounded-xl border border-border-main bg-bg-elevated px-4 py-3 text-sm text-text-main transition-all placeholder:text-text-subtle focus:border-brand-main/50 focus:outline-none focus:ring-2 focus:ring-brand-main/10"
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
                  rows="5"
                  required
                  className="w-full resize-none rounded-xl border border-border-main bg-bg-elevated px-4 py-3 text-sm text-text-main transition-all placeholder:text-text-subtle focus:border-brand-main/50 focus:outline-none focus:ring-2 focus:ring-brand-main/10"
                  placeholder="Describe your project, domain, infrastructure or problem to solve..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className={`group flex w-full items-center justify-center gap-3 rounded-xl py-4 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                  isSuccess
                    ? "bg-brand-success text-white"
                    : "bg-brand-main text-white shadow-[0_10px_30px_-12px_rgba(123,45,62,0.5)] hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_20px_40px_-12px_rgba(155,68,88,0.55)] active:scale-95 disabled:opacity-70"
                }`}
              >
                {isLoading ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    <span>Sending message...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <FaCheckCircle size={16} className="animate-bounce" /> Sent
                    Successfully
                  </>
                ) : (
                  <>
                    <IoSendSharp
                      size={14}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />{" "}
                    Send Message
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

          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="flex flex-col items-center justify-center rounded-3xl border border-border-main bg-bg-surface p-6 text-center transition-all hover:border-brand-main/30">
              <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-text-subtle">
                Connect
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  {
                    icon: <FaGithub />,
                    link: socials.github,
                    color: "hover:bg-text-main hover:text-white",
                  },
                  {
                    icon: <FaLinkedin />,
                    link: socials.linkedin,
                    color: "hover:bg-brand-main hover:text-white",
                  },
                  {
                    icon: <FaWhatsapp />,
                    link: socials.whatsapp,
                    color: "hover:bg-brand-success hover:text-white",
                  },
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
            <div className="rounded-3xl border border-border-main bg-bg-surface p-6">
              <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-text-subtle">
                <span className="h-1 w-1 rounded-full bg-brand-main" />
                What I can solve
              </p>
              <ul className="space-y-2.5">
                {capabilities.map((cap, i) => {
                  const Icon = cap.icon;
                  return (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-xs font-medium text-text-muted"
                    >
                      <span className="rounded-lg bg-brand-main/10 p-1.5 text-brand-main">
                        <Icon className="h-3 w-3" />
                      </span>
                      {cap.label}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="group relative overflow-hidden rounded-3xl border border-brand-main/20 bg-gradient-to-br from-brand-main/5 to-transparent p-6 text-center">
              <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent-rose/30 blur-2xl" />
              <div className="relative">
                <p className="mb-2 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-main transition-colors group-hover:text-brand-hover">
                  <FaClock className="h-3 w-3" /> Fast Response
                </p>
                <p className="text-[11px] font-medium leading-relaxed text-text-muted">
                  {contact.responseTime}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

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
              className="relative w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-border-main bg-bg-surface p-10 text-center shadow-[0_30px_80px_-30px_rgba(123,45,62,0.4)]"
            >
              <div className="absolute left-1/2 top-0 h-[1px] w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-main/50 to-transparent" />

              <div className="relative mb-4 flex h-40 w-full items-center justify-center">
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

              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-success/30 bg-brand-success/10">
                <FaCheckCircle className="h-5 w-5 text-brand-success" />
              </div>

              <h3 className="mb-2 text-2xl font-black tracking-tighter text-text-main">
                MESSAGE ON ITS WAY!
              </h3>
              <p className="text-xs font-bold uppercase tracking-widest text-text-muted">
                Thank you,{" "}
                <span className="text-brand-main">
                  {formData.name || "friend"}
                </span>
              </p>
              <p className="mt-4 text-sm italic leading-relaxed text-text-muted">
                "Your message has been sent successfully. <br /> We'll be in
                touch soon."
              </p>

              <button
                onClick={handleCloseModal}
                className="mt-6 w-full rounded-xl bg-bg-elevated px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-text-main transition-all hover:bg-brand-main hover:text-white"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
