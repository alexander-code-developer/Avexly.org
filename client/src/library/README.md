# @alexander_avexly/ui

> **Avexly UI** — React components crafted with a wine & pastel design system.  
> Minimalist, accessible, production-ready, and built for real-world problem solvers.

[![npm version](https://img.shields.io/npm/v/@alexander_avexly/ui?color=7B2D3E)](https://www.npmjs.com/package/@alexander_avexly/ui)
[![npm downloads](https://img.shields.io/npm/dm/@alexander_avexly/ui?color=9B4458)](https://www.npmjs.com/package/@alexander_avexly/ui)
[![license](https://img.shields.io/npm/l/@alexander_avexly/ui?color=8FA68E)](https://github.com/alexander-code-developer/Avexly.org/blob/main/LICENSE)

---

## Philosophy

Avexly UI is not just a component library — it's the **design system behind the Avexly ecosystem**:

-  **Wine & pastel palette** (`#7B2D3E` primary, warm creams, sage accents)
-  **Minimalist & accessible** by default
-  **Small, typed, and production-ready**
-  **Composable** — every component is a wrapper of a solid base
-  **End-to-end mindset** — built by a Systems Engineer who cares about software, infrastructure, domains, and delivery

---

## Installation

```bash
npm install @alexander_avexly/ui
# or
yarn add @alexander_avexly/ui
# or
pnpm add @alexander_avexly/ui
```

### Peer dependencies

```bash
npm install react react-dom framer-motion react-icons
```

> Requires **React 18+**, **framer-motion ^12**, and **react-icons ^5**.

---

## Tailwind CSS setup

Avexly UI is styled with **Tailwind CSS v4**. In your app's main CSS file:

```css
@import "tailwindcss";

/* Make Tailwind scan the library's compiled classes */
@source "../node_modules/@alexander_avexly/ui/dist";
```

Then import the library's CSS once in your entry file:

```jsx
import '@alexander_avexly/ui/style.css';
```

### Design tokens (optional override)

The package ships with the wine/pastel tokens. If you want to reuse them in your own app, add this to your `@theme`:

```css
@theme {
  --color-bg-base: #FDF8F6;
  --color-bg-surface: #FFFFFF;
  --color-bg-elevated: #F7EFEC;

  --color-text-main: #2B1B1E;
  --color-text-muted: #7A6A6D;
  --color-text-subtle: #B8A8AB;

  --color-border-main: #F0E4E1;
  --color-border-hover: #D9B8BC;

  --color-brand-main: #7B2D3E;
  --color-brand-hover: #9B4458;
  --color-brand-success: #8FA68E;
  --color-brand-error: #C77B6B;

  --color-accent-rose: #E8C4C9;
  --color-accent-sage: #C9D6C4;
  --color-accent-cream: #F3E6D8;
  --color-accent-mauve: #D4B8C0;
}
```

---

##  Components

### `AvButton`

A kinetic, high-fidelity button with 10 visual variants, ripple feedback, async loading states, and a built-in cart mode.

```jsx
import { AvButton } from '@alexander_avexly/ui';

export default function Example() {
  return (
    <>
      <AvButton variant="primary">Start Project</AvButton>
      <AvButton size="lg" variant="scan">Execute Command</AvButton>
      <AvButton icon="{FiCpu}" variant="ghost">Config</AvButton>
    </>
  );
}
```

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` | `"Execute Command"` | Button label. |
| `variant` | `"base" \| "primary" \| "dark" \| "ghost" \| "outline" \| "glass" \| "scan" \| "terminal" \| "pulse" \| "glossy" \| "danger"` | `"base"` | Visual style & micro-interactions. |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Padding & font scale. |
| `fullWidth` | `boolean` | `false` | Occupy 100% of container. |
| `isAnimated` | `boolean` | `true` | Enables ripple & hover animations. |
| `ripple` | `boolean` | `true` | Click ripple effect. |
| `customColor` | `string` | `null` | Hex/RGBA override for border & text. |
| `fontSize` | `string` | `null` | Explicit font-size override. |
| `gradient` | `string` | `null` | Tailwind gradient classes (`from-brand-main to-accent-mauve`). |
| `icon` | `Component` | `null` | Icon from `react-icons`. |
| `iconPosition` | `"left" \| "right"` | `"left"` | Icon placement. |
| `isLoading` | `boolean` | `false` | Manual loading state. |
| `loadingText` | `string` | `""` | Label while loading. |
| `onClickAsync` | `() => Promise<any>` | `null` | Async handler with automatic loading state. |
| `isCart` | `boolean` | `false` | Cart mode (add to cart). |
| `autoCart` | `boolean` | `false` | Cart mode with automatic success flow. |
| `cartSuccess` | `boolean` | `false` | Manual cart success state. |
| `cartDefaultText` | `string` | `"ADD TO CART"` | Default cart label. |
| `cartSuccessText` | `string` | `"ADDED TO UNIT"` | Success cart label. |

---

### `CopyButton`

A clipboard-copy button with visual feedback. Built as a wrapper of `AvButton`, so it inherits every variant, size, and animation.

```jsx
import { CopyButton } from '@alexander_avexly/ui';

<CopyButton copiedLabel="Copied!" label="Copy command" text="npm install @alexander_avexly/ui" variant="primary"/>
```

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | `""` | Text copied to the clipboard. |
| `label` | `string` | `"Copiar"` | Visible label before copying. |
| `copiedLabel` | `string` | `"Copiado"` | Visible label after copying. |
| `duration` | `number` | `2000` | How long the "copied" state lasts (ms). |
| `variant` | `AvButton` variant | `"ghost"` | Inherited visual variant. |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Button size. |
| `icon` | `Component` | `null` | Optional custom icon. |
| `...props` | — | — | Forwarded to `AvButton` (`fullWidth`, `ripple`, `gradient`, etc.). |

---

##  Project Structure

```text
src/library/
├── components/
│   ├── buttons/
│   │   ├── AvButton/
│   │   │   ├── AvButton.jsx
│   │   │   └── index.js
│   │   ├── CopyButton/
│   │   │   ├── CopyButton.jsx
│   │   │   └── index.js
│   │   └── index.js
│   ├── data-display/
│   │   ├── CodeBlock/
│   │   └── TerminalConsole/
│   └── ...
├── pages/                  # Documentation site (/library/*)
│   ├── buttons/
│   │   ├── ButtonsDocs.jsx
│   │   ├── ButtonDocs.jsx
│   │   └── buttonsData.js
│   ├── LibraryHome.jsx
│   └── ...
├── layout/                 # Docs layout (sidebar, footer, etc.)
├── styles/
│   └── index.css           # Wine/pastel tokens + keyframes
├── index.js                # npm entry point
├── package.json
└── ../../vite.library.config.js
```

---

##  Local Development

```bash
# 1. Install dependencies (from client/)
npm install

# 2. Build the library
cd src/library
npm run build

# 3. Preview docs
npm run dev
```

The docs are served at `/library` inside your portfolio app.

---

##  Publishing

```bash
cd src/library

# 1. Build
npm run build

# 2. Bump version
npm version patch --no-git-tag-version

# 3. Publish
npm publish --access public
```

> Note: npm may take a few minutes to validate the package (`Validating` status) before marking it as `latest`.

---

##  Design Tokens

| Token | Value | Usage |
|---|---|---|
| `--color-bg-base` | `#FDF8F6` | Page background |
| `--color-bg-surface` | `#FFFFFF` | Cards |
| `--color-bg-elevated` | `#F7EFEC` | Inputs, hover surfaces |
| `--color-text-main` | `#2B1B1E` | Primary text |
| `--color-text-muted` | `#7A6A6D` | Secondary text |
| `--color-text-subtle` | `#B8A8AB` | Captions |
| `--color-border-main` | `#F0E4E1` | Default borders |
| `--color-border-hover` | `#D9B8BC` | Hover borders |
| `--color-brand-main` | `#7B2D3E` | Primary wine |
| `--color-brand-hover` | `#9B4458` | Wine hover |
| `--color-brand-success` | `#8FA68E` | Success |
| `--color-brand-error` | `#C77B6B` | Error |
| `--color-accent-rose` | `#E8C4C9` | Pastel rose |
| `--color-accent-sage` | `#C9D6C4` | Pastel sage |
| `--color-accent-cream` | `#F3E6D8` | Pastel cream |
| `--color-accent-mauve` | `#D4B8C0` | Pastel mauve |

---

## 📄 License

MIT © [Jesus Alexander Martinez Rivera](https://github.com/alexander-code-developer/Avexly.org/blob/main/LICENSE)

---

## 🔗 Creator links

- **NPM:** https://www.npmjs.com/package/@alexander_avexly/ui
- **GitHub:** https://github.com/alexander-code-developer
- **Portfolio:** https://avexly.org
- **LinkedIn:** https://linkedin.com/in/jesus-alexander-martinez-rivera-avexly