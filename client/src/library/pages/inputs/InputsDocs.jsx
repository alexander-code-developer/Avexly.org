import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { FaKeyboard, FaArrowRight } from 'react-icons/fa6';
import { inputsData } from './inputsData';
import { useScrollToTop } from '@/hooks/ui/useScrollToTop';

const InputsDocs = () => {
  useScrollToTop();

  const inputs = Object.entries(inputsData).map(([slug, data]) => ({
    slug,
    ...data,
  }));

  return (
    <div className="mx-auto w-full max-w-6xl space-y-16 text-text-main antialiased">
      <header className="space-y-4 border-b border-border-main pb-10">
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-brand-main/20 bg-brand-main/10 p-2 shadow-[0_10px_30px_-15px_rgba(123,45,62,0.3)]">
            <FaKeyboard className="h-3.5 w-3.5 text-brand-main" />
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-brand-main">
            Category · Inputs
          </span>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-text-main md:text-6xl">
          Inputs
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-text-muted md:text-base">
          Accessible text fields with CSS-variable theming. Choose an input to
          see its playground, API specs, and usage examples.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {inputs.map((item) => {
          const Icon = item.icon;
          const isSoon = item.status === 'Soon';

          return (
            <Link
              key={item.slug}
              to={`/library/inputs/${item.slug}`}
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
                    {item.name}
                  </h2>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                    isSoon
                      ? 'bg-bg-elevated text-text-subtle'
                      : 'bg-brand-success/15 text-brand-success'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-text-muted">
                {item.description}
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

export default InputsDocs;