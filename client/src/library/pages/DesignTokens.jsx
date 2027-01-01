import { motion } from 'framer-motion';
import { LuPalette, LuSun, LuBox, LuCopy, LuCheck, LuFingerprint, LuInfo } from "react-icons/lu";
import { useEffect, useState } from 'react';
import tokenData from '../theme/DesignTokensData.json';
import { useLocation } from 'react-router-dom';

const DesignTokens = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({top:0, behavior:"smooth"});
  },[location.pathname, location.search]);
  const [copied, setCopied] = useState("");

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(""), 2000);
  };

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
  };

  return (
    <div className="animate-in space-y-32 py-10 duration-1000 fade-in">

      {/* ─── HEADER ─── */}
      <header className="relative space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-16 bg-brand-main" />
          <span className="text-[11px] font-black uppercase tracking-[0.6em] text-brand-main">
            Architecture
          </span>
        </div>
        <h1 className="text-7xl font-black uppercase leading-none tracking-tighter text-text-main lg:text-8xl">
          Design <br />
          <span className="bg-gradient-to-r from-brand-main to-accent-mauve bg-clip-text text-transparent">
            Tokens
          </span>
        </h1>
        <p className="max-w-2xl text-lg font-light text-text-muted">
          Centralized visual variables that power the Avexly ecosystem.
          Engineered for consistency and rapid deployment.
        </p>
      </header>

      {/* ─── PALETTE GRID ─── */}
      <section className="space-y-12">
        <div className="flex items-end justify-between border-b border-border-main pb-8">
          <div className="space-y-2">
            <h2 className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.4em] text-text-main">
              <LuPalette className="text-brand-main" size={20} /> 01 / Color Palette
            </h2>
            <p className="px-8 font-mono text-[10px] uppercase tracking-widest text-text-subtle">
              Semantic color mapping
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tokenData.colors.map((color, index) => (
            <motion.div
              key={color.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group rounded-[2.5rem] border border-border-main bg-bg-surface/60 p-6 backdrop-blur-xl transition-all duration-500 hover:border-brand-main/40"
            >
              <div
                className="relative mb-8 h-40 w-full overflow-hidden rounded-2xl shadow-2xl transition-transform duration-700 group-hover:rotate-1"
                style={{ backgroundColor: color.hex }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                <LuFingerprint
                  className="absolute -bottom-2 -right-2 text-black/10 transition-all duration-700 group-hover:scale-150"
                  size={80}
                />
              </div>

              <div className="space-y-6 px-2">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold tracking-tight text-text-main">{color.name}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-brand-main">
                      {color.use}
                    </p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(color.hex)}
                    className="rounded-xl border border-border-main bg-bg-elevated p-3 text-text-muted shadow-xl transition-all hover:bg-brand-main hover:text-white"
                  >
                    {copied === color.hex ? <LuCheck size={16} /> : <LuCopy size={16} />}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-border-main pt-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold uppercase tracking-tighter text-text-subtle">
                      Hex Code
                    </span>
                    <p className="font-mono text-xs tracking-tighter text-text-main">{color.hex}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold uppercase tracking-tighter text-text-subtle">
                      RGB Values
                    </span>
                    <p className="font-mono text-xs tracking-tighter text-text-main">{hexToRgb(color.hex)}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── GLOW EFFECTS ─── */}
      <section className="space-y-12 pb-20">
        <h2 className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.4em] text-text-main">
          <LuSun className="text-brand-main" size={20} /> 02 / Elevation Matrix
        </h2>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {tokenData.glows.map((glow) => (
            <div key={glow.id} className="group space-y-8">
              <div
                className={`flex aspect-square flex-col items-center justify-center rounded-[3rem] border border-border-main bg-bg-elevated transition-all duration-1000 group-hover:border-brand-main/50 ${glow.twClass}`}
              >
                <LuBox
                  className="text-brand-main transition-transform duration-700 group-hover:scale-125"
                  size={48}
                />
                <span className="mt-4 font-mono text-[10px] text-text-subtle opacity-0 transition-opacity group-hover:opacity-100">
                  Active_Glow
                </span>
              </div>
              <div className="px-4 text-center sm:text-left">
                <p className="mb-2 text-sm font-black uppercase tracking-widest text-text-main">
                  {glow.id}
                </p>
                <code className="block break-words font-mono text-[9px] text-text-subtle">
                  {glow.value}
                </code>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FOOTER BANNER ─── */}
      <div className="relative rounded-[3rem] bg-gradient-to-r from-brand-main/40 via-transparent to-brand-main/40 p-1">
        <div className="flex flex-col items-center justify-between gap-10 rounded-[2.9rem] bg-bg-surface p-12 md:flex-row">
          <div className="flex items-center gap-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-main/10 text-brand-main">
              <LuInfo size={30} />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-bold tracking-tight text-text-main">
                Need specific values?
              </h4>
              <p className="text-sm font-light text-text-muted">
                Custom tokens can be defined in the system core configuration.
              </p>
            </div>
          </div>
          <button className="whitespace-nowrap rounded-2xl bg-brand-main px-10 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-brand-hover">
            Documentation
          </button>
        </div>
      </div>

    </div>
  );
};

export default DesignTokens;