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
} from "react-icons/fa";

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
    <div className="mx-auto w-full max-w-6xl space-y-20 px-6 py-16">

      {/* ─── HEADER ─── */}
      <header className="space-y-6 text-center">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-main/10">
          <FaBox className="text-brand-main" size={32} />
        </div>

        <div className="space-y-3">
          <h1 className="text-5xl font-bold tracking-tight text-text-main sm:text-6xl">
            Avexly<span className="text-brand-main">.UI</span>
          </h1>
          <p className="mx-auto max-w-md text-sm text-text-muted">
            React components, fully typed and optimized for production
          </p>
        </div>

        {/* Badges */}
        <div className="flex justify-center gap-4 text-xs text-text-subtle">
          <span className="flex items-center gap-1"><FaMicrochip size={12} /> React 18+</span>
          <span className="flex items-center gap-1"><FaBolt size={12} /> 12.4kb</span>
          <span className="flex items-center gap-1"><FaBox size={12} /> v1.0.5</span>
        </div>
      </header>

      {/* ─── MAIN GRID ─── */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* Installation */}
        <div className="overflow-hidden rounded-2xl border border-border-main bg-bg-surface">
          <div className="flex border-b border-border-main">
            {['npm', 'yarn', 'pnpm'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 py-3 font-mono text-xs transition-colors ${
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
            <div className="flex items-center justify-between rounded-xl border border-border-main bg-bg-elevated p-4 font-mono text-sm">
              <code className="text-text-main">
                <span className="text-brand-main">$</span> {getInstallCommand()}
              </code>
              <button
                onClick={() => copy(getInstallCommand())}
                className="rounded-lg p-2 transition-colors hover:bg-bg-surface"
              >
                {copiedText === getInstallCommand() ? (
                  <FaCheck size={16} className="text-brand-success" />
                ) : (
                  <FaCopy size={16} className="text-text-muted" />
                )}
              </button>
            </div>

            <div className="mt-4 font-mono text-xs text-text-subtle">
              requires: framer-motion ^12.0.0
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="rounded-2xl border border-border-main bg-bg-surface p-6">
          <div className="mb-6 flex items-center gap-3">
            <FaChartLine className="text-brand-main" size={20} />
            <h3 className="text-sm font-medium text-text-main">System Metrics</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-border-main py-2">
              <span className="text-sm text-text-muted">Components</span>
              <span className="font-mono text-sm font-medium text-brand-main">24+</span>
            </div>
            <div className="flex items-center justify-between border-b border-border-main py-2">
              <span className="text-sm text-text-muted">Coverage</span>
              <span className="font-mono text-sm font-medium text-brand-success">100%</span>
            </div>
            <div className="flex items-center justify-between border-b border-border-main py-2">
              <span className="text-sm text-text-muted">Bundle size</span>
              <span className="font-mono text-sm font-medium text-accent-mauve">12.4kb</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── CONFIGURATION ─── */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <FaCode size={18} className="text-brand-main" />
          <h3 className="text-lg font-semibold text-text-main">Configuration</h3>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border-main bg-[#1A1012]">
          <div className="border-b border-white/10 px-6 py-3 font-mono text-xs text-accent-rose/70">
            src/main.jsx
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
        <div className="rounded-2xl border border-border-main bg-bg-surface p-6 transition-all hover:border-brand-main/30">
          <FaBolt className="mb-4 text-brand-main" size={24} />
          <h4 className="mb-2 font-medium text-text-main">Performance</h4>
          <p className="text-sm text-text-muted">Optimized bundle with native lazy loading</p>
        </div>

        <div className="rounded-2xl border border-border-main bg-bg-surface p-6 transition-all hover:border-brand-main/30">
          <FaShieldAlt className="mb-4 text-brand-main" size={24} />
          <h4 className="mb-2 font-medium text-text-main">Type Safe</h4>
          <p className="text-sm text-text-muted">Strict TypeScript from the core</p>
        </div>

        <div className="rounded-2xl border border-border-main bg-bg-surface p-6 transition-all hover:border-brand-main/30">
          <FaLayerGroup className="mb-4 text-brand-main" size={24} />
          <h4 className="mb-2 font-medium text-text-main">Modular</h4>
          <p className="text-sm text-text-muted">Modular and reusable components</p>
        </div>
      </div>

      {/* ─── CTA ─── */}
      <div className="pt-8 text-center">
        <div className="flex items-center justify-center gap-4">
          <button className="inline-flex items-center gap-2 rounded-xl bg-brand-main px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover">
            <FaDownload size={16} />
            Install now
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border border-border-main bg-bg-elevated px-6 py-3 text-sm font-medium text-text-main transition-colors hover:border-border-hover hover:bg-bg-surface">
            <FaGithub size={16} />
            GitHub
            <FaArrowRight size={14} />
          </button>
        </div>
      </div>

    </div>
  );
};

export default LibraryHome;