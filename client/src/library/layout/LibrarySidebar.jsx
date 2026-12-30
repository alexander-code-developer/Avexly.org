import { NavLink } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import {
  LuLayoutDashboard, LuComponent, LuPalette, LuBox,
  LuType, LuMousePointer2, LuLayers, LuZap, LuMenu, LuX,
} from "react-icons/lu";
import { FaCode } from "react-icons/fa";

const LibrarySidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef(null);

  const sections = [
    {
      title: "Getting Started",
      items: [
        { name: 'Dashboard', path: '/library', icon: LuLayoutDashboard },
        { name: 'Design Tokens', path: '/library/tokens', icon: LuPalette },
      ],
    },
    {
      title: "Foundations",
      items: [
        { name: 'Typography', path: '/library/typography', icon: LuType },
        { name: 'Colors', path: '/library/colors', icon: LuBox },
      ],
    },
    {
      title: "Atomic Components",
      items: [
        { name: 'Buttons', path: '/library/buttons', icon: LuMousePointer2, status: 'New' },
        { name: 'Inputs', path: '/library/inputs', icon: FaCode },
        { name: 'Badges', path: '/library/badges', icon: LuZap },
      ],
    },
    {
      title: "Complex Structures",
      items: [
        { name: 'Cards', path: '/library/cards', icon: LuLayers },
        { name: 'Modals', path: '/library/modals', icon: LuComponent },
      ],
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && panelRef.current && !panelRef.current.contains(event.target)) {
        if (event.target.closest('.btn-toggle-library')) return;
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const NavContent = () => (
    <div className="flex h-full w-full flex-col overflow-hidden bg-brand-main text-white">

      <nav className="sidebar-scroll flex-1 overflow-y-auto px-4 pb-6 pt-28">
        {sections.map((section, idx) => (
          <div key={idx} className="mb-6">
            <h3 className="mb-4 ml-2 border-l border-white/30 px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
              {section.title}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => `
                    group relative flex items-center justify-between rounded-xl px-4 py-3 transition-all duration-300
                    ${isActive
                      ? 'border border-white/20 bg-white/15 text-white'
                      : 'border border-transparent text-white/60 hover:bg-white/10 hover:text-white'}
                  `}
                >
                  <div className="flex items-center gap-3 truncate">
                    <item.icon className="h-4 w-4 flex-none" />
                    <span className="truncate text-sm font-medium">{item.name}</span>
                  </div>
                  {item.status && (
                    <span className="flex-none rounded-full bg-accent-rose/30 px-2 py-0.5 text-[9px] font-bold uppercase text-white">
                      {item.status}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="flex-none border-t border-white/15 p-4">
        <div className="flex items-center gap-2 px-2">
          <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-rose" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/60">
            v2.0.4 - Stable
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* BOTÓN GATILLO (Móvil) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-toggle-library fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-brand-main text-white shadow-2xl transition-all active:scale-90 lg:hidden"
      >
        {isOpen ? <LuX size={26} /> : <LuMenu size={26} />}
      </button>

      {/* DRAWER MÓVIL */}
      <div className={`fixed inset-0 z-[90] transition-all duration-300 lg:hidden ${isOpen ? 'visible' : 'invisible'}`}>
        <div
          className={`absolute inset-0 bg-text-main/50 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsOpen(false)}
        />

        <div
          ref={panelRef}
          className={`absolute left-0 top-0 h-full w-[280px] transform bg-brand-main shadow-2xl transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <NavContent />
        </div>
      </div>

      {/* SIDEBAR (Desktop) */}
      <aside className="relative z-10 hidden h-full w-72 flex-none bg-brand-main lg:block">
        <NavContent />
      </aside>
    </>
  );
};

export default LibrarySidebar;