import React from 'react';
import { FaCheck, FaTerminal, FaLock } from "react-icons/fa";

const StepPreviewVisual = ({ activeStepIndex, workflowData }) => {
  const current = workflowData[activeStepIndex] || workflowData[0];

  const previewContents = {
    0: (
      <div className="space-y-3 font-mono text-xs">
        <div className="flex items-center gap-2 border-b border-border-main pb-2 text-text-muted">
          <span className="text-text-subtle">Secure Requirements Channel</span>
        </div>
        <div className="space-y-2 rounded-xl border border-brand-main/20 bg-bg-elevated p-3 text-text-muted">
          <p className="font-semibold text-brand-main">Business Objectives Defined</p>
          <p>Technology Stack Specification</p>
          <p>Time & Key Deliverables Estimation</p>
        </div>
      </div>
    ),
    1: (
      <div className="space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between rounded-xl border border-brand-main/30 bg-bg-elevated p-3">
          <div className="flex items-center gap-2">
            <FaLock className="text-brand-main" />
            <span className="font-bold text-brand-main">Digital Contract Signed</span>
          </div>
          <span className="rounded border border-brand-main/30 bg-brand-main/10 px-2 py-0.5 text-[10px] text-brand-main">
            ENCRYPTED
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="rounded-lg border border-border-main bg-bg-surface p-2.5 text-text-muted">
            <span className="block text-text-subtle">Contract Type</span>
            <strong className="text-text-main">Custom Agreement</strong>
          </div>
          <div className="rounded-lg border border-border-main bg-bg-surface p-2.5 text-text-muted">
            <span className="block text-text-subtle">Written Warranty</span>
            <strong className="text-brand-success">Support Included</strong>
          </div>
        </div>
      </div>
    ),
    2: (
      <div className="space-y-3 font-mono text-xs">
        <div className="rounded-xl border border-accent-mauve/50 bg-accent-mauve/15 p-3">
          <div className="mb-2 flex justify-between text-text-muted">
            <span>Figma Prototype / Wireframe</span>
            <span className="font-bold text-brand-hover">98% Approval</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-border-main">
            <div className="h-full w-[98%] bg-gradient-to-r from-brand-main to-accent-mauve" />
          </div>
        </div>
        <div className="flex gap-2 text-[10px]">
          <span className="rounded-lg border border-accent-mauve/40 bg-accent-mauve/20 px-2.5 py-1 text-brand-hover">
            Design System
          </span>
          <span className="rounded-lg border border-brand-main/20 bg-brand-main/10 px-2.5 py-1 text-brand-main">
            Reusable Components
          </span>
        </div>
      </div>
    ),
    3: (
      <div className="space-y-2 rounded-xl border border-border-main bg-bg-elevated p-3.5 font-mono text-xs text-text-muted">
        <div className="flex items-center gap-2 border-b border-border-main pb-1.5 text-[10px] text-text-subtle">
          <FaTerminal className="text-brand-main" />
          <span>build.log - System Build Success</span>
        </div>
        <p className="text-brand-success">[PASS] Unit tests (42/42 passed)</p>
        <p className="text-brand-success">[PASS] Security audit scanned</p>
        <p className="text-brand-hover">Build time: 1.24s (Optimized Bundle)</p>
      </div>
    ),
    4: (
      <div className="space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between rounded-xl border border-brand-main/30 bg-gradient-to-r from-brand-main/15 to-accent-mauve/15 p-3">
          <div>
            <span className="block font-bold text-brand-main">SYSTEM LIVE</span>
            <span className="text-[10px] text-text-muted">SSL Active • Global CDN Fast</span>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-text-main">
              100<span className="text-xs text-brand-main">%</span>
            </span>
            <span className="block text-[9px] text-text-muted">Uptime</span>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-brand-main/25 bg-bg-surface/90 p-6 shadow-[0_20px_60px_-30px_rgba(123,45,62,0.3)] md:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#F0E4E1_1px,transparent_1px),linear-gradient(to_bottom,#F0E4E1_1px,transparent_1px)] bg-[size:16px_16px] opacity-30"
      />

      <div className="relative z-10 flex h-full flex-col justify-between space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-main/25 bg-brand-main/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-brand-main">
            <FaCheck className="text-brand-main" /> {current.badge}
          </span>
          <h3 className="mb-1 mt-3 text-2xl font-bold text-text-main">
            {current.previewTitle}
          </h3>
          <p className="text-xs leading-relaxed text-text-muted md:text-sm">
            {current.previewTagline}
          </p>
        </div>

        <div className="relative">
          {previewContents[activeStepIndex] || previewContents[0]}
        </div>
      </div>
    </div>
  );
};

export default StepPreviewVisual;