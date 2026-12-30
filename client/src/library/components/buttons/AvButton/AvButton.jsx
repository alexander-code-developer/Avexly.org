import React, { forwardRef, useState, useCallback } from 'react';
import { BiLoaderAlt } from 'react-icons/bi';
import { FiCheck, FiShoppingCart } from 'react-icons/fi';

/* ────────────────────────────────────────────────────────────
   VARIANTES SEMÁNTICAS
   Cada variante es un conjunto de clases Tailwind con tus tokens.
   Si quieres cambiar el look de TODA la librería, edita aquí.
   ──────────────────────────────────────────────────────────── */
const VARIANTS = {
  /** Fondo blanco, texto vino. CTA suave. */
  base: 'border-transparent bg-bg-surface text-brand-main hover:scale-105 hover:shadow-[0_10px_30px_-12px_rgba(123,45,62,0.4)]',

  /** Vino sólido, texto blanco. CTA principal fuerte. */
  primary: 'border-brand-hover bg-brand-main text-white hover:border-brand-hover hover:bg-brand-hover hover:shadow-[0_10px_30px_-12px_rgba(155,68,88,0.5)]',

  /** Alias de primary (compatibilidad). */
  dark: 'border-brand-hover bg-brand-main text-white hover:border-brand-hover hover:bg-brand-hover hover:shadow-[0_10px_30px_-12px_rgba(155,68,88,0.5)]',

  /** Sin fondo, solo texto + underline animado. */
  ghost: 'relative border-transparent bg-transparent text-text-muted after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:text-text-main hover:after:left-0 hover:after:w-full',

  /** Borde vino, fondo transparente. */
  outline: 'border-border-hover bg-transparent text-text-main hover:border-brand-main hover:bg-brand-main/5 hover:shadow-[0_0_0_3px_rgba(123,45,62,0.08)]',

  /** Glass pastel con blur. */
  glass: 'border-border-main bg-bg-surface/60 text-text-main backdrop-blur-md hover:scale-105 hover:border-border-hover hover:bg-bg-surface/90 hover:backdrop-blur-xl',

  /** Vino con shimmer (efecto scan). */
  scan: 'relative overflow-hidden border-brand-main/30 bg-brand-main text-white before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent hover:shadow-[0_10px_30px_-12px_rgba(123,45,62,0.5)] hover:before:animate-shimmer',

  /** Terminal vino oscuro con acento salvia. */
  terminal: 'border-brand-main/30 bg-[#1A1012] font-mono text-brand-success hover:bg-brand-main/10 hover:text-accent-sage',

  /** Vino con pulso (heartbeat). */
  pulse: 'animate-pulse border-transparent bg-brand-main text-white hover:scale-105 hover:animate-none hover:bg-brand-hover hover:shadow-[0_10px_30px_-12px_rgba(123,45,62,0.5)]',

  /** Glossy vino oscuro. */
  glossy: 'relative overflow-hidden border-brand-main/40 bg-gradient-to-b from-brand-main to-brand-hover text-white after:absolute after:inset-0 after:translate-y-full after:bg-gradient-to-t after:from-white/0 after:via-white/20 after:to-white/0 after:transition-transform after:duration-500 hover:after:translate-y-0',

  /** Terracota (error/peligro). */
  danger: 'border-brand-error/30 bg-transparent text-brand-error hover:bg-brand-error hover:text-white hover:animate-shake',
};

/* ────────────────────────────────────────────────────────────
   TAMAÑOS
   ──────────────────────────────────────────────────────────── */
const SIZES = {
  sm: 'px-4 py-2 text-[10px]',
  md: 'px-6 py-3 text-[12px]',
  lg: 'px-10 py-5 text-[14px]',
  xl: 'px-14 py-7 text-[16px]',
};

/* ────────────────────────────────────────────────────────────
   PALETA RÁPIDA (para prop `color`)
   El dev pasa color="success" y se aplica el color de texto/borde.
   ──────────────────────────────────────────────────────────── */
const COLOR_TOKENS = {
  brand: { text: 'text-brand-main', border: 'border-brand-main/30', bg: 'bg-brand-main' },
  hover: { text: 'text-brand-hover', border: 'border-brand-hover/30', bg: 'bg-brand-hover' },
  success: { text: 'text-brand-success', border: 'border-brand-success/30', bg: 'bg-brand-success' },
  error: { text: 'text-brand-error', border: 'border-brand-error/30', bg: 'bg-brand-error' },
  main: { text: 'text-text-main', border: 'border-border-main', bg: 'bg-bg-surface' },
  muted: { text: 'text-text-muted', border: 'border-border-hover', bg: 'bg-bg-elevated' },
};

/* ────────────────────────────────────────────────────────────
   COMPONENTE
   ──────────────────────────────────────────────────────────── */
