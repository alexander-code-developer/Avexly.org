// src/library/pages/buttons/ButtonDocs.jsx
import React, { useState, useMemo, useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { FaBolt, FaSlidersH, FaArrowLeft, FaInfoCircle } from "react-icons/fa";
import { FiCpu, FiTrash2, FiActivity, FiShoppingBag } from "react-icons/fi";
import AvButton from "../../components/buttons/AvButton";
import CopyButton from "../../components/buttons/CopyButton";
import CodeBlock from "../../components/data-display/CodeBlock";
import TerminalConsole from "../../components/data-display/TerminalConsole";
import { buttonsData } from "./buttonsData";

import { useLocation } from 'react-router-dom';

const iconMap = { None: null, FiCpu, FiShoppingBag, FiTrash2, FiActivity };

const componentMap = {
  AvButton,
  CopyButton,
};

const ButtonDocs = () => {
  const { slug } = useParams();
  const data = buttonsData[slug];

  if (!data) return <Navigate to="/library/buttons" replace />;

   const location = useLocation();
  useEffect(() => {
    window.scrollTo({top:0, behavior:"smooth"});
  },[location.pathname, location.search]);
  const Component = componentMap[data.component] || AvButton;

  /* ─── Estado del playground dinámico ─── */
  const [playProps, setPlayProps] = useState(data.defaultProps || {});
  const [logs, setLogs] = useState([
    "[SYSTEM]: Instanciación exitosa. Entorno listo para simulación cinemática.",
  ]);
  const [cartSuccess, setCartSuccess] = useState(false);

  /* Reiniciar props cuando cambia el slug */
  useEffect(() => {
    setPlayProps(data.defaultProps || {});
    setLogs(["[SYSTEM]: Instanciación exitosa. Entorno listo para simulación cinemática."]);
  }, [slug, data.defaultProps]);

  const addLog = (msg) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${msg}`, ...prev].slice(0, 10));
  };

  const updateProp = (propName, value) => {
    setPlayProps((prev) => ({ ...prev, [propName]: value }));
  };

  /* ─── Generador de código dinámico ─── */
const generateDynamicCode = () => {
  const defaults = data.defaultProps || {};
  const lines = [];

  Object.entries(playProps).forEach(([key, value]) => {
    if (key === "children") return;

    /* Mostrar siempre la prop, no solo si cambió */
    if (key === "icon") {
      if (value && value !== "None") {
        lines.push(`  icon={${value}}`);
      }
      return;
    }

    if (typeof value === "string") {
      lines.push(`  ${key}="${value}"`);
    } else {
      lines.push(`  ${key}={${value}}`);
    }
  });

  const propsString = lines.length > 0 ? `\n${lines.join("\n")}\n` : "";
  const childrenText = playProps.children || "Button";

  return `<${data.component}${propsString}  onClick={() => console.log("Comando ejecutado")}
>
  ${childrenText}
</${data.component}>`;
};

  /* ─── Renderizar un control según el tipo de prop ─── */
  const renderControl = (prop) => {
    const value = playProps[prop.p];
    const type = prop.t;

    /* Booleano */
    if (type === "boolean") {
      return (
        <label key={prop.p} className="group flex cursor-pointer select-none items-center gap-3 py-1">
          <input
            type="checkbox"
            checked={!!value}
            onChange={(e) => updateProp(prop.p, e.target.checked)}
            className="h-4 w-4 rounded border-border-main bg-bg-elevated text-brand-main transition-colors focus:ring-0 focus:ring-offset-0"
          />
          <div className="flex flex-col">
            <span className="font-mono text-xs text-text-main">{prop.p}</span>
            <span className="font-mono text-[9px] text-text-subtle">{prop.de}</span>
          </div>
        </label>
      );
    }

    /* Número */
    if (type === "number") {
      return (
        <div key={prop.p}>
          <label className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase text-text-subtle">
            <span>{prop.p}</span>
          </label>
          <input
            type="number"
            value={value ?? ""}
            onChange={(e) => updateProp(prop.p, Number(e.target.value))}
            className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none transition-colors focus:border-brand-main/50"
          />
        </div>
      );
    }

    /* Enum (options definidas o tipo con | ) */
    const options =
      prop.options ||
      (type && type.includes("|")
        ? type
            .split("|")
            .map((s) => s.trim().replace(/"/g, ""))
        : null);

    if (options) {
      return (
        <div key={prop.p}>
          <label className="mb-1.5 block font-mono text-[10px] uppercase text-text-subtle">
            {prop.p}
          </label>
          <select
            value={value ?? ""}
            onChange={(e) => updateProp(prop.p, e.target.value)}
            className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none transition-colors focus:border-brand-main/50"
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      );
    }

    /* String por defecto */
    /* String por defecto */
return (
  <div key={prop.p}>
    <label className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase text-text-subtle">
      <span>{prop.p}</span>
      <span className="rounded bg-brand-main/10 px-1.5 py-0.5 text-[8px] font-bold text-brand-main">
        texto
      </span>
    </label>
    <input
      type="text"
      value={value ?? ""}
      onChange={(e) => updateProp(prop.p, e.target.value)}
      placeholder={prop.d}
      className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none transition-colors placeholder:text-text-subtle focus:border-brand-main/50"
    />
  </div>
);
  };

  /* ─── Props que se pasan al componente real ─── */
  const componentProps = useMemo(() => {
    const props = { ...playProps };

    // Convertir icon string a componente real
    if (props.icon !== undefined) {
      props.icon = iconMap[props.icon] || null;
    }

    // Convertir customColor/fontSize vacíos a null
    if (props.customColor === "") props.customColor = null;
    if (props.fontSize === "") props.fontSize = null;
    if (props.gradient === "") props.gradient = null;

    // Mapear children aparte
    return props;
  }, [playProps]);

  const Icon = data.icon;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-16 text-text-main antialiased">

      {/* ─── VOLVER AL ÍNDICE ─── */}
      <Link
        to="/library/buttons"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text-muted transition-colors hover:text-brand-main"
      >
        <FaArrowLeft className="h-3 w-3" />
        Volver a Buttons
      </Link>

      {/* ─── HEADER ─── */}
      <header className="space-y-4 border-b border-border-main pb-10">
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-brand-main/20 bg-brand-main/10 p-2 shadow-[0_10px_30px_-15px_rgba(123,45,62,0.3)]">
            <Icon className="h-3.5 w-3.5 text-brand-main" />
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-brand-main">
            Componente Atómico · Buttons
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-black tracking-tight text-text-main md:text-6xl">
            {data.name}{" "}
            <span className="font-mono text-xl font-light text-text-subtle md:text-2xl">
              {data.version}
            </span>
          </h1>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
              data.status === "Soon"
                ? "bg-bg-elevated text-text-subtle"
                : "bg-brand-success/15 text-brand-success"
            }`}
          >
            {data.status}
          </span>
        </div>
        <p className="max-w-4xl text-sm leading-relaxed text-text-muted md:text-base">
          {data.longDescription}
        </p>
      </header>

      {/* ─── IMPORTACIÓN ─── */}
      <section className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-main">
          Importación
        </h2>
        <CodeBlock code={data.componentImport} language="jsx" />
      </section>

      {/* ─── PLAYGROUND DINÁMICO ─── */}
      {data.hasPlayground && (
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <FaSlidersH className="h-4 w-4 text-brand-main" />
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-main">
              Laboratorio Interactivo
            </h2>
          </div>
          {data.api.some((p) => p.t === "string") && (
  <div className="flex items-start gap-3 rounded-2xl border border-brand-main/20 bg-brand-main/5 p-4">
    <div className="mt-0.5 rounded-lg bg-brand-main/15 p-1.5 text-brand-main">
      <FaInfoCircle className="h-3.5 w-3.5" />
    </div>
    <p className="text-xs leading-relaxed text-text-muted">
      Las propiedades de tipo <strong className="text-brand-main">texto</strong>{" "}
      (como <code className="rounded bg-bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-brand-main">text</code>,{" "}
      <code className="rounded bg-bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-brand-main">label</code>,{" "}
      <code className="rounded bg-bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-brand-main">copiedLabel</code> o{" "}
      <code className="rounded bg-bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-brand-main">children</code>)
      son libres: puedes escribir lo que quieras y el botón lo mostrará o copiará según corresponda.
    </p>
  </div>
)}

          <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
            {/* Controls Panel */}
            <div className="h-fit space-y-5 rounded-2xl border border-border-main bg-bg-surface p-6 shadow-xl">
              <h3 className="border-b border-border-main pb-3 text-[10px] font-bold uppercase tracking-widest text-text-muted">
                Configuración de Propiedades
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
                {data.api.map((prop) => renderControl(prop))}
              </div>
            </div>

            {/* Canvas Preview & Code Block */}
            <div className="flex flex-col gap-6 xl:col-span-2">
              <div className="group relative flex min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl border border-border-main bg-bg-surface p-12 shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-rose/10 via-transparent to-accent-mauve/10" />
                <div className="absolute left-4 top-3 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-main" />
                  <span className="font-mono text-[9px] uppercase tracking-widest text-text-subtle">
                    Entorno de Renderizado
                  </span>
                </div>

                <div className={playProps.fullWidth ? "w-full" : "w-auto"}>
                  <Component
                    {...componentProps}
                    onClick={() =>
                      addLog(`Instancia Playground ejecutada con variante: [${playProps.variant}]`)
                    }
                  >
                    {playProps.children}
                  </Component>
                </div>
              </div>

              <CodeBlock code={generateDynamicCode()} language="jsx" />
            </div>
          </div>
        </section>
      )}

      {/* ─── FLUJOS Y CONSOLA (solo AvButton / hasFlows) ─── */}
      {data.hasPlayground && data.hasFlows && (
        <section className="grid grid-cols-1 gap-8 xl:grid-cols-3">
          <div className="space-y-4 xl:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-text-muted">
              Casos de Uso Avanzados
            </h2>
            <div className="relative grid min-h-[240px] grid-cols-1 items-center gap-8 rounded-2xl border border-border-main bg-bg-surface p-8 shadow-xl md:grid-cols-3">

              {/* Async Workflow */}
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="font-mono text-[10px] uppercase tracking-wider text-text-subtle">
                  Operación Asíncrona
                </span>
                <AvButton
                  variant="scan"
                  loadingText="DECRYPTING..."
                  onClickAsync={async () => {
                    addLog("[ASYNC]: Conectando con los nodos periféricos...");
                    await new Promise((r) => setTimeout(r, 2000));
                    addLog("[ASYNC]: Sincronización exitosa. Flujo completado.");
                  }}
                >
                  Trigger Async Load
                </AvButton>
              </div>

              <div className="hidden h-20 w-px justify-self-center bg-border-main md:block" />

              {/* Smart Cart Workflow */}
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="font-mono text-[10px] uppercase tracking-wider text-text-subtle">
                  Smart Cart (Inmune)
                </span>
                <AvButton
                  variant="glass"
                  isCart
                  autoCart
                  cartDefaultText="ADD TO CART"
                  cartSuccessText="✔ ADDED"
                  onClick={() => addLog("[CART]: Objeto indexado al carrito automáticamente.")}
                />
              </div>

              <div className="hidden h-20 w-px justify-self-center bg-border-main md:block" />

              {/* Manual Flux Workflow */}
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="font-mono text-[10px] uppercase tracking-wider text-text-subtle">
                  Ciclo de Estado Manual
                </span>
                <AvButton
                  variant="terminal"
                  isCart
                  cartSuccess={cartSuccess}
                  onClick={() => {
                    addLog("[MANUAL FLUX]: Iniciando ciclo secuencial...");
                    setCartSuccess(true);
                    setTimeout(() => {
                      setCartSuccess(false);
                      addLog("[MANUAL FLUX]: Reset de estado completado.");
                    }, 2500);
                  }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-text-muted">
              Salida de Sistema
            </h2>
            <TerminalConsole logs={logs} />
          </div>
        </section>
      )}

      {/* ─── CATÁLOGO DE VARIANTES ─── */}
      {data.variants.length > 0 && (
        <section className="space-y-6">
          <h3 className="text-center text-xs font-bold uppercase tracking-[0.2em] text-text-muted">
            Catálogo General de Manifestaciones Visuales
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {data.variants.map((item) => (
              <div
                key={item.v}
                className="group flex flex-col items-center gap-5 rounded-2xl border border-border-main bg-bg-surface p-6 transition-all duration-300 hover:border-brand-main/40 hover:shadow-[0_20px_40px_-25px_rgba(123,45,62,0.3)]"
              >
                <div className="transform transition-transform duration-300 group-hover:scale-105">
                  <Component
                    variant={item.v}
                    size="sm"
                    text="npm install @alexander_avexly/ui"
                    label="Test"
                    copiedLabel="✔ Copied"
                    onClick={() => addLog(`Catálogo: Variante [${item.v}] accionada.`)}
                  >
                    Test
                  </Component>
                </div>
                <div className="space-y-0.5 text-center font-mono">
                  <p className="text-[11px] font-bold tracking-tight text-text-main">{item.v}</p>
                  <p className="text-[9px] uppercase tracking-wider text-text-subtle">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── TABLA API ─── */}
      {data.api.length > 0 && (
        <section className="space-y-6 border-t border-border-main pt-6">
          <div className="flex items-center gap-2">
            <FaBolt className="h-3.5 w-3.5 text-brand-main" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-text-main">
              Especificaciones de la API
            </h3>
          </div>
          <div className="w-full overflow-x-auto rounded-2xl border border-border-main bg-bg-surface shadow-xl">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-border-main bg-bg-elevated text-[10px] uppercase tracking-wider text-text-muted">
                  <th className="px-6 py-4 font-bold">Propiedad</th>
                  <th className="px-6 py-4 font-bold">Tipo</th>
                  <th className="px-6 py-4 font-bold">Por Defecto</th>
                  <th className="px-6 py-4 font-bold">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-main text-text-muted">
                {data.api.map((row, idx) => (
                  <tr key={idx} className="transition-colors hover:bg-bg-elevated/50">
                    <td className="px-6 py-4 font-bold text-brand-main">{row.p}</td>
                    <td className="px-6 py-4 text-[11px] text-brand-hover">{row.t}</td>
                    <td className="px-6 py-4 text-text-subtle">{row.d}</td>
                    <td className="px-6 py-4 font-sans text-[13px] leading-relaxed text-text-muted">{row.de}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};

export default ButtonDocs;