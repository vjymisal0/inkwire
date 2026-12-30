---
"inkwire": patch
---

Fix components that ignored reduced motion, dropped props or crashed on empty data.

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
