import { FaTerminal } from "react-icons/fa";

const TerminalConsole = ({ logs = [] }) => {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-border-main bg-[#1A1012] font-mono text-xs text-white/90 shadow-xl">
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#2B1B1E] px-4 py-3 text-accent-rose/80">
        <FaTerminal className="h-3 w-3 animate-pulse" />
        <span className="text-[10px] uppercase tracking-widest">System Console</span>
      </div>
      <div className="max-h-64 space-y-2 overflow-y-auto p-4">
        {logs.length === 0 ? (
          <div className="animate-pulse italic text-white/40">
            &gt; Esperando interacciones...
          </div>
        ) : (
          logs.map((log, i) => (
            <div
              key={i}
              className={`flex items-start gap-2 tracking-tight ${
                i === 0 ? "font-bold text-accent-rose" : "text-white/60"
              }`}
            >
              <span className="select-none text-brand-main/60">&gt;</span>
              <span>{log}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TerminalConsole;