import React, { useEffect, useState, useMemo } from 'react';

const SplashScreen = ({ onFinished }) => {
  const [text, setText] = useState('');
  const [fadeOut, setFadeOut] = useState(false);

  const currentYear = new Date().getFullYear();

  const fullText = `Avexly — Alexander Rivera | Portfolio & UI/UX Library ${currentYear}`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
        setTimeout(() => setFadeOut(true), 1200);
        setTimeout(() => onFinished(), 2000);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onFinished]);

  const progress = useMemo(
    () => Math.min((text.length / fullText.length) * 100, 100),
    [text, fullText.length]
  );

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-bg-base px-6 text-text-main transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
      style={{
        opacity: fadeOut ? 0 : 1,
        filter: fadeOut ? 'blur(10px)' : 'none',
        transform: fadeOut ? 'scale(1.05)' : 'scale(1)',
      }}
    >
      {/* Grid pastel sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#F0E4E1_1px,transparent_1px),linear-gradient(to_bottom,#F0E4E1_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      {/* Orbes pastel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-accent-rose/30 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-accent-mauve/25 blur-[120px]"
      />

      {/* Contenido */}
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-6 text-center">
        {/* Texto con cursor */}
        <h1
          className="splash-cursor m-0 inline-block max-w-full break-words border-r-2 border-brand-main pr-2 text-sm font-light leading-relaxed tracking-[0.08em] text-text-main sm:text-base md:text-2xl md:pr-3 lg:text-3xl"
          aria-label={fullText}
        >
          {text}
        </h1>

        {/* Barra de progreso */}
        <div
          aria-hidden="true"
          className="h-1 w-40 overflow-hidden rounded-full bg-bg-elevated sm:w-56"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

  
    </div>
  );
};

export default SplashScreen;