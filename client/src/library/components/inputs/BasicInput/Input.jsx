import { forwardRef, useId, useState } from "react";

const Input = forwardRef(
  (
    {
      // Core
      label,
      helperText,
      error,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      placeholder,
      type = "text",
      name,
      id,
      disabled = false,
      readOnly = false,
      required = false,
      autoComplete,

      // Layout
      size = "md",
      fullWidth = false,
      leftIcon = null,
      rightIcon = null,

      // Variante visual
      variant = "default",

      // CSS variables (sobrescribibles sin Tailwind)
      inputBg,
      inputText,
      inputBorder,
      inputBorderFocus,
      inputBorderError,
      inputRadius,
      inputPadding,
      inputFontSize,
      inputPlaceholderColor,
      labelColor,
      helperColor,
      errorColor,
      ringColor,

      // Clases opcionales (Tailwind, Bootstrap, CSS Modules)
      wrapperClassName = "",
      labelClassName = "",
      inputClassName = "",
      helperClassName = "",
      errorClassName = "",
      leftIconClassName = "",
      rightIconClassName = "",

      // Style inline opcional (sin Tailwind)
      wrapperStyle,
      labelStyle,
      inputStyle,
      helperStyle,
      errorStyle,

      // a11y
      ariaLabel,
      ariaDescribedBy,
      ...rest
    },
    ref
  ) => {
    const autoId = useId();
    const inputId = id || `av-input-${autoId}`;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    const [focused, setFocused] = useState(false);

    const hasError = !!error;

    // Tamaños con padding generoso para que el texto no choque con el borde
    const sizeMap = {
      sm: { padding: "0.5625rem 0.875rem", fontSize: "0.8125rem" },
      md: { padding: "0.75rem 1.125rem", fontSize: "0.875rem" },
      lg: { padding: "0.9375rem 1.375rem", fontSize: "1rem" },
    };
    const sizeStyle = sizeMap[size] || sizeMap.md;

    // Separar vertical / horizontal del padding base
    const [paddingY, paddingX] = sizeStyle.padding.split(" ");

    // Variantes visuales
    const variantStyle = (() => {
      switch (variant) {
        case "filled":
          return {
            backgroundColor: "var(--av-input-bg, rgba(0,0,0,0.04))",
            border: "1px solid transparent",
          };
        case "outline":
          return {
            backgroundColor: "var(--av-input-bg, transparent)",
            border: "1px solid var(--av-input-border, #e5e5e5)",
          };
        case "ghost":
          return {
            backgroundColor: "var(--av-input-bg, transparent)",
            border: "1px solid transparent",
          };
        case "default":
        default:
          return {
            backgroundColor: "var(--av-input-bg, #ffffff)",
            border: "1px solid var(--av-input-border, #e5e5e5)",
          };
      }
    })();

    const computedBorderColor = hasError
      ? "var(--av-input-border-error, #ef4444)"
      : focused
      ? "var(--av-input-border-focus, #7b2d3e)"
      : "var(--av-input-border, #e5e5e5)";

    const computedRing = focused
      ? `0 0 0 4px var(--av-input-ring, rgba(123,45,62,0.12))`
      : "none";

    const describedBy =
      ariaDescribedBy ||
      (hasError ? errorId : helperText ? helperId : undefined);

    return (
      <div
        className={`flex flex-col gap-2 ${fullWidth ? "w-full" : "w-auto"} ${wrapperClassName}`}
        style={wrapperStyle}
      >
        {label && (
          <label
            htmlFor={inputId}
            className={`px-1 text-[11px] font-bold uppercase tracking-[0.14em] ${labelClassName}`}
            style={{
              color: "var(--av-input-label-color, #1a1a1a)",
              ...labelStyle,
            }}
          >
            {label}
            {required && (
              <span style={{ color: "var(--av-input-error-color, #ef4444)" }}> *</span>
            )}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span
              className={`pointer-events-none absolute left-4 flex items-center ${leftIconClassName}`}
              style={{ color: "var(--av-input-placeholder, #a3a3a3)" }}
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            name={name}
            type={type}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            autoComplete={autoComplete}
            aria-label={ariaLabel}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            className={`w-full outline-none transition-all duration-200 placeholder:text-text-subtle disabled:cursor-not-allowed disabled:opacity-50 ${inputClassName}`}
            style={{
              ...variantStyle,
              borderColor: computedBorderColor,
              borderRadius: "var(--av-input-radius, 0.875rem)",
              // ✅ Longhands explícitos: fallback de un solo valor, nunca undefined
              paddingTop: `var(--av-input-padding-top, ${paddingY})`,
              paddingBottom: `var(--av-input-padding-bottom, ${paddingY})`,
              paddingLeft: leftIcon
                ? "2.75rem"
                : `var(--av-input-padding-left, ${paddingX})`,
              paddingRight: rightIcon
                ? "2.75rem"
                : `var(--av-input-padding-right, ${paddingX})`,
              fontSize: `var(--av-input-font-size, ${sizeStyle.fontSize})`,
              lineHeight: 1.4,
              color: "var(--av-input-text, #1a1a1a)",
              boxShadow: computedRing,
              ...inputStyle,
            }}
            {...rest}
          />

          {rightIcon && (
            <span
              className={`pointer-events-none absolute right-4 flex items-center ${rightIconClassName}`}
              style={{ color: "var(--av-input-placeholder, #a3a3a3)" }}
              aria-hidden="true"
            >
              {rightIcon}
            </span>
          )}
        </div>

        {hasError && (
          <p
            id={errorId}
            role="alert"
            className={`px-1 text-xs font-medium ${errorClassName}`}
            style={{
              color: "var(--av-input-error-color, #ef4444)",
              ...errorStyle,
            }}
          >
            {error}
          </p>
        )}

        {!hasError && helperText && (
          <p
            id={helperId}
            className={`px-1 text-xs ${helperClassName}`}
            style={{
              color: "var(--av-input-helper-color, #6b6b6b)",
              ...helperStyle,
            }}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;