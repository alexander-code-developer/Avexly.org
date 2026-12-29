import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowLeft, LuSearch } from "react-icons/lu";
import { FaHome } from "react-icons/fa";

const NotFound = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [errorCode, setErrorCode] = useState('404');

  useEffect(() => {
    const interval = setInterval(() => {
      setErrorCode((prev) => {
        if (prev === '404') return '4⨀4';
        if (prev === '4⨀4') return '4Ø4';
        if (prev === '4Ø4') return '404';
        return '404';
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative overflow-hidden bg-bg-base p-10 selection:bg-brand-main/20">

      {/* Grid decorativa pastel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#F0E4E1_1px,transparent_1px),linear-gradient(to_bottom,#F0E4E1_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] md:bg-[size:4rem_4rem]" />

      {/* Orbes animados que siguen el mouse */}
      <div
        className="absolute h-[500px] w-[500px] rounded-full bg-brand-main/15 blur-[120px] transition-all duration-1000 ease-out"
        style={{
          left: `${mousePosition.x * 0.02}px`,
          top: `${mousePosition.y * 0.02}px`,
        }}
      />
      <div
        className="absolute h-[300px] w-[300px] rounded-full bg-accent-mauve/25 blur-[100px] transition-all duration-1000 ease-out"
        style={{
          right: `${mousePosition.x * 0.01}px`,
          bottom: `${mousePosition.y * 0.01}px`,
        }}
      />

      {/* Partículas flotantes */}
      <div className="pointer-events-none absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 animate-float rounded-full bg-brand-main/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="mx-auto max-w-4xl text-center">

          {/* 404 animado */}
          <div className="relative mb-8 md:mb-12">
            <div className="select-none text-[120px] font-black leading-none tracking-tighter sm:text-[180px] md:text-[280px] lg:text-[350px]">
              <span className="animate-pulse bg-gradient-to-r from-brand-main via-brand-hover to-accent-mauve bg-clip-text text-transparent">
                {errorCode}
              </span>
            </div>

            {/* Capas de glitch */}
            <div className="pointer-events-none absolute inset-0 opacity-20">
              <div className="animate-glitch-1 text-[120px] font-black leading-none tracking-tighter text-brand-main sm:text-[180px] md:text-[280px] lg:text-[350px]">
                404
              </div>
              <div className="animate-glitch-2 absolute left-0 top-0 text-[120px] font-black leading-none tracking-tighter text-accent-mauve sm:text-[180px] md:text-[280px] lg:text-[350px]">
                404
              </div>
            </div>
          </div>

          {/* Badge de estado */}
          <div className="mb-6 flex items-center justify-center gap-2 md:mb-8">
            <div className="rounded-full border border-brand-error/30 bg-brand-error/5 px-3 py-1">
              <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-brand-error" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-error md:text-xs">
                Error {errorCode} | Resource Not Found
              </span>
            </div>
          </div>

          {/* Mensaje principal */}
          <h1 className="mb-4 text-3xl font-black tracking-tighter text-text-main sm:text-5xl md:mb-6 md:text-7xl">
            Lost in the
            <span className="bg-gradient-to-r from-brand-main to-accent-mauve bg-clip-text text-transparent">
              {' '}Void
            </span>
          </h1>

          <p className="mx-auto mb-6 max-w-xl text-sm font-light text-text-muted md:mb-8 md:text-base lg:text-lg">
            The page you're looking for has been deleted, moved, or never existed.
            But don't worry, we can guide you back to known space.
          </p>

          {/* Sugerencias */}
          <div className="mx-auto mb-8 grid max-w-md grid-cols-1 gap-3 sm:grid-cols-2 md:mb-12">
            <div className="rounded-lg border border-border-main bg-bg-surface px-4 py-2">
              <span className="font-mono text-xs text-brand-main">/projects</span>
              <p className="mt-1 text-[10px] text-text-subtle">Explore our work</p>
            </div>
            <div className="rounded-lg border border-border-main bg-bg-surface px-4 py-2">
              <span className="font-mono text-xs text-brand-main">/about</span>
              <p className="mt-1 text-[10px] text-text-subtle">Learn about us</p>
            </div>
            <div className="rounded-lg border border-border-main bg-bg-surface px-4 py-2">
              <span className="font-mono text-xs text-brand-main">/contact</span>
              <p className="mt-1 text-[10px] text-text-subtle">Get in touch</p>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row md:gap-6">
            <Link
              to="/"
              className="group relative flex items-center gap-2 rounded-2xl bg-brand-main px-8 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-hover hover:shadow-[0_0_40px_-10px_rgba(123,45,62,0.5)] active:scale-95 md:px-10 md:py-4 md:text-xs"
            >
              <FaHome className="h-4 w-4 transition-transform group-hover:scale-110" />
              Return Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted transition-all duration-300 hover:text-text-main md:text-xs"
            >
              <LuArrowLeft className="h-4 w-4 text-brand-main transition-transform group-hover:-translate-x-2 md:h-5 md:w-5" />
              Go Back
            </button>
          </div>

          {/* Hint de búsqueda */}
          <div className="mt-8 border-t border-border-main pt-6 md:mt-12 md:pt-8">
            <div className="flex items-center justify-center gap-2 text-text-subtle">
              <LuSearch className="h-4 w-4" />
              <span className="font-mono text-[10px] md:text-xs">
                Try searching for what you need or check the URL for typos
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.5; }
        }
        @keyframes glitch1 {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
        }
        @keyframes glitch2 {
          0%, 100% { transform: translate(0); opacity: 0.3; }
          20% { transform: translate(2px, -2px); opacity: 0.5; }
          40% { transform: translate(2px, 2px); opacity: 0.3; }
          60% { transform: translate(-2px, -2px); opacity: 0.5; }
          80% { transform: translate(-2px, 2px); opacity: 0.3; }
        }
        .animate-float { animation: float linear infinite; }
        .animate-glitch-1 { animation: glitch1 0.3s infinite; }
        .animate-glitch-2 { animation: glitch2 0.3s infinite; }
      `}</style>
    </div>
  );
};

export default NotFound;