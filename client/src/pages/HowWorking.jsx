import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaComments,
  FaFileContract,
  FaDraftingCompass,
  FaCode,
  FaRocket,
  FaShieldAlt,
  FaArrowRight,
  FaCheck,
  FaGlobe,
  FaServer,
} from "react-icons/fa";
import data from "../data/howWorking.json";
import GlassCard from "../components/ui/GlassCard";
import GlassCardInteractive from "../components/ui/GlassCardInteractive";
import StepPreviewVisual from "../components/ui/StepPreviewVisual";

const HowWorking = () => {
  const { header, intro, workflow, requirements, cta } = data;
  const [activeStep, setActiveStep] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (isHovering) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflow.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [workflow.length, isHovering]);

  const stepIcons = [
    FaComments,
    FaFileContract,
    FaDraftingCompass,
    FaCode,
    FaGlobe,
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-bg-base px-4 pt-20 lg:pt-24">
      {/* Background Elements pastel */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(123,45,62,0.04)_0%,_transparent_70%)]" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #F0E4E1 1px, transparent 1px), radial-gradient(circle at 80% 70%, #F0E4E1 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-4xl space-y-4 text-center md:mb-16">
          <h2 className="flex items-center justify-center gap-4 text-[9px] font-black uppercase tracking-[0.4em] text-brand-main/80 md:text-[10px]">
            <span className="h-[1px] w-8 bg-brand-main/30" />
            {header.subtitle}
            <span className="h-[1px] w-8 bg-brand-main/30" />
          </h2>

          <h1 className="text-4xl font-black tracking-tighter text-text-main md:text-7xl">
            {header.title_main}{" "}
            <span className="bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve bg-clip-text text-transparent">
              {header.title_highlight}
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm text-text-muted md:text-base">
            {intro.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              "Software",
              "Infrastructure",
              "Domains & DNS",
              "Networks",
              "Support",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border-main bg-bg-elevated px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          <div className="flex items-center justify-center gap-3">
            {workflow.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className={`relative transition-all duration-700 ${
                  index === activeStep
                    ? "h-1.5 w-12 rounded-full bg-gradient-to-r from-brand-main to-accent-mauve shadow-[0_0_20px_-5px_rgba(123,45,62,0.4)]"
                    : "h-2 w-2 rounded-full bg-border-hover hover:h-1.5 hover:w-6 hover:bg-brand-main/40"
                }`}
                aria-label={`Go to step ${index + 1}`}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {workflow.map((item, index) => {
              const Icon = stepIcons[index] || FaCode;
              const isActive = activeStep === index;

              return (
                <GlassCardInteractive
                  key={index}
                  active={isActive}
                  onClick={() => {
                    setActiveStep(index);
                    setIsHovering(true);
                    setTimeout(() => setIsHovering(false), 3000);
                  }}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="group cursor-pointer p-5 transition-all duration-700"
                >
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`relative mb-4 transition-all duration-700 ${
                        isActive ? "scale-110" : "group-hover:scale-105"
                      }`}
                    >
                      <div
                        className={`rounded-2xl p-3.5 transition-all duration-700 ${
                          isActive
                            ? "bg-gradient-to-br from-brand-main to-brand-hover text-white shadow-[0_0_30px_-10px_rgba(123,45,62,0.5)]"
                            : "bg-bg-elevated text-brand-main group-hover:bg-brand-main/10 group-hover:text-brand-hover"
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      {isActive && (
                        <div className="absolute -inset-1 animate-pulse rounded-2xl bg-brand-main/20 blur-xl" />
                      )}
                    </div>

                    <span
                      className={`mb-1 font-mono text-[10px] font-bold tracking-widest transition-colors duration-700 ${
                        isActive
                          ? "text-brand-main"
                          : "text-text-subtle group-hover:text-text-muted"
                      }`}
                    >
                      STEP {item.step}
                    </span>

                    <h4
                      className={`mb-1.5 text-sm font-bold transition-colors duration-700 ${
                        isActive
                          ? "text-text-main"
                          : "text-text-muted group-hover:text-text-main"
                      }`}
                    >
                      {item.title}
                    </h4>

                    <p className="line-clamp-2 text-[11px] leading-relaxed text-text-muted">
                      {item.description}
                    </p>

                    <div
                      className={`mt-3 flex items-center gap-1.5 font-mono text-[9px] tracking-wider transition-all duration-700 ${
                        isActive
                          ? "text-brand-main opacity-100"
                          : "text-text-subtle opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <span className="h-1 w-1 rounded-full bg-brand-main" />
                      {isActive ? "CURRENT" : "SELECT"}
                    </div>
                  </div>
                </GlassCardInteractive>
              );
            })}
          </div>

          <div className="mt-8">
            <StepPreviewVisual
              activeStepIndex={activeStep}
              workflowData={workflow}
            />
          </div>
        </div>
        <div className="mt-20">
          <GlassCard className="border-brand-main/15 p-8 md:p-12">
            <div className="mb-10 flex items-center gap-4">
              <div className="rounded-2xl border border-brand-main/20 bg-gradient-to-br from-brand-main/10 to-accent-mauve/10 p-4">
                <FaShieldAlt className="text-brand-main" size={28} />
              </div>
              <div>
                <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-main">
                  COMMITMENT
                </span>
                <h3 className="text-2xl font-black text-text-main md:text-3xl">
                  {requirements.title}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {requirements.items.map((req, i) => (
                <div
                  key={i}
                  className="group rounded-2xl border border-border-main bg-bg-elevated p-5 transition-all duration-500 hover:border-brand-main/40"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-lg bg-brand-main/10 p-1.5 text-brand-main transition-transform duration-500 group-hover:scale-110">
                      <FaCheck size={12} />
                    </div>
                    <p className="text-sm leading-relaxed text-text-muted">
                      {req}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-border-main pt-6 text-[10px] font-mono uppercase tracking-widest text-text-subtle">
              <span className="inline-flex items-center gap-1.5">
                <FaServer className="h-3 w-3 text-brand-main" /> Cloud / VPS /
                On-premise
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaGlobe className="h-3 w-3 text-brand-main" /> Domains & DNS
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaShieldAlt className="h-3 w-3 text-brand-main" /> NDA &
                Contracts
              </span>
            </div>
          </GlassCard>
        </div>

        <div className="mt-20">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-brand-main/20 bg-gradient-to-r from-brand-main/10 via-bg-surface to-accent-mauve/10 p-10 md:p-14">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(123,45,62,0.05)_0%,_transparent_70%)]" />
            <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-accent-rose/30 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent-mauve/25 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center justify-between gap-8 md:flex-row">
              <div className="space-y-3 text-center md:text-left">
                <h4 className="text-3xl font-black tracking-tight text-text-main md:text-4xl">
                  {cta.title}
                </h4>
                <p className="max-w-lg text-base text-text-muted">
                  {cta.subtitle}
                </p>
              </div>

              <Link
                to="/contact"
                className="group relative flex items-center gap-3 overflow-hidden whitespace-nowrap rounded-2xl bg-brand-main px-8 py-4 text-base font-bold text-white transition-all duration-500 hover:scale-105 hover:bg-brand-hover hover:shadow-[0_0_40px_-10px_rgba(123,45,62,0.5)] active:scale-95"
              >
                <span className="relative z-10">{cta.button}</span>
                <FaArrowRight className="relative z-10 text-sm transition-transform duration-500 group-hover:translate-x-1.5" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-hover to-accent-mauve opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWorking;
