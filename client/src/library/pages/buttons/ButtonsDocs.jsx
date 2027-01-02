import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { FaMousePointer, FaArrowRight } from 'react-icons/fa';
import { buttonsData } from '@/library/pages/buttons/buttonsData';

const ButtonsDocs = () => {
  const buttons = Object.entries(buttonsData).map(([slug, data]) => ({
    slug,
    ...data,
  }));

  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.search]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-16 text-text-main antialiased">
      <header className="space-y-4 border-b border-border-main pb-10">
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-brand-main/20 bg-brand-main/10 p-2 shadow-[0_10px_30px_-15px_rgba(123,45,62,0.3)]">
            <FaMousePointer className="h-3.5 w-3.5 text-brand-main" />
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-brand-main">
            Components · Buttons
          </span>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-text-main md:text-6xl">
          Buttons
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-text-muted md:text-base">
          Action components built with purposeful micro-interactions. Select a
          button to explore its documentation, interactive playground, and API
          specifications.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {buttons.map((btn) => {
          const Icon = btn.icon;
          const isSoon = btn.status === 'Soon';

          return (
            <Link
              key={btn.slug}
              to={`/library/buttons/${btn.slug}`}
              className={`group relative flex flex-col justify-between rounded-2xl border border-border-main bg-bg-surface p-6 transition-all duration-300 ${
                isSoon
                  ? 'opacity-60 hover:opacity-80'
                  : 'hover:-translate-y-1 hover:border-brand-main/40 hover:shadow-[0_20px_50px_-25px_rgba(123,45,62,0.3)]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-brand-main/20 bg-brand-main/10 p-2.5 text-brand-main">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-bold tracking-tight text-text-main">
                    {btn.name}
                  </h2>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                    isSoon
                      ? 'bg-bg-elevated text-text-subtle'
                      : 'bg-brand-success/15 text-brand-success'
                  }`}
                >
                  {btn.status}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-text-muted">
                {btn.description}
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-main">
                View documentation
                <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
};

export default ButtonsDocs;