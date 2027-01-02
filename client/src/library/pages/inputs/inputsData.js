// src/library/pages/inputs/inputsData.js
import { FaKeyboard } from 'react-icons/fa6';

export const inputsData = {
  input: {
    name: 'Input',
    component: 'Input',
    version: 'v1.0.0',
    status: 'Stable',
    icon: FaKeyboard,
    description:
      'Accessible text input with CSS variable theming, variants, sizes, icons, and validation states.',
    longDescription:
      'Input is a fully accessible text input built with inline CSS variables and optional style/class overrides, so it works with Tailwind, plain CSS, Bootstrap, or CSS Modules. It supports labels, helper text, error states, left/right icons, three sizes, and four visual variants.',
    hasPlayground: true,
    defaultProps: {
      label: 'Email address',
      placeholder: 'you@example.com',
      helperText: 'We will never share your email.',
      size: 'md',
      variant: 'default',
      fullWidth: true,
      disabled: false,
      readOnly: false,
      required: false,
      type: 'text',
    },
    api: [
      // ─── Core ───
      { p: 'label', t: 'string', d: 'undefined', de: 'Label rendered above the input.', group: 'Core' },
      { p: 'placeholder', t: 'string', d: 'undefined', de: 'Placeholder text.', group: 'Core' },
      { p: 'helperText', t: 'string', d: 'undefined', de: 'Helper text below the input.', group: 'Core' },
      { p: 'error', t: 'string', d: 'undefined', de: 'Error message. Switches input to invalid state.', group: 'Core' },
      { p: 'value', t: 'string', d: 'undefined', de: 'Controlled value.', group: 'Core' },
      { p: 'defaultValue', t: 'string', d: 'undefined', de: 'Initial uncontrolled value.', group: 'Core' },
      { p: 'onChange', t: '(e) => void', d: 'undefined', de: 'Change handler.', group: 'Core', playground: false },
      { p: 'onFocus', t: '(e) => void', d: 'undefined', de: 'Focus handler.', group: 'Core', playground: false },
      { p: 'onBlur', t: '(e) => void', d: 'undefined', de: 'Blur handler.', group: 'Core', playground: false },
      { p: 'type', t: '"text" | "email" | "password" | "number" | "search" | "tel" | "url"', d: '"text"', de: 'HTML input type.', group: 'Core' },
      { p: 'name', t: 'string', d: 'undefined', de: 'Form field name.', group: 'Core' },
      { p: 'id', t: 'string', d: 'auto', de: 'Custom id (auto-generated if omitted).', group: 'Core', playground: false },
      { p: 'disabled', t: 'boolean', d: 'false', de: 'Disable the input.', group: 'Core' },
      { p: 'readOnly', t: 'boolean', d: 'false', de: 'Make the input read-only.', group: 'Core' },
      { p: 'required', t: 'boolean', d: 'false', de: 'Show required asterisk next to label.', group: 'Core' },
      { p: 'autoComplete', t: 'string', d: 'undefined', de: 'Browser autocomplete hint.', group: 'Core', playground: false },

      // ─── Layout ───
      { p: 'size', t: '"sm" | "md" | "lg"', d: '"md"', de: 'Controls padding and font size.', group: 'Layout' },
      { p: 'fullWidth', t: 'boolean', d: 'false', de: 'Take 100% of container width.', group: 'Layout' },
      { p: 'leftIcon', t: 'ReactNode', d: 'null', de: 'Icon rendered on the left.', group: 'Layout', playground: false },
      { p: 'rightIcon', t: 'ReactNode', d: 'null', de: 'Icon rendered on the right.', group: 'Layout', playground: false },

      // ─── Variant ───
      { p: 'variant', t: '"default" | "filled" | "outline" | "ghost"', d: '"default"', de: 'Visual style of the input.', group: 'Variant' },

      // ─── Surface (CSS variables) ───
      { p: 'inputBg', t: 'string', d: '"#ffffff"', de: 'Input background color.', group: 'Surface' },
      { p: 'inputText', t: 'string', d: '"#1a1a1a"', de: 'Input text color.', group: 'Surface' },
      { p: 'inputBorder', t: 'string', d: '"#e5e5e5"', de: 'Input border color (normal state).', group: 'Surface' },
      { p: 'inputBorderFocus', t: 'string', d: '"#7b2d3e"', de: 'Input border color on focus.', group: 'Surface' },
      { p: 'inputBorderError', t: 'string', d: '"#ef4444"', de: 'Input border color on error.', group: 'Surface' },
      { p: 'inputRadius', t: 'string', d: '"0.875rem"', de: 'Input border radius.', group: 'Surface' },
      { p: 'inputPadding', t: 'string', d: 'size-based', de: 'Input padding override.', group: 'Surface' },
      { p: 'inputFontSize', t: 'string', d: 'size-based', de: 'Input font-size override.', group: 'Surface' },
      { p: 'inputPlaceholderColor', t: 'string', d: '"#a3a3a3"', de: 'Placeholder color.', group: 'Surface' },
      { p: 'labelColor', t: 'string', d: '"#1a1a1a"', de: 'Label color.', group: 'Surface' },
      { p: 'helperColor', t: 'string', d: '"#6b6b6b"', de: 'Helper text color.', group: 'Surface' },
      { p: 'errorColor', t: 'string', d: '"#ef4444"', de: 'Error text/border color.', group: 'Surface' },
      { p: 'ringColor', t: 'string', d: '"rgba(123,45,62,0.12)"', de: 'Focus ring color.', group: 'Surface' },

      // ─── Classes (optional) ───
      { p: 'wrapperClassName', t: 'string', d: '""', de: 'Extra classes for the wrapper.', group: 'Classes' },
      { p: 'labelClassName', t: 'string', d: '""', de: 'Extra classes for the label.', group: 'Classes' },
      { p: 'inputClassName', t: 'string', d: '""', de: 'Extra classes for the input.', group: 'Classes' },
      { p: 'helperClassName', t: 'string', d: '""', de: 'Extra classes for the helper.', group: 'Classes' },
      { p: 'errorClassName', t: 'string', d: '""', de: 'Extra classes for the error.', group: 'Classes' },
      { p: 'leftIconClassName', t: 'string', d: '""', de: 'Extra classes for the left icon.', group: 'Classes' },
      { p: 'rightIconClassName', t: 'string', d: '""', de: 'Extra classes for the right icon.', group: 'Classes' },

      // ─── Style overrides (no Tailwind) ───
      { p: 'wrapperStyle', t: 'CSSProperties', d: 'undefined', de: 'Inline style for the wrapper.', group: 'Style', playground: false },
      { p: 'labelStyle', t: 'CSSProperties', d: 'undefined', de: 'Inline style for the label.', group: 'Style', playground: false },
      { p: 'inputStyle', t: 'CSSProperties', d: 'undefined', de: 'Inline style for the input.', group: 'Style', playground: false },
      { p: 'helperStyle', t: 'CSSProperties', d: 'undefined', de: 'Inline style for the helper.', group: 'Style', playground: false },
      { p: 'errorStyle', t: 'CSSProperties', d: 'undefined', de: 'Inline style for the error.', group: 'Style', playground: false },

      // ─── a11y ───
      { p: 'ariaLabel', t: 'string', d: 'undefined', de: 'ARIA label when no visible label.', group: 'a11y', playground: false },
      { p: 'ariaDescribedBy', t: 'string', d: 'undefined', de: 'ID of description element for a11y.', group: 'a11y', playground: false },
    ],
    variants: [
      { v: 'default', name: 'Default', desc: 'white / subtle border' },
      { v: 'filled', name: 'Filled', desc: 'soft tinted surface' },
      { v: 'outline', name: 'Outline', desc: 'transparent + border' },
      { v: 'ghost', name: 'Ghost', desc: 'borderless' },
    ],
    usageExamples: [
      {
        id: 'tailwind',
        label: 'Tailwind CSS',
        description: 'Use utility classes to override the input.',
        code: `import { Input } from '@alexander_avexly/ui';

export default function TailwindExample() {
  return (
    <Input
      label="Email"
      placeholder="you@example.com"
      inputClassName="bg-white text-neutral-900 border-neutral-200 rounded-2xl"
      wrapperClassName="max-w-md"
    />
  );
}`,
      },
      {
        id: 'css',
        label: 'Plain CSS (inline)',
        description: 'Override everything with inline style props.',
        code: `import { Input } from '@alexander_avexly/ui';

export default function PlainCssExample() {
  return (
    <Input
      label="Email"
      placeholder="you@example.com"
      inputStyle={{
        background: '#ffffff',
        color: '#111111',
        border: '1px solid #e5e5e5',
        borderRadius: '8px',
        padding: '0.6rem 0.85rem',
      }}
      wrapperStyle={{ maxWidth: '28rem' }}
    />
  );
}`,
      },
      {
        id: 'bootstrap',
        label: 'Bootstrap',
        description: 'Use form-control classes.',
        code: `import { Input } from '@alexander_avexly/ui';

export default function BootstrapExample() {
  return (
    <Input
      label="Email"
      placeholder="you@example.com"
      inputClassName="form-control"
      labelClassName="form-label"
    />
  );
}`,
      },
      {
        id: 'css-modules',
        label: 'CSS Modules',
        description: 'Apply your module classes.',
        code: `import { Input } from '@alexander_avexly/ui';
import styles from './Form.module.css';

export default function CssModulesExample() {
  return (
    <Input
      inputClassName={styles.input}
      labelClassName={styles.label}
    />
  );
}`,
      },
    ],
    componentImport: "import { Input } from '@alexander_avexly/ui';",
  },

  // Cuando agregues otro input (PasswordInput, SearchInput, etc.):
  // password: {
  //   name: 'PasswordInput',
  //   component: 'PasswordInput',
  //   ...
  // }
};

export const inputCodeSnippet = `import { Input } from '@alexander_avexly/ui';

export default function Example() {
  return (
    <Input
      label="Email address"
      placeholder="you@example.com"
      helperText="We will never share your email."
      size="md"
      fullWidth
    />
  );
}`;