import { useLocation } from "react-router-dom";
import { useEffect } from "react";

import { useScrollToTop } from "@/hooks/ui/useScrollToTop";
const TypographyDocs = () => {
  useScrollToTop();
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.search]);
  const samples = [
    {
      label: "Display Large",
      class: "text-7xl font-black uppercase tracking-tighter",
      desc: "Hero sections and big titles",
    },
    {
      label: "Heading 01",
      class: "text-4xl font-bold tracking-tight",
      desc: "Main section titles",
    },
    {
      label: "Body Regular",
      class: "text-base font-light leading-relaxed text-text-muted",
      desc: "General reading and paragraphs",
    },
    {
      label: "Mono Technical",
      class: "font-mono text-xs uppercase tracking-[0.3em] text-brand-main",
      desc: "System labels and status",
    },
  ];

  return (
    <div className="animate-in space-y-12 duration-700 fade-in">
      <header>
        <h1 className="mb-2 text-4xl font-black uppercase tracking-tighter text-text-main">
          Typography
        </h1>
        <p className="text-text-muted">
          The rhythmic and structural rules for text in AVE.UI.
        </p>
      </header>

      <div className="space-y-10">
        {samples.map((s) => (
          <div key={s.label} className="group border-b border-border-main pb-8">
            <p className="mb-4 font-mono text-[10px] text-text-subtle transition-colors group-hover:text-brand-main">
              {s.label} — {s.desc}
            </p>
            <p className={`${s.class} text-text-main`}>
              The quick brown fox jumps over the lazy dog.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TypographyDocs;
