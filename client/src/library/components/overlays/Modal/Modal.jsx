import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LuX } from "react-icons/lu";

const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  size = "md",
  children,
  footer,
  // ─── Overrides visuales (CSS vars) ───
  panelBg,
  panelText,
  panelBorder,
  panelRadius,
  panelShadow,
  backdropBg,
  backdropBlur,
  zIndex,
  maxHeight,
  padding,
  headerPadding,
  bodyPadding,
  footerPadding,
  footerBg,
  titleSize,
  subtitleColor,
  closeBtnBg,
  closeBtnBorder,
  closeBtnColor,
  closeBtnHoverBg,
  closeBtnHoverBorder,
  closeBtnHoverColor,
  // ─── Clases opcionales (Tailwind, CSS modules, etc.) ───
  panelClassName = "",
  backdropClassName = "",
  headerClassName = "",
  bodyClassName = "",
  footerClassName = "",
  overlayClassName = "",
  titleClassName = "",
  subtitleClassName = "",
  closeButtonClassName = "",
  // ─── Style inline opcional (sin Tailwind) ───
  overlayStyle,
  backdropStyle,
  panelStyle,
  headerStyle,
  bodyStyle,
  footerStyle,
  titleStyle,
  subtitleStyle,
  closeButtonStyle,
  // ─── Comportamiento ───
  closeOnBackdrop = true,
  closeOnEsc = true,
  lockScroll = true,
  autoFocus = true,
  focusDelay = 50,
  showCloseButton = true,
  closeLabel = "Close modal",
  closeIcon: CloseIcon = LuX,
  closeIconClassName = "h-4 w-4",
  // ─── Animación ───
  transitionDuration = 0.2,
  panelInitial = { opacity: 0, scale: 0.96 },
  panelAnimate = { opacity: 1, scale: 1 },
  panelExit = { opacity: 0, scale: 0.96 },
  panelTransitionEase = "easeOut",
  // ─── Portal / a11y ───
  portalTarget = null,
  ariaLabelledBy,
}) => {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, closeOnEsc]);

  useEffect(() => {
    if (!isOpen || !lockScroll) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen, lockScroll]);

  useEffect(() => {
    if (isOpen && autoFocus) {
      const t = setTimeout(() => panelRef.current?.focus(), focusDelay);
      return () => clearTimeout(t);
    }
  }, [isOpen, autoFocus, focusDelay]);

  const sizeMap = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-3xl",
    xl: "max-w-5xl",
    "2xl": "max-w-7xl",
    full: "max-w-full",
  };

  const labelledBy = ariaLabelledBy || (title ? "modal-title" : undefined);

  // Variables CSS inline (solo se aplican si el dev pasa la prop)
  const rootStyle = {
    ...(zIndex !== undefined && { "--av-modal-z": zIndex }),
    ...(maxHeight !== undefined && { "--av-modal-max-h": maxHeight }),
    ...(padding !== undefined && { "--av-modal-pad": padding }),
    ...(headerPadding !== undefined && { "--av-modal-header-pad": headerPadding }),
    ...(bodyPadding !== undefined && { "--av-modal-body-pad": bodyPadding }),
    ...(footerPadding !== undefined && { "--av-modal-footer-pad": footerPadding }),
    ...(footerBg !== undefined && { "--av-modal-footer-bg": footerBg }),
    ...(panelBg !== undefined && { "--av-modal-bg": panelBg }),
    ...(panelText !== undefined && { "--av-modal-text": panelText }),
    ...(panelBorder !== undefined && { "--av-modal-border": panelBorder }),
    ...(panelRadius !== undefined && { "--av-modal-radius": panelRadius }),
    ...(panelShadow !== undefined && { "--av-modal-shadow": panelShadow }),
    ...(backdropBg !== undefined && { "--av-modal-backdrop": backdropBg }),
    ...(backdropBlur !== undefined && { "--av-modal-blur": backdropBlur }),
    ...(titleSize !== undefined && { "--av-modal-title-size": titleSize }),
    ...(subtitleColor !== undefined && { "--av-modal-subtitle-color": subtitleColor }),
    ...(closeBtnBg !== undefined && { "--av-modal-close-bg": closeBtnBg }),
    ...(closeBtnBorder !== undefined && { "--av-modal-close-border": closeBtnBorder }),
    ...(closeBtnColor !== undefined && { "--av-modal-close-color": closeBtnColor }),
    ...(closeBtnHoverBg !== undefined && { "--av-modal-close-hover-bg": closeBtnHoverBg }),
    ...(closeBtnHoverBorder !== undefined && { "--av-modal-close-hover-border": closeBtnHoverBorder }),
    ...(closeBtnHoverColor !== undefined && { "--av-modal-close-hover-color": closeBtnHoverColor }),
  };

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={`fixed inset-0 flex items-center justify-center p-[var(--av-modal-pad,1rem)] sm:p-[var(--av-modal-pad,1.5rem)] ${overlayClassName}`}
          style={{ zIndex: "var(--av-modal-z, 9999)", ...rootStyle, ...overlayStyle }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: transitionDuration }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
        >
          {/* Backdrop */}
          <motion.div
            className={`absolute inset-0 ${backdropClassName}`}
            style={{
              backgroundColor: "var(--av-modal-backdrop, rgba(0,0,0,0.6))",
              backdropFilter: "blur(var(--av-modal-blur, 4px))",
              WebkitBackdropFilter: "blur(var(--av-modal-blur, 4px))",
              ...backdropStyle,
            }}
            onClick={closeOnBackdrop ? onClose : undefined}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={panelInitial}
            animate={panelAnimate}
            exit={panelExit}
            transition={{ duration: transitionDuration, ease: panelTransitionEase }}
            className={`relative z-10 flex w-full flex-col overflow-hidden outline-none ${sizeMap[size] || sizeMap.md} ${panelClassName}`}
            style={{
              maxHeight: "var(--av-modal-max-h, 90vh)",
              backgroundColor: "var(--av-modal-bg, #ffffff)",
              color: "var(--av-modal-text, #1a1a1a)",
              border: "1px solid var(--av-modal-border, #e5e5e5)",
              borderRadius: "var(--av-modal-radius, 1rem)",
              boxShadow:
                "var(--av-modal-shadow, 0 30px 80px -30px rgba(123,45,62,0.45))",
              ...panelStyle,
            }}
          >
            {/* Header */}
            {(title || subtitle || showCloseButton) && (
              <div
                className={`flex items-start justify-between gap-4 ${headerClassName}`}
                style={{
                  padding: "var(--av-modal-header-pad, 1.25rem 1.5rem)",
                  borderBottom: "1px solid var(--av-modal-border, #e5e5e5)",
                  ...headerStyle,
                }}
              >
                <div className="min-w-0">
                  {title && (
                    <h2
                      id="modal-title"
                      className={titleClassName}
                      style={{
                        fontSize: "var(--av-modal-title-size, 1.125rem)",
                        fontWeight: 900,
                        letterSpacing: "-0.02em",
                        margin: 0,
                        ...titleStyle,
                      }}
                    >
                      {title}
                    </h2>
                  )}
                  {subtitle && (
                    <p
                      className={subtitleClassName}
                      style={{
                        marginTop: "0.25rem",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                        textTransform: "uppercase",
                        letterSpacing: "0.2em",
                        color: "var(--av-modal-subtitle-color, #7b2d3e)",
                        ...subtitleStyle,
                      }}
                    >
                      {subtitle}
                    </p>
                  )}
                </div>

                {showCloseButton && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={closeLabel}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all active:scale-95 ${closeButtonClassName}`}
                    style={{
                      backgroundColor: "var(--av-modal-close-bg, transparent)",
                      border: "1px solid var(--av-modal-close-border, #e5e5e5)",
                      color: "var(--av-modal-close-color, #6b6b6b)",
                      ...closeButtonStyle,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "var(--av-modal-close-hover-bg, rgba(0,0,0,0.03))";
                      e.currentTarget.style.borderColor =
                        "var(--av-modal-close-hover-border, #d4d4d4)";
                      e.currentTarget.style.color =
                        "var(--av-modal-close-hover-color, #1a1a1a)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "var(--av-modal-close-bg, transparent)";
                      e.currentTarget.style.borderColor =
                        "var(--av-modal-close-border, #e5e5e5)";
                      e.currentTarget.style.color =
                        "var(--av-modal-close-color, #6b6b6b)";
                    }}
                  >
                    <CloseIcon className={closeIconClassName} />
                  </button>
                )}
              </div>
            )}

            {/* Body */}
            <div
              className={`flex-1 overflow-y-auto ${bodyClassName}`}
              style={{
                padding: "var(--av-modal-body-pad, 1.5rem)",
                ...bodyStyle,
              }}
            >
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div
                className={`flex flex-col-reverse gap-3 sm:flex-row sm:justify-end ${footerClassName}`}
                style={{
                  padding: "var(--av-modal-footer-pad, 1rem 1.5rem)",
                  borderTop: "1px solid var(--av-modal-border, #e5e5e5)",
                  backgroundColor:
                    "var(--av-modal-footer-bg, rgba(0,0,0,0.03))",
                  ...footerStyle,
                }}
              >
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return null;
  const target = portalTarget || document.body;
  return createPortal(modalContent, target);
};

export default Modal;