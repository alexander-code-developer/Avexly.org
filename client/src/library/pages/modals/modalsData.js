import { FaWindowMaximize } from 'react-icons/fa6';

export const modalsData = {
  modal: {
    name: 'Modal',
    version: 'v2.0.0',
    status: 'Stable',
    icon: FaWindowMaximize,
    component: 'Modal',
    componentImport: `import { Modal } from '@alexander_avexly/ui';`,
    description:
      'Accessible dialog rendered via React Portal. Fully customizable via inline CSS variables — no external CSS or Tailwind required.',
    longDescription:
      'The Modal component provides a fully accessible dialog experience built on React Portal, escaping any stacking context or overflow-hidden parent. Every visual aspect can be overridden via props or CSS variables without requiring Tailwind or an external stylesheet.',
    hasPlayground: true,
    defaultProps: {
      title: 'Confirm Action',
      subtitle: 'Avexly UI',
      size: 'md',
      children: 'This is the modal content.',
    },
    api: [
      // Core
      { p: 'isOpen', t: 'boolean', d: 'false', de: 'Controls whether the modal is visible or hidden.', group: 'Core', playground: false },
      { p: 'onClose', t: '() => void', d: 'required', de: 'Callback fired on backdrop click, close button, or Escape.', group: 'Core', playground: false },
      { p: 'title', t: 'string', d: 'undefined', de: 'Main heading displayed in the modal header.', group: 'Core' },
      { p: 'subtitle', t: 'string', d: 'undefined', de: 'Small uppercase label below the title.', group: 'Core' },
      { p: 'children', t: 'ReactNode', d: 'required', de: 'Main content of the modal body.', group: 'Core' },
      { p: 'footer', t: 'ReactNode', d: 'undefined', de: 'Optional content rendered in the modal footer.', group: 'Core', playground: false },

      // Layout
      { p: 'size', t: '"sm" | "md" | "lg" | "xl" | "2xl" | "full"', d: '"md"', de: 'Maximum width of the modal panel.', group: 'Layout' },
      { p: 'maxHeight', t: 'string', d: '"90vh"', de: 'Maximum height of the panel (CSS value).', group: 'Layout' },
      { p: 'padding', t: 'string', d: '"1rem 1.5rem"', de: 'Outer overlay padding.', group: 'Layout' },
      { p: 'headerPadding', t: 'string', d: '"1.25rem 1.5rem"', de: 'Header padding.', group: 'Layout' },
      { p: 'bodyPadding', t: 'string', d: '"1.5rem"', de: 'Body padding.', group: 'Layout' },
      { p: 'footerPadding', t: 'string', d: '"1rem 1.5rem"', de: 'Footer padding.', group: 'Layout' },

      // Surface
      { p: 'panelBg', t: 'string', d: '"#ffffff"', de: 'Panel background color (any CSS color).', group: 'Surface' },
      { p: 'panelText', t: 'string', d: '"#1a1a1a"', de: 'Panel text color.', group: 'Surface' },
      { p: 'panelBorder', t: 'string', d: '"#e5e5e5"', de: 'Panel border color.', group: 'Surface' },
      { p: 'panelRadius', t: 'string', d: '"1rem"', de: 'Panel border radius.', group: 'Surface' },
      { p: 'panelShadow', t: 'string', d: '"0 30px 80px -30px rgba(123,45,62,0.45)"', de: 'Panel box-shadow.', group: 'Surface' },

      // Backdrop
      { p: 'backdropBg', t: 'string', d: '"rgba(0,0,0,0.6)"', de: 'Backdrop background color.', group: 'Backdrop' },
      { p: 'backdropBlur', t: 'string', d: '"4px"', de: 'Backdrop blur radius.', group: 'Backdrop' },
      { p: 'closeOnBackdrop', t: 'boolean', d: 'true', de: 'Close when clicking outside the panel.', group: 'Backdrop' },

      // Header
      { p: 'showCloseButton', t: 'boolean', d: 'true', de: 'Show/hide the close button.', group: 'Header' },
      { p: 'titleSize', t: 'string', d: '"1.125rem"', de: 'Title font size.', group: 'Header' },
      { p: 'subtitleColor', t: 'string', d: '"#7b2d3e"', de: 'Subtitle color.', group: 'Header' },
      { p: 'closeBtnBg', t: 'string', d: '"transparent"', de: 'Close button background.', group: 'Header' },
      { p: 'closeBtnBorder', t: 'string', d: '"#e5e5e5"', de: 'Close button border color.', group: 'Header' },
      { p: 'closeBtnColor', t: 'string', d: '"#6b6b6b"', de: 'Close button icon color.', group: 'Header' },
      { p: 'closeBtnHoverBg', t: 'string', d: '"rgba(0,0,0,0.03)"', de: 'Close button hover background.', group: 'Header' },
      { p: 'closeBtnHoverBorder', t: 'string', d: '"#d4d4d4"', de: 'Close button hover border.', group: 'Header' },
      { p: 'closeBtnHoverColor', t: 'string', d: '"#1a1a1a"', de: 'Close button hover icon color.', group: 'Header' },

      // Footer
      { p: 'footerBg', t: 'string', d: '"rgba(0,0,0,0.03)"', de: 'Footer background color.', group: 'Footer' },

      // Overlay
      { p: 'zIndex', t: 'number', d: '9999', de: 'Z-index of the overlay.', group: 'Overlay' },

      // Behavior
      { p: 'closeOnEsc', t: 'boolean', d: 'true', de: 'Close on Escape key.', group: 'Behavior' },
      { p: 'lockScroll', t: 'boolean', d: 'true', de: 'Lock body scroll while open.', group: 'Behavior' },
      { p: 'autoFocus', t: 'boolean', d: 'true', de: 'Focus panel on open.', group: 'Behavior' },
      { p: 'focusDelay', t: 'number', d: '50', de: 'Delay before focusing (ms).', group: 'Behavior' },

      // Animation
      { p: 'transitionDuration', t: 'number', d: '0.2', de: 'Animation duration (seconds).', group: 'Animation' },

      // Portal
      { p: 'portalTarget', t: 'HTMLElement | null', d: 'null', de: 'Custom portal target.', group: 'Portal', playground: false },
      { p: 'ariaLabelledBy', t: 'string', d: 'undefined', de: 'Custom aria-labelledby ID.', group: 'Portal', playground: false },

      // Classes
      { p: 'panelClassName', t: 'string', d: '""', de: 'Extra classes for the panel (Tailwind / CSS modules optional).', group: 'Classes' },
      { p: 'backdropClassName', t: 'string', d: '""', de: 'Extra classes for the backdrop.', group: 'Classes' },
      { p: 'overlayClassName', t: 'string', d: '""', de: 'Extra classes for the overlay.', group: 'Classes' },
      { p: 'headerClassName', t: 'string', d: '""', de: 'Extra classes for the header.', group: 'Classes' },
      { p: 'bodyClassName', t: 'string', d: '""', de: 'Extra classes for the body.', group: 'Classes' },
      { p: 'footerClassName', t: 'string', d: '""', de: 'Extra classes for the footer.', group: 'Classes' },
    ],

    usageExamples: [
      {
        id: 'tailwind',
        label: 'Tailwind CSS',
        description: 'Use utility classes to override the layout or surface.',
        code: `import { useState } from 'react';
import { Modal } from '@alexander_avexly/ui';

export default function TailwindExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Confirm Action"
        subtitle="Avexly UI"
        panelClassName="bg-white text-neutral-900 rounded-2xl"
        backdropClassName="bg-black/60 backdrop-blur-sm"
        footer={
          <button
            onClick={() => setOpen(false)}
            className="rounded-lg bg-brand-main px-5 py-2 text-sm font-bold text-white"
          >
            Close
          </button>
        }
      >
        <p>This is the modal content.</p>
      </Modal>
    </>
  );
}`,
      },
      {
        id: 'css',
        label: 'Plain CSS (inline)',
        description: 'Override everything with inline style props — no Tailwind required.',
        code: `import { useState } from 'react';
import { Modal } from '@alexander_avexly/ui';

export default function PlainCssExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Confirm Action"
        subtitle="Avexly UI"
        panelStyle={{
          background: '#ffffff',
          color: '#111111',
          borderRadius: '12px',
          boxShadow: '0 20px 60px rgba(0,0,0,.4)',
        }}
        headerStyle={{
          padding: '1rem 1.5rem',
          borderBottom: '1px solid #e5e5e5',
        }}
        bodyStyle={{ padding: '1.5rem', overflowY: 'auto', flex: 1 }}
        footerStyle={{
          padding: '1rem 1.5rem',
          borderTop: '1px solid #e5e5e5',
        }}
        backdropStyle={{ background: 'rgba(0,0,0,.7)' }}
        footer={
          <button
            onClick={() => setOpen(false)}
            style={{
              background: '#7b2d3e',
              color: '#fff',
              borderRadius: '8px',
              padding: '0.5rem 1rem',
              fontWeight: 700,
            }}
          >
            Close
          </button>
        }
      >
        <p>This is the modal content.</p>
      </Modal>
    </>
  );
}`,
      },
      {
        id: 'bootstrap',
        label: 'Bootstrap',
        description: 'Reuse Bootstrap classes for panel, body, and footer.',
        code: `import { useState } from 'react';
import { Modal } from '@alexander_avexly/ui';

export default function BootstrapExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="btn btn-primary" onClick={() => setOpen(true)}>
        Open Modal
      </button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Confirm Action"
        subtitle="Avexly UI"
        panelClassName="card border-0 shadow-lg"
        headerClassName="card-header border-0"
        bodyClassName="card-body"
        footerClassName="card-footer bg-transparent border-0"
        footer={
          <button
            className="btn btn-secondary"
            onClick={() => setOpen(false)}
          >
            Close
          </button>
        }
      >
        <p className="card-text">This is the modal content.</p>
      </Modal>
    </>
  );
}`,
      },
      {
        id: 'css-modules',
        label: 'CSS Modules',
        description: 'Apply your own module classes to the panel or backdrop.',
        code: `import { useState } from 'react';
import { Modal } from '@alexander_avexly/ui';
import styles from './ModalTheme.module.css';

export default function CssModulesExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Confirm Action"
        subtitle="Avexly UI"
        panelClassName={styles.panel}
        backdropClassName={styles.backdrop}
        footer={
          <button className={styles.close} onClick={() => setOpen(false)}>
            Close
          </button>
        }
      >
        <p>This is the modal content.</p>
      </Modal>
    </>
  );
}`,
      },
    ],
  },

  // Ejemplo de cómo agregar futuros overlays sin tocar ModalDocs.jsx:
  // confirm: {
  //   name: 'ConfirmModal',
  //   version: 'v1.0.0',
  //   status: 'Stable',
  //   icon: FaCircleCheck,
  //   component: 'ConfirmModal',
  //   componentImport: `import { ConfirmModal } from '@alexander_avexly/ui';`,
  //   description: '...',
  //   longDescription: '...',
  //   hasPlayground: true,
  //   defaultProps: { ... },
  //   api: [ ... ],
  //   usageExamples: [ ... ],
  // },
};

export const modalCodeSnippet = `import { useState } from 'react';
import { Modal } from '@alexander_avexly/ui';

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Confirm Action"
        subtitle="Avexly UI"
        size="md"
        panelBg="#111827"
        panelText="#ffffff"
        panelRadius="8px"
        backdropBg="rgba(0,0,0,0.8)"
        footer={
          <button
            onClick={() => setOpen(false)}
            className="rounded-xl bg-brand-main px-5 py-2 text-sm font-bold text-white"
          >
            Close
          </button>
        }
      >
        <p>This is the modal content.</p>
      </Modal>
    </>
  );
}`;