import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, ArrowUpRight, ChevronRight } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'My Projects' },
  { path: '/about', label: 'About Me' },
  { path: '/howWorking', label: 'How I Work' },
  { path: '/library', label: 'My library' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      {/* Espaciador dinámico */}
      <div className={`transition-all duration-500 ${isScrolled ? 'h-16' : 'h-20'}`} />

      <header
        className={`
          fixed top-0 left-0 w-full z-[9999] transition-all duration-500 ease-out
          bg-brand-main border-b
          ${
            isScrolled
              ? 'h-16 border-white/15 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.45)]'
              : 'h-20 border-white/10'
          }
        `}
      >
        <div className="w-full h-full px-6 md:px-10 lg:px-12 flex items-center justify-between">
          {/* ZONA 1: Logo */}
          <Link to="/" className="relative group flex items-center gap-2.5 shrink-0">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 border border-white/15 group-hover:border-white/30 group-hover:bg-white/15 transition-all duration-300">
              <Code2 className="w-5 h-5 text-white relative z-10" />
              <div className="absolute inset-0 bg-accent-rose/20 blur-md rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="flex items-baseline tracking-wider">
              <span className="text-xl font-bold text-white">AVE</span>
              <span className="text-xl font-bold bg-gradient-to-r from-accent-rose to-white bg-clip-text text-transparent ml-0.5">
                XLY
              </span>
            </div>
          </Link>

          {/* ZONA 2: Desktop Navigation (Centrada) */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    relative px-4 lg:px-5 py-1.5 text-sm font-medium tracking-wide rounded-full transition-colors duration-300
                    ${isActive ? 'text-white' : 'text-white/65 hover:text-white'}
                  `}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/15 border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.08)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* ZONA 3: Acción derecha (CTA) + Botón móvil */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className={`
                hidden md:inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-medium
                transition-all duration-300 group
                ${
                  location.pathname === '/contact'
                    ? 'bg-white text-brand-main shadow-[0_0_25px_rgba(255,255,255,0.25)]'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-brand-main'
                }
              `}
            >
              <span>Contact</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-colors"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="w-5 h-5 text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="w-5 h-5 text-white/85" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="md:hidden w-full bg-brand-main border-b border-white/15 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]"
            >
              <div className="px-6 py-4 flex flex-col gap-1.5">
                {[...navLinks, { path: '/contact', label: 'Contact' }].map((link, i) => {
                  const isActive =
                    link.path === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(link.path);

                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        to={link.path}
                        className={`
                          flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200
                          ${
                            isActive
                              ? 'bg-white/15 text-white border border-white/20'
                              : 'text-white/70 hover:bg-white/10 hover:text-white'
                          }
                        `}
                      >
                        <span>{link.label}</span>
                        {isActive && <ChevronRight className="w-4 h-4 text-accent-rose" />}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;