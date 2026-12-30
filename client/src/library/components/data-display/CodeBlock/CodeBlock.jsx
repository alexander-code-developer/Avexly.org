import { useState } from "react";
import { FaCopy, FaCheckDouble } from "react-icons/fa";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const CodeBlock = ({ title = "", code, language = "jsx" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border-main bg-[#1A1012]">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#2B1B1E] px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-accent-rose/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-accent-cream/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-accent-sage/70" />
        </div>
        <span className="font-mono text-xs text-accent-rose">{title || language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1 text-xs text-white transition-colors hover:bg-white/20"
        >
          {copied ? <FaCheckDouble className="text-brand-success" /> : <FaCopy />}
          {copied ? "Copiado" : "Copiar"}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          background: "transparent",
          padding: "20px",
          margin: 0,
          fontSize: "13px",
        }}
        showLineNumbers
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock;