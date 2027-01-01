import { FaWindowMaximize } from 'react-icons/fa6';

export const modalsData = {
  modal: {
    name: 'Modal',
    version: 'v1.0.0',
    status: 'Stable',
    icon: FaWindowMaximize,
    component: 'Modal',
    componentImport: `import { Modal } from '@alexander_avexly/ui';`,
    description:
      'Accessible dialog rendered via React Portal. Closes on Escape or backdrop click, locks body scroll, and supports multiple sizes.',
    longDescription:
      'The Modal component provides a fully accessible dialog experience built on React Portal, ensuring it escapes any stacking context or overflow-hidden parent. It includes focus management, Escape key handling, body scroll locking, and multiple size presets for responsive layouts.',
    hasPlayground: true,
    defaultProps: {
      title: 'Confirm Action',
      subtitle: 'Avexly UI',
      size: 'md',
      children: 'This is the modal content.',
    },
    api: [
      { p: 'isOpen', t: 'boolean', d: 'false', de: 'Controls whether the modal is visible or hidden.' },
      { p: 'onClose', t: '() => void', d: 'required', de: 'Callback fired on backdrop click, close button, or Escape.' },
      { p: 'title', t: 'string', d: 'undefined', de: 'Main heading displayed in the modal header.' },
      { p: 'subtitle', t: 'string', d: 'undefined', de: 'Small uppercase label below the title.' },
      { p: 'size', t: "'sm' | 'md' | 'lg' | 'xl'", d: "'md'", de: 'Controls the maximum width of the modal panel.' },
      { p: 'footer', t: 'ReactNode', d: 'undefined', de: 'Optional content rendered in the modal footer.' },
      { p: 'children', t: 'ReactNode', d: 'required', de: 'Main content of the modal body.' },
    ],
  },

  // Aquí agregas futuros modales sin tocar la página de docs:
  // confirm: { ... },
  // drawer: { ... },
  // toast: { ... },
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