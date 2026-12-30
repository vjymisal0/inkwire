# inkwire

## 0.1.8

### Patch Changes

- 4945d0c: Show the pulses on straight wires.
  
  - `CircuitBoard`, `CircuitPattern` and `CircuitTrace` drew no pulse on a wire that is exactly horizontal or vertical, because the browser hides an element whose glow filter is sized from a box with no height or width.
  - The boxes of a `CircuitBoard` no longer fade once when it appears for visitors who prefer reduced motion.

## 0.1.7

### Patch Changes

- 1d22c4a: Fix components that ignored reduced motion, dropped props or crashed on empty data.
  
  - `CircuitBoard`, `CircuitPattern`, `CircuitNode` and `CircuitTrace` now respect `prefers-reduced-motion`: no moving pulses, no looping glow.
  - Server-rendered pages with a `Sparkline` no longer fail to hydrate for visitors who prefer reduced motion. `Reveal` and `UptimeBar` no longer animate for them on such pages.
  - Circuit components follow `data-theme="dark"` and a `.dark` class on any ancestor, as the README says. Before, only `.dark` on `html` or `body` worked.
  - The glow of active and error circuit nodes is drawn. Its colour was invalid CSS unless you passed a six-digit hex `glowColor`.
  - `TiltCard` keeps the `style` you pass, and `CircuitBoard` keeps its width and height when you pass a `style`.
  - `StepPlayer` no longer crashes with no steps, or when the list gets shorter than the current step.
  - `Sparkline` draws nothing for an empty series instead of an invalid path, and accepts very long series.
  - `NumberTicker` keeps showing `value` when `from` changes after it has counted.
  - `Terminal` keeps typing when its parent re-renders often.
  - The README no longer says that the stylesheet cannot affect the rest of your app: it contains Tailwind utility classes, in cascade layers.

## 0.1.6

### Patch Changes

- 2895273: Ship CHANGELOG.md in the npm package.

## 0.1.5

### Patch Changes

- 1ca08ec: Set the npm `author` field to Vijay Misal (https://github.com/vjymisal0).

## 0.1.4

### Patch Changes

- 9098990: Add Buy Me a Coffee as a second funding option.

## 0.1.3

### Patch Changes

- 15dfe80: Add a GitHub Sponsors link to the package metadata and README.

## 0.1.2

### Patch Changes

- 33e48ef: Fix TypeScript types for CommonJS consumers: `require` now resolves `dist/index.d.cts` instead of the ESM declarations. Also expose `./package.json` in the exports map.

## 0.1.1

### Patch Changes

- 1740e4a: Verified compatibility with framer-motion 14 (now used for development and tests) and declared supported Node.js versions in `engines`.