const AvButton = forwardRef(
  (
    {
      children,
      onClick,
      onClickAsync,
      variant = 'base',
      /** Atajo de color: 'brand' | 'hover' | 'success' | 'error' | 'main' | 'muted' */
      color = null,
      /** Color hex/rgba custom (sobrescribe `color`) */
      customColor = null,
      gradient = null,
      icon: Icon = null,
      iconPosition = 'left',
      className = '',
      style = {},
      size = 'md',
      fontSize = null,
      fullWidth = false,
      isAnimated = true,
      customAnimation = '',
      customHoverAnimation = '',
      ripple = true,
      isLoading = false,
      loadingText = '',
      isCart = false,
      cartSuccess = false,
      cartDefaultText = 'ADD TO CART',
      cartSuccessText = 'ADDED TO UNIT',
      autoCart = false,
      ...props
    },
    ref
  ) => {
    const [internalLoading, setInternalLoading] = useState(false);
    const [internalCartSuccess, setInternalCartSuccess] = useState(false);
    const [ripples, setRipples] = useState([]);

    const isActuallyLoading = isLoading || internalLoading;
    const isActuallyCartSuccess = cartSuccess || internalCartSuccess;
    const isDisabled = isActuallyLoading || isActuallyCartSuccess || props.disabled;

    /* ─── Click handler ─── */
    const handleClick = useCallback(
      async (e) => {
        if (isDisabled) return;

        if (ripple && isAnimated) {
          const rect = e.currentTarget.getBoundingClientRect();
          const s = Math.max(rect.width, rect.height);
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const id = Date.now();
          setRipples((prev) => [...prev, { x, y, id, size: s }]);
          setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
        }

        if (autoCart && isCart) {
          setInternalLoading(true);
          await new Promise((resolve) => setTimeout(resolve, 800));
          setInternalLoading(false);
          setInternalCartSuccess(true);
          setTimeout(() => setInternalCartSuccess(false), 1500);
          if (onClick) onClick(e);
          return;
        }

        if (onClickAsync) {
          setInternalLoading(true);
          try {
            await onClickAsync(e);
          } finally {
            setInternalLoading(false);
          }
        } else if (onClick) {
          onClick(e);
        }
      },
      [isDisabled, ripple, isAnimated, autoCart, isCart, onClick, onClickAsync]
    );

    /* ─── Resolver color ─── */
    const colorToken = color ? COLOR_TOKENS[color] : null;
    const colorClasses = colorToken
      ? `${colorToken.text} ${colorToken.border}`
      : '';

    const baseClasses = `
      group relative overflow-hidden
      flex items-center justify-center gap-3
      rounded-xl border font-bold uppercase tracking-[0.2em] select-none
      transition-all duration-300 ease-out
      active:scale-[0.98]
      disabled:pointer-events-none disabled:opacity-40
      ${fullWidth ? 'w-full' : 'w-fit'}
      ${SIZES[size] || SIZES.md}
      ${gradient ? gradient : (colorClasses || VARIANTS[variant] || VARIANTS.base)}
      ${customAnimation}
      ${customHoverAnimation}
      ${className}
    `.replace(/\s+/g, ' ').trim();

    const dynamicStyles = {
      ...(fontSize ? { fontSize } : {}),
      ...(customColor ? { borderColor: `${customColor}80`, color: customColor } : {}),
      ...style,
    };

    return (
      <button
        ref={ref}
        type="button"
        onClick={handleClick}
        className={baseClasses}
        style={dynamicStyles}
        disabled={isDisabled}
        aria-busy={isActuallyLoading}
        {...props}
      >
        {/* Ripples */}
        {ripple &&
          isAnimated &&
          ripples.map((r) => (
            <span
              key={r.id}
              className="animate-ripple pointer-events-none absolute z-0 rounded-full bg-white/30"
              style={{
                width: r.size,
                height: r.size,
                top: r.y - r.size / 2,
                left: r.x - r.size / 2,
              }}
            />
          ))}

        {/* Contenido */}
        <span className="pointer-events-none relative z-20 flex items-center justify-center gap-2">
          {isActuallyLoading ? (
            <>
              <BiLoaderAlt className="h-[1.3em] w-[1.3em] animate-spin" />
              <span className="opacity-90">
                {loadingText || (isCart ? 'AGREGANDO...' : 'PROCESSING...')}
              </span>
            </>
          ) : isCart ? (
            isActuallyCartSuccess ? (
              <div className="flex items-center gap-2 text-accent-sage">
                <FiCheck className="h-[1.3em] w-[1.3em] stroke-[3]" />
                <span>{cartSuccessText}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <FiShoppingCart className="h-[1.3em] w-[1.3em] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span>{children || cartDefaultText}</span>
              </div>
            )
          ) : (
            <>
              {Icon && iconPosition === 'left' && (
                <Icon className="h-[1.2em] w-[1.2em] transition-transform duration-300 group-hover:scale-110" />
              )}
              <span>{children}</span>
              {Icon && iconPosition === 'right' && (
                <Icon className="h-[1.2em] w-[1.2em] transition-transform duration-300 group-hover:scale-110" />
              )}
            </>
          )}
        </span>

        {/* Bisel superior sutil */}
        <div className="pointer-events-none absolute left-0 top-0 z-40 h-full w-full border-t border-white/10" />
      </button>
    );
  }
);

AvButton.displayName = 'AvButton';

export default AvButton;