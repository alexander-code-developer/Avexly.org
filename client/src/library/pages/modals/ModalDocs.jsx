import { useState, useMemo, useEffect } from 'react';
import { useParams, Link, Navigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaBolt, FaCopy, FaCheck } from 'react-icons/fa6';
import { FaSlidersH } from 'react-icons/fa';
import Modal from '../../components/overlays/Modal';
import { modalsData } from './modalsData';
import CodeBlock from '../../components/data-display/CodeBlock';

const componentMap = {
  Modal,
};

const ModalDocs = () => {
  const { slug } = useParams();
  const data = modalsData[slug];

  if (!data) return <Navigate to="/library/modals" replace />;

  const Component = componentMap[data.component] || Modal;

  const [playProps, setPlayProps] = useState(data.defaultProps || {});
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const usageExamples = data.usageExamples || [];
  const [activeUsage, setActiveUsage] = useState(usageExamples[0]?.id || null);

  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.search]);

  useEffect(() => {
    setPlayProps(data.defaultProps || {});
    setActiveUsage((data.usageExamples && data.usageExamples[0]?.id) || null);
  }, [slug, data.defaultProps, data.usageExamples]);

  const updateProp = (key, value) => {
    setPlayProps((prev) => ({ ...prev, [key]: value }));
  };

  /* ─── Dynamic code generator ─── */
  const generateDynamicCode = () => {
    const lines = [];

    Object.entries(playProps).forEach(([key, value]) => {
      if (key === 'children') return;
      if (value === undefined || value === null || value === '') return;

      if (typeof value === 'string') {
        lines.push(`  ${key}="${value}"`);
      } else {
        lines.push(`  ${key}={${value}}`);
      }
    });

    const propsString = lines.length > 0 ? `\n${lines.join('\n')}\n` : '';

    return `<${data.component}
  isOpen={open}
  onClose={() => setOpen(false)}${propsString ? `\n${propsString}` : ''}  footer={
    <button onClick={() => setOpen(false)}>
      Close
    </button>
  }
>
  <p>${playProps.children || 'Modal content'}</p>
</${data.component}>`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateDynamicCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const Icon = data.icon;

  /* ─── Render control by type ─── */
  const renderControl = (prop) => {
    const value = playProps[prop.p];
    const type = prop.t;

    if (type === 'boolean') {
      return (
        <label key={prop.p} className="flex cursor-pointer select-none items-center gap-3 py-1">
          <input
            type="checkbox"
            checked={!!value}
            onChange={(e) => updateProp(prop.p, e.target.checked)}
            className="h-4 w-4 rounded border-border-main bg-bg-elevated text-brand-main"
          />
          <div className="flex flex-col">
            <span className="font-mono text-xs text-text-main">{prop.p}</span>
            <span className="font-mono text-[9px] text-text-subtle">{prop.de}</span>
          </div>
        </label>
      );
    }

    if (type === 'number') {
      return (
        <div key={prop.p}>
          <label className="mb-1.5 block font-mono text-[10px] uppercase text-text-subtle">
            {prop.p}
          </label>
          <input
            type="number"
            step="0.05"
            value={value ?? ''}
            onChange={(e) => updateProp(prop.p, Number(e.target.value))}
            className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none focus:border-brand-main/50"
          />
        </div>
      );
    }

    const options =
      prop.options ||
      (type && type.includes('|')
        ? type.split('|').map((s) => s.trim().replace(/"/g, ''))
        : null);

    if (options) {
      return (
        <div key={prop.p}>
          <label className="mb-1.5 block font-mono text-[10px] uppercase text-text-subtle">
            {prop.p}
          </label>
          <select
            value={value ?? ''}
            onChange={(e) => updateProp(prop.p, e.target.value)}
            className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none focus:border-brand-main/50"
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      );
    }

    return (
      <div key={prop.p}>
        <label className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase text-text-subtle">
          <span>{prop.p}</span>
          <span className="rounded bg-brand-main/10 px-1.5 py-0.5 text-[8px] font-bold text-brand-main">
            text
          </span>
        </label>
        <input
          type="text"
          value={value ?? ''}
          onChange={(e) => updateProp(prop.p, e.target.value)}
          placeholder={prop.d}
          className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none placeholder:text-text-subtle focus:border-brand-main/50"
        />
      </div>
    );
  };

  /* ─── Group API props (filtra los no editables) ─── */
  const groupedApi = useMemo(() => {
    const groups = {};
    (data.api || [])
      .filter((prop) => prop.playground !== false)
      .forEach((prop) => {
        const g = prop.group || 'General';
        if (!groups[g]) groups[g] = [];
        groups[g].push(prop);
      });
    return groups;
  }, [data.api]);

  const currentUsage =
    usageExamples.find((u) => u.id === activeUsage) || usageExamples[0] || null;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-16 text-text-main antialiased">
      {/* Back */}
      <Link
        to="/library/modals"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text-muted transition-colors hover:text-brand-main"
      >
        <FaArrowLeft className="h-3 w-3" />
        Back to Overlays
      </Link>

      {/* Header */}
      <header className="space-y-4 border-b border-border-main pb-10">
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-brand-main/20 bg-brand-main/10 p-2 shadow-[0_10px_30px_-15px_rgba(123,45,62,0.3)]">
            <Icon className="h-3.5 w-3.5 text-brand-main" />
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-brand-main">
            Overlay Component · {data.name}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-black tracking-tight text-text-main md:text-6xl">
            {data.name}{' '}
            <span className="font-mono text-xl font-light text-text-subtle md:text-2xl">
              {data.version}
            </span>
          </h1>
          {data.status && (
            <span
              className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                data.status === 'Soon'
                  ? 'bg-bg-elevated text-text-subtle'
                  : 'bg-brand-success/15 text-brand-success'
              }`}
            >
              {data.status}
            </span>
          )}
        </div>
        <p className="max-w-4xl text-sm leading-relaxed text-text-muted md:text-base">
          {data.longDescription}
        </p>
      </header>

      {/* Import */}
      <section className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-main">
          Import
        </h2>
        <CodeBlock code={data.componentImport} language="jsx" />
      </section>

      {/* Playground */}
      {data.hasPlayground && (
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <FaSlidersH className="h-4 w-4 text-brand-main" />
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-main">
              Interactive Playground
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
            {/* Controls — left, sticky */}
            <div className="h-fit space-y-5 rounded-2xl border border-border-main bg-bg-surface p-6 shadow-xl xl:sticky xl:top-6">
              <h3 className="border-b border-border-main pb-3 text-[10px] font-bold uppercase tracking-widest text-text-muted">
                Configuration
              </h3>

              <div className="space-y-6 xl:max-h-[70vh] xl:overflow-y-auto xl:pr-2">
                {Object.entries(groupedApi).map(([group, props]) => (
                  <div key={group} className="space-y-4">
                    <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-brand-main">
                      {group}
                    </p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
                      {props.map((prop) => renderControl(prop))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Preview & Code — right */}
            <div className="flex flex-col gap-6 xl:col-span-2">
              <div className="group relative flex min-h-[320px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-border-main bg-bg-surface p-12 shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-rose/10 via-transparent to-accent-mauve/10" />
                <div className="absolute left-4 top-3 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-main" />
                  <span className="font-mono text-[9px] uppercase tracking-widest text-text-subtle">
                    Render Environment
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="relative z-10 rounded-xl bg-brand-main px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all hover:bg-brand-hover active:scale-95"
                >
                  Open Live Modal
                </button>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-lg border border-border-main bg-bg-surface px-2.5 py-1 text-[10px] font-bold text-text-muted hover:text-text-main"
                >
                  {copied ? (
                    <>
                      <FaCheck className="h-3 w-3 text-brand-success" /> Copied
                    </>
                  ) : (
                    <>
                      <FaCopy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
                <CodeBlock code={generateDynamicCode()} language="jsx" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Usage by Stack — solo si el componente tiene usageExamples */}
      {usageExamples.length > 0 && (
        <section className="space-y-6 border-t border-border-main pt-6">
          <div className="flex items-center gap-2">
            <FaSlidersH className="h-3.5 w-3.5 text-brand-main" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-text-main">
              Usage by Stack
            </h3>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-text-muted">
            This component can be styled with Tailwind, plain CSS, Bootstrap, or CSS
            Modules. Pick a tab to see how.
          </p>

          <div className="flex flex-wrap gap-2">
            {usageExamples.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => setActiveUsage(ex.id)}
                className={`rounded-xl border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                  activeUsage === ex.id
                    ? 'border-brand-main bg-brand-main text-white'
                    : 'border-border-main bg-bg-surface text-text-muted hover:border-brand-main/40 hover:text-text-main'
                }`}
              >
                {ex.label}
              </button>
            ))}
          </div>

          {currentUsage?.description && (
            <p className="text-xs text-text-muted">{currentUsage.description}</p>
          )}

          {currentUsage?.code && (
            <div className="relative">
              <CodeBlock code={currentUsage.code} language="jsx" />
            </div>
          )}
        </section>
      )}

      {/* API Table — full width below, responsive */}
      {data.api?.length > 0 && (
        <section className="space-y-6 border-t border-border-main pt-6">
          <div className="flex items-center gap-2">
            <FaBolt className="h-3.5 w-3.5 text-brand-main" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-text-main">
              API Specifications
            </h3>
          </div>

          {/* Desktop table */}
          <div className="hidden w-full overflow-x-auto rounded-2xl border border-border-main bg-bg-surface shadow-xl md:block">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-border-main bg-bg-elevated text-[10px] uppercase tracking-wider text-text-muted">
                  <th className="px-6 py-4 font-bold">Prop</th>
                  <th className="px-6 py-4 font-bold">Type</th>
                  <th className="px-6 py-4 font-bold">Default</th>
                  <th className="px-6 py-4 font-bold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-main text-text-muted">
                {data.api.map((row, idx) => (
                  <tr key={idx} className="transition-colors hover:bg-bg-elevated/50">
                    <td className="px-6 py-4 font-bold text-brand-main">{row.p}</td>
                    <td className="px-6 py-4 text-[11px] text-brand-hover break-words">{row.t}</td>
                    <td className="px-6 py-4 text-text-subtle break-words">{row.d}</td>
                    <td className="px-6 py-4 font-sans text-[13px] leading-relaxed text-text-muted">
                      {row.de}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 md:hidden">
            {data.api.map((row, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border-main bg-bg-surface p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-sm font-bold text-brand-main">{row.p}</p>
                  {row.group && (
                    <span className="rounded-full bg-brand-main/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-main">
                      {row.group}
                    </span>
                  )}
                </div>
                <p className="mt-1 font-mono text-[11px] text-brand-hover break-words">{row.t}</p>
                <p className="mt-1 font-mono text-[11px] text-text-subtle break-words">
                  Default: {row.d}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-text-muted">{row.de}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Live Modal */}
      <Component
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        {...playProps}
        footer={
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-xl bg-brand-main px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover"
          >
            Close
          </button>
        }
      >
        <p className="text-sm leading-relaxed text-text-muted">
          {playProps.children || 'Modal content'}
        </p>
      </Component>
    </div>
  );
};

export default ModalDocs;