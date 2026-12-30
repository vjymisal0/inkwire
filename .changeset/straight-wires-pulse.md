---
"inkwire": patch
---

Show the pulses on straight wires.

- `CircuitBoard`, `CircuitPattern` and `CircuitTrace` drew no pulse on a wire that is exactly horizontal or vertical, because the browser hides an element whose glow filter is sized from a box with no height or width.
- The boxes of a `CircuitBoard` no longer fade once when it appears for visitors who prefer reduced motion.
