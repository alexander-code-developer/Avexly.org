import { useState, useMemo, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { FaArrowLeft, FaBolt, FaCopy, FaCheck } from 'react-icons/fa6';
import { FaSlidersH } from 'react-icons/fa';
import { FiMail, FiSearch, FiLock } from 'react-icons/fi';
import Input from '@/library/components/inputs/BasicInput';
import { inputsData } from './inputsData';
import CodeBlock from '@/library/components/data-display/CodeBlock';
import { useScrollToTop } from '@/hooks/ui/useScrollToTop';

const componentMap = {
  Input,
};

// Iconos disponibles para el playground (leftIcon / rightIcon)
const iconMap = {
  None: null,
  FiMail: <FiMail className="h-4 w-4" />,
  FiSearch: <FiSearch className="h-4 w-4" />,
  FiLock: <FiLock className="h-4 w-4" />,
};

const InputDocs = () => {
  useScrollToTop();

  const { slug } = useParams();
  const data = inputsData[slug];

  if (!data) return <Navigate to="/library/inputs" replace />;

  const Component = componentMap[data.component] || Input;

  const [playProps, setPlayProps] = useState(data.defaultProps || {});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPlayProps(data.defaultProps || {});
  }, [slug, data.defaultProps]);

  const updateProp = (key, value) => {
    setPlayProps((prev) => ({ ...prev, [key]: value }));
  };

  /* ─── Dynamic code generator ─── */
  const generateDynamicCode = () => {
    const lines = [];

    Object.entries(playProps).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') return;
      if (key === 'leftIcon' || key === 'rightIcon') return;

      if (typeof value === 'string') {
        lines.push(`  ${key}="${value}"`);
      } else {
        lines.push(`  ${key}={${value}}`);
      }
    });

    const propsString = lines.length > 0 ? `\n${lines.join('\n')}\n` : '';

    return `<${data.component}${propsString ? `\n${propsString}` : ''}/>`;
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

  /* ─── Usage examples ─── */
  const usageExamples = data.usageExamples || [];
  const [activeUsage, setActiveUsage] = useState(usageExamples[0]?.id || null);
  const currentUsage =
    usageExamples.find((u) => u.id === activeUsage) || usageExamples[0] || null;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-16 text-text-main antialiased">
      {/* Back */}
      <Link
        to="/library/inputs"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text-muted transition-colors hover:text-brand-main"
      >
        <FaArrowLeft className="h-3 w-3" />
        Back to Inputs
      </Link>

      {/* Header */}
      <header className="space-y-4 border-b border-border-main pb-10">
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-brand-main/20 bg-brand-main/10 p-2 shadow-[0_10px_30px_-15px_rgba(123,45,62,0.3)]">
            <Icon className="h-3.5 w-3.5 text-brand-main" />
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-brand-main">
            Input Component · {data.name}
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
            {/* Controls */}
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

            {/* Preview & Code */}
            <div className="flex flex-col gap-6 xl:col-span-2">
              <div className="group relative flex min-h-[320px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-border-main bg-bg-surface p-12 shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-rose/10 via-transparent to-accent-mauve/10" />
                <div className="absolute left-4 top-3 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-main" />
                  <span className="font-mono text-[9px] uppercase tracking-widest text-text-subtle">
                    Render Environment
                  </span>
                </div>

                <div className={playProps.fullWidth ? 'w-full max-w-md' : 'w-auto'}>
                  <Component {...playProps} />
                </div>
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

      {/* Usage by Stack */}
      {usageExamples.length > 0 && (
        <section className="space-y-6 border-t border-border-main pt-6">
          <div className="flex items-center gap-2">
            <FaSlidersH className="h-3.5 w-3.5 text-brand-main" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-text-main">
              Usage by Stack
            </h3>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-text-muted">
            Works with Tailwind, plain CSS, Bootstrap, or CSS Modules. Pick a tab
            to see how.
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
            <CodeBlock code={currentUsage.code} language="jsx" />
          )}
        </section>
      )}

      {/* API Table */}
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
    </div>
  );
};

export default InputDocs;