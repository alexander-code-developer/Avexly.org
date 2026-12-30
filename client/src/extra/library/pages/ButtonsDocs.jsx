import React, { useState } from "react";
import { FaMousePointer, FaBolt, FaSlidersH } from "react-icons/fa";
import { FiCpu, FiTrash2, FiActivity, FiShoppingBag } from "react-icons/fi";
import AvButton from "../components/buttons/AvButton";
import CodeBlock from "./components/buttons/CodeBlock";
import TerminalConsole from "./components/buttons/TerminalConsole";

const ButtonsDocs = () => {
  const [logs, setLogs] = useState([
    "[SYSTEM]: Instanciación exitosa. Entorno listo para simulación cinemática.",
  ]);

  /* ─── Playground States ─── */
  const [playVariant, setPlayVariant] = useState("scan");
  const [playSize, setPlaySize] = useState("lg");
  const [playFullWidth, setPlayFullWidth] = useState(false);
  const [playIsAnimated, setPlayIsAnimated] = useState(true);
  const [playRipple, setPlayRipple] = useState(true);
  const [playCustomColor, setPlayCustomColor] = useState("");
  const [playFontSize, setPlayFontSize] = useState("11px");
  const [playIcon, setPlayIcon] = useState("FiCpu");
  const [playGradient, setPlayGradient] = useState("");
  const [cartSuccess, setCartSuccess] = useState(false);

  const iconMap = { None: null, FiCpu, FiShoppingBag, FiTrash2, FiActivity };

  const addLog = (msg) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${msg}`, ...prev].slice(0, 10));
  };

  const generateDynamicCode = () => {
    let iconProp = playIcon !== "None" ? `\n  icon={${playIcon}}` : "";
    let colorProp = playCustomColor ? `\n  customColor="${playCustomColor}"` : "";
    let fontProp = playFontSize !== "11px" ? `\n  fontSize="${playFontSize}"` : "";
    let widthProp = playFullWidth ? `\n  fullWidth` : "";
    let animProp = !playIsAnimated ? `\n  isAnimated={false}` : "";
    let ripProp = !playRipple ? `\n  ripple={false}` : "";
    let gradProp = playGradient ? `\n  gradient="${playGradient}"` : "";

    return `<AvButton
  variant="${playVariant}"
  size="${playSize}"${widthProp}${animProp}${ripProp}${iconProp}${colorProp}${fontProp}${gradProp}
  onClick={() => console.log("Comando ejecutado")}
>
  Execute Command
</AvButton>`;
  };

  return (
    <div className="min-h-screen w-full space-y-20 bg-bg-base px-4 py-12 text-text-main antialiased md:px-12">

      {/* ─── HEADER ─── */}
      <header className="w-full space-y-4 border-b border-border-main pb-10">
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-brand-main/20 bg-brand-main/10 p-2 shadow-[0_10px_30px_-15px_rgba(123,45,62,0.3)]">
            <FaMousePointer className="h-3.5 w-3.5 text-brand-main" />
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-brand-main">
            Componente Atómico
          </span>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-text-main md:text-6xl">
          AvButton{" "}
          <span className="font-mono text-xl font-light text-text-subtle md:text-2xl">v3.0</span>
        </h1>
        <p className="max-w-4xl text-sm leading-relaxed text-text-muted md:text-base">
          Botón cinético de alta fidelidad diseñado para interfaces inmersivas. Cuenta con microinteracciones exclusivas
          por variante, flujos asíncronos nativos con estados de carga controlados, persistencia inteligente en modo carrito
          (
          <code className="rounded border border-border-main bg-bg-elevated px-1.5 py-0.5 font-mono text-xs text-brand-main">
            autoCart
          </code>
          ), y dispersión de ondas mecánicas en el punto exacto del clic.
        </p>
      </header>

      {/* ─── LABORATORIO INTERACTIVO ─── */}
      <section className="w-full space-y-6">
        <div className="flex items-center gap-3">
          <FaSlidersH className="h-4 w-4 text-brand-main" />
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-main">
            Laboratorio Interactivo
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-8 xl:grid-cols-3">
          {/* Controls Panel */}
          <div className="h-fit space-y-5 rounded-2xl border border-border-main bg-bg-surface p-6 shadow-xl">
            <h3 className="border-b border-border-main pb-3 text-[10px] font-bold uppercase tracking-widest text-text-muted">
              Configuración de Propiedades
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase text-text-subtle">
                  variant
                </label>
                <select
                  value={playVariant}
                  onChange={(e) => setPlayVariant(e.target.value)}
                  className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none transition-colors focus:border-brand-main/50"
                >
                  {["base", "dark", "ghost", "outline", "glass", "scan", "terminal", "pulse", "glossy", "danger"].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase text-text-subtle">
                  size
                </label>
                <select
                  value={playSize}
                  onChange={(e) => setPlaySize(e.target.value)}
                  className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none transition-colors focus:border-brand-main/50"
                >
                  {["sm", "md", "lg", "xl"].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase text-text-subtle">
                  Inyección de Icono
                </label>
                <select
                  value={playIcon}
                  onChange={(e) => setPlayIcon(e.target.value)}
                  className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none transition-colors focus:border-brand-main/50"
                >
                  {Object.keys(iconMap).map((i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase text-text-subtle">
                  customColor (Hex / RGBA)
                </label>
                <input
                  type="text"
                  value={playCustomColor}
                  onChange={(e) => setPlayCustomColor(e.target.value)}
                  placeholder="#ff0055"
                  className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none transition-colors placeholder:text-text-subtle focus:border-brand-main/50"
                />
              </div>

              <div className="sm:col-span-2 xl:col-span-1">
                <label className="mb-1.5 block font-mono text-[10px] uppercase text-text-subtle">
                  gradient (Clases Tailwind)
                </label>
                <input
                  type="text"
                  value={playGradient}
                  onChange={(e) => setPlayGradient(e.target.value)}
                  placeholder="from-brand-main to-accent-mauve"
                  className="w-full rounded-xl border border-border-main bg-bg-elevated p-2.5 font-mono text-xs text-text-main outline-none transition-colors placeholder:text-text-subtle focus:border-brand-main/50"
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-border-main pt-4">
              {[
                { label: "isAnimated (Hover FX)", state: playIsAnimated, setter: setPlayIsAnimated },
                { label: "ripple (Ondas Mecánicas)", state: playRipple, setter: setPlayRipple },
                { label: "fullWidth", state: playFullWidth, setter: setPlayFullWidth },
              ].map((item, idx) => (
                <label key={idx} className="group flex cursor-pointer select-none items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.state}
                    onChange={(e) => item.setter(e.target.checked)}
                    className="h-4 w-4 rounded border-border-main bg-bg-elevated text-brand-main transition-colors focus:ring-0 focus:ring-offset-0"
                  />
                  <span className="font-mono text-xs text-text-muted transition-colors group-hover:text-text-main">
                    {item.label}
                  </span>
                </label>
              ))}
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

              <div className={playFullWidth ? "w-full" : "w-auto"}>
                <AvButton
                  variant={playVariant}
                  size={playSize}
                  fullWidth={playFullWidth}
                  isAnimated={playIsAnimated}
                  ripple={playRipple}
                  customColor={playCustomColor || null}
                  fontSize={playFontSize}
                  icon={iconMap[playIcon]}
                  gradient={playGradient || null}
                  onClick={() => addLog(`Instancia Playground ejecutada con variante: [${playVariant}]`)}
                >
                  Execute Command
                </AvButton>
              </div>
            </div>

            <CodeBlock code={generateDynamicCode()} language="jsx" />
          </div>
        </div>
      </section>

      {/* ─── FLUJOS Y CONSOLA ─── */}
      <section className="grid w-full grid-cols-1 gap-8 xl:grid-cols-3">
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

      {/* ─── CATÁLOGO MATRIX ─── */}
      <section className="w-full space-y-6">
        <h3 className="text-center text-xs font-bold uppercase tracking-[0.2em] text-text-muted">
          Catálogo General de Manifestaciones Visuales
        </h3>
        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {[
            { v: "base", name: "Minimal White", desc: "clean & scale" },
            { v: "dark", name: "Deep Space", desc: "glow + shadow" },
            { v: "ghost", name: "Invisible", desc: "slide underline" },
            { v: "outline", name: "Wireframe", desc: "pulse border" },
            { v: "glass", name: "Frosted", desc: "blur + scale" },
            { v: "scan", name: "Cyber Scan", desc: "shimmer" },
            { v: "terminal", name: "Shell", desc: "glitch" },
            { v: "pulse", name: "Pulsar", desc: "heartbeat" },
            { v: "glossy", name: "Chrome", desc: "reflection slide" },
            { v: "danger", name: "Hazard", desc: "shake" },
          ].map((item) => (
            <div
              key={item.v}
              className="group flex flex-col items-center gap-5 rounded-2xl border border-border-main bg-bg-surface p-6 transition-all duration-300 hover:border-brand-main/40 hover:shadow-[0_20px_40px_-25px_rgba(123,45,62,0.3)]"
            >
              <div className="transform transition-transform duration-300 group-hover:scale-105">
                <AvButton
                  variant={item.v}
                  size="sm"
                  onClick={() => addLog(`Catálogo: Variante [${item.v}] accionada.`)}
                >
                  Test
                </AvButton>
              </div>
              <div className="space-y-0.5 text-center font-mono">
                <p className="text-[11px] font-bold tracking-tight text-text-main">{item.v}</p>
                <p className="text-[9px] uppercase tracking-wider text-text-subtle">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── API REFERENCE TABLE ─── */}
      <section className="w-full space-y-6 border-t border-border-main pt-6">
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
              {[
                { p: "variant", t: "string (10 variantes)", d: '"base"', de: "Aplica las configuraciones geométricas y microinteracciones de estilo." },
                { p: "size", t: '"sm" | "md" | "lg" | "xl"', d: '"md"', de: "Escala los valores estructurales de padding, altura intrínseca y fuentes." },
                { p: "onClickAsync", t: "() => Promise<any>", d: "-", de: "Manejador asíncrono con inyección automática de spin de carga interno." },
                { p: "isCart / autoCart", t: "boolean", d: "false", de: "Activa la mutación semántica a módulo de compra. autoCart emula la confirmación exitosa automáticamente." },
                { p: "ripple", t: "boolean", d: "true", de: "Activa las ondas expansivas dinámicas calculando las coordenadas locales del cursor." },
                { p: "gradient", t: "string (Utility classes)", d: "null", de: "Inyecta un degradado personalizado en el background (Ej: bg-gradient-to-r...)." },
                { p: "customColor / fontSize", t: "string", d: "null", de: "Sobrescribe directamente las propiedades de color perimetral y dimensiones tipográficas." },
              ].map((row, idx) => (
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
    </div>
  );
};

export default ButtonsDocs;