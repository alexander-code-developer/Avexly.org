import { useState } from 'react';
import {
  FaCopy,
  FaCheck,
  FaBolt,
  FaShieldAlt,
  FaMicrochip,
  FaBox,
  FaCode,
  FaLayerGroup,
  FaChartLine,
  FaGithub,
  FaArrowRight,
  FaDownload,
  FaArchive,
} from "react-icons/fa";
import { Link } from 'react-router-dom';

const LibraryHome = () => {
  const [activeTab, setActiveTab] = useState('npm');
  const [copiedText, setCopiedText] = useState("");

  const copy = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const getInstallCommand = () => {
    const commands = {
      npm: 'npm install @alexander_avexly/ui',
      yarn: 'yarn add @alexander_avexly/ui',
      pnpm: 'pnpm add @alexander_avexly/ui',
    };
    return commands[activeTab];
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-20 px-6 py-16 text-text-main">

      {/* ─── HEADER ─── */}
      <header className="space-y-6 text-center">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-main/20 bg-brand-main/10 shadow-[0_10px_30px_-15px_rgba(123,45,62,0.4)]">
          <FaBox className="text-brand-main" size={32} />
        </div>

        <div className="space-y-3">
          <h1 className="text-5xl font-black tracking-tighter text-text-main sm:text-6xl">
            Avexly
            <span className="bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve bg-clip-text text-transparent">
              .UI
            </span>
          </h1>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-text-muted">
            React components, fully typed and optimized for production.
          </p>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-main bg-bg-surface px-3 py-1 text-[11px] font-semibold text-text-muted">
            <FaMicrochip size={11} className="text-brand-main" /> React 18+
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-main bg-bg-surface px-3 py-1 text-[11px] font-semibold text-text-muted">
            <FaBolt size={11} className="text-brand-main" /> 80kB
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-main bg-bg-surface px-3 py-1 text-[11px] font-semibold text-text-muted">
            <FaBox size={11} className="text-brand-main" /> v1.1.1
          </span>
           <span className="inline-flex items-center gap-1.5 rounded-full border border-border-main bg-bg-surface px-3 py-1 text-[11px] font-semibold text-text-muted">
            <FaArchive size={11} className="text-brand-main" /> 4 archives
          </span>
        </div>
      </header>

      {/* ─── MAIN GRID ─── */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* Installation */}
        <div className="overflow-hidden rounded-2xl border border-border-main bg-bg-surface shadow-[0_20px_50px_-30px_rgba(123,45,62,0.25)]">
          <div className="flex border-b border-border-main">
            {['npm', 'yarn', 'pnpm'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-brand-main bg-brand-main/5 text-brand-main'
                    : 'text-text-subtle hover:text-text-muted'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-border-main bg-bg-elevated p-4">
              <code className="overflow-x-auto text-sm text-text-main">
                <span className="mr-1 font-bold text-brand-main">$</span>
                {getInstallCommand()}
              </code>
              <button
                onClick={() => copy(getInstallCommand())}
                className="shrink-0 rounded-lg p-2 text-text-muted transition-colors hover:bg-bg-surface hover:text-brand-main"
                aria-label="Copy install command"
              >
                {copiedText === getInstallCommand() ? (
                  <FaCheck size={16} className="text-brand-success" />
                ) : (
                  <FaCopy size={16} />
                )}
              </button>
            </div>

            <p className="mt-4 text-xs text-text-muted">
              Requires <span className="font-semibold text-text-main">framer-motion</span> ^12.0.0
            </p>
          </div>
        </div>

        {/* Metrics */}
        <div className="rounded-2xl border border-border-main bg-bg-surface p-6 shadow-[0_20px_50px_-30px_rgba(123,45,62,0.25)]">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-brand-main/10 p-2 text-brand-main">
              <FaChartLine size={16} />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-text-main">
              System Metrics
            </h3>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between rounded-lg px-2 py-2.5 transition-colors hover:bg-bg-elevated">
              <span className="text-sm text-text-muted">Components</span>
              <span className="text-sm font-black text-brand-main">24+</span>
            </div>
            <div className="flex items-center justify-between rounded-lg px-2 py-2.5 transition-colors hover:bg-bg-elevated">
              <span className="text-sm text-text-muted">Coverage</span>
              <span className="text-sm font-black text-brand-success">100%</span>
            </div>
            <div className="flex items-center justify-between rounded-lg px-2 py-2.5 transition-colors hover:bg-bg-elevated">
              <span className="text-sm text-text-muted">Bundle size</span>
              <span className="text-sm font-black text-accent-mauve">12.4kb</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── CONFIGURATION ─── */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-brand-main/10 p-2 text-brand-main">
            <FaCode size={14} />
          </div>
          <h3 className="text-lg font-bold text-text-main">Configuration</h3>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border-main bg-[#1A1012]">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-3">
            <span className="text-xs font-semibold text-accent-rose/80">src/main.jsx</span>
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent-rose/70" />
              <span className="h-2 w-2 rounded-full bg-accent-cream/70" />
              <span className="h-2 w-2 rounded-full bg-accent-sage/70" />
            </div>
          </div>
          <pre className="overflow-x-auto p-6 font-mono text-sm text-white/90">
            <span className="text-accent-mauve">import</span>{' '}
            <span className="text-accent-cream">'@alexander_avexly/ui/style.css'</span>
            <span className="text-accent-mauve">;</span>
            {'\n'}
            <span className="text-accent-mauve">import</span>{' '}
            <span className="text-accent-rose">App</span>{' '}
            <span className="text-accent-mauve">from</span>{' '}
            <span className="text-accent-cream">'./App'</span>
            <span className="text-accent-mauve">;</span>
            {'\n\n'}
            <span className="text-white/40">// Mount your app</span>
            {'\n'}
            <span className="text-accent-mauve">createRoot</span>(
            <span className="text-accent-rose">document</span>.
            <span className="text-accent-cream">getElementById</span>(
            <span className="text-brand-success">'root'</span>)).
            <span className="text-accent-cream">render</span>(&lt;
            <span className="text-accent-rose">App</span> /&gt;);
          </pre>
        </div>
      </div>

      {/* ─── FEATURES ─── */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="group rounded-2xl border border-border-main bg-bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-main/30 hover:shadow-[0_20px_40px_-25px_rgba(123,45,62,0.3)]">
          <div className="mb-4 inline-flex rounded-xl bg-brand-main/10 p-3 text-brand-main transition-transform duration-300 group-hover:scale-110">
            <FaBolt size={20} />
          </div>
          <h4 className="mb-2 font-bold text-text-main">Performance</h4>
          <p className="text-sm leading-relaxed text-text-muted">
            Optimized bundle with native lazy loading.
          </p>
        </div>

        <div className="group rounded-2xl border border-border-main bg-bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-main/30 hover:shadow-[0_20px_40px_-25px_rgba(123,45,62,0.3)]">
          <div className="mb-4 inline-flex rounded-xl bg-brand-main/10 p-3 text-brand-main transition-transform duration-300 group-hover:scale-110">
            <FaShieldAlt size={20} />
          </div>
          <h4 className="mb-2 font-bold text-text-main">Type Safe</h4>
          <p className="text-sm leading-relaxed text-text-muted">
            Strict TypeScript from the core.
          </p>
        </div>

        <div className="group rounded-2xl border border-border-main bg-bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-main/30 hover:shadow-[0_20px_40px_-25px_rgba(123,45,62,0.3)]">
          <div className="mb-4 inline-flex rounded-xl bg-brand-main/10 p-3 text-brand-main transition-transform duration-300 group-hover:scale-110">
            <FaLayerGroup size={20} />
          </div>
          <h4 className="mb-2 font-bold text-text-main">Modular</h4>
          <p className="text-sm leading-relaxed text-text-muted">
            Modular and reusable components.
          </p>
        </div>
      </div>

<div className="pt-4 text-center">
  <div className="flex flex-wrap items-center justify-center gap-4">

    {/* Install now → va a la documentación de botones */}
    <Link
      to="https://www.npmjs.com/package/@alexander_avexly/ui/v/1.1.1?activeTab=readme"
      target='_blank'
      className="group inline-flex items-center gap-2 rounded-xl bg-brand-main px-6 py-3 text-sm font-bold text-white shadow-[0_10px_30px_-12px_rgba(123,45,62,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_20px_40px_-12px_rgba(155,68,88,0.55)] active:scale-95"
    >
      <FaDownload size={16} className="transition-transform group-hover:translate-y-0.5" />
      Install now
    </Link>

    {/* GitHub → va al repo (externo) */}
    <a
      href="https://github.com/alexander-code-developer/Avexly.org/tree/main/client/src/library"
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-xl border border-border-main bg-bg-elevated px-6 py-3 text-sm font-bold text-text-main transition-all duration-300 hover:-translate-y-0.5 hover:border-border-hover hover:bg-bg-surface"
    >
      <FaGithub size={16} />
      GitHub
      <FaArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
    </a>

  </div>
</div>

    </div>
  );
};

export default LibraryHome;