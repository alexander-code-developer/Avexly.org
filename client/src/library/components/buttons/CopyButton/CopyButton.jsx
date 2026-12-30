import React, { forwardRef, useState } from 'react';
import { FiCopy, FiCheck } from 'react-icons/fi';
import AvButton from '../AvButton';

/**
 * Botón de copiar al portapapeles con feedback visual.
 *
 * Hereda todas las props de AvButton (variant, size, fullWidth, isAnimated,
 * ripple, customColor, fontSize, gradient, icon, etc.).
 *
 * @example
 * <CopyButton text="npm install @alexander_avexly/ui" />
 */
const CopyButton = forwardRef(
  (
    {
      text = '',
      label = 'Copiar',
      copiedLabel = 'Copiado',
      duration = 2000,
      variant = 'ghost',
      size = 'md',
      icon: CustomIcon = null,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async (e) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), duration);
      } catch (err) {
        console.error('No se pudo copiar al portapapeles:', err);
      }

      /* Si el padre pasó un onClick, también se ejecuta */
      if (onClick) onClick(e);
    };

    const Icon = CustomIcon || (copied ? FiCheck : FiCopy);

    return (
      <AvButton
        ref={ref}
        variant={variant}
        size={size}
        icon={Icon}
        iconPosition="left"
        onClick={handleCopy}
        {...props}
      >
        {copied ? copiedLabel : (children || label)}
      </AvButton>
    );
  }
);

CopyButton.displayName = 'CopyButton';

export default CopyButton;