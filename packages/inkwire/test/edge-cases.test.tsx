import { act, render } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { CircuitBoard, CircuitNode, CircuitTrace, NumberTicker, Sparkline, StepPlayer, Terminal, TiltCard } from "../src";

beforeAll(() => {
  window.matchMedia ??= ((query: string) => ({
    matches: false, media: query, onchange: null,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  globalThis.IntersectionObserver = class {
    constructor(private cb: IntersectionObserverCallback) {}
    observe() { this.cb([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver); }
    disconnect() {} unobserve() {} takeRecords() { return []; }
  } as unknown as typeof IntersectionObserver;
});
afterEach(() => {
  vi.useRealTimers();
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.className = "";
});

const nodes = [{ id: "a", x: 40, y: 40, label: "VM", status: "active" as const }];

describe("style props are merged, not dropped", () => {
  it("TiltCard keeps the caller's style", () => {
    const { container } = render(<TiltCard style={{ padding: 12 }}>card</TiltCard>);
    expect((container.firstElementChild as HTMLElement).style.padding).toBe("12px");
  });

  it("CircuitBoard keeps its size when given a style", () => {
    const { container } = render(<CircuitBoard nodes={nodes} connections={[]} width={260} height={100} style={{ margin: 8 }} />);
    const board = container.firstElementChild as HTMLElement;
    expect([board.style.width, board.style.height, board.style.margin]).toEqual(["260px", "100px", "8px"]);
  });
});

describe("StepPlayer", () => {
  it("renders with no steps", () => {
    const { getByText } = render(<StepPlayer name="Deploy" steps={[]} />);
    expect(getByText("step 0/0")).toBeTruthy();
  });

  it("survives a list that gets shorter than the current step", () => {
    const step = (label: string) => ({ label, detail: `${label} detail` });
    const { getByText, rerender } = render(<StepPlayer name="Deploy" steps={[step("a"), step("b"), step("c")]} />);
    act(() => getByText("c").click());
    rerender(<StepPlayer name="Deploy" steps={[step("a")]} />);
    expect(getByText("step 1/1")).toBeTruthy();
  });
});

describe("Sparkline", () => {
  it("draws nothing for an empty series", () => {
    const { container } = render(<Sparkline data={[]} />);
    for (const path of container.querySelectorAll("path")) expect(path.getAttribute("d")).toMatch(/^M/);
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it("accepts a very long series", () => {
    const data = Array.from({ length: 200_000 }, (_, i) => i % 100);
    expect(() => render(<Sparkline data={data} />)).not.toThrow();
  });
});

describe("NumberTicker", () => {
  const settle = () => act(() => new Promise<void>((done) => setTimeout(done, 120)));

  it("keeps showing the value when only the suffix changes", async () => {
    const { container, rerender } = render(<NumberTicker value={50} duration={0.02} suffix="%" locale="en-US" />);
    await settle();
    expect(container.textContent).toBe("50%");
    rerender(<NumberTicker value={50} duration={0.02} suffix=" pt" locale="en-US" />);
    await settle();
    expect(container.textContent).toBe("50 pt");
  });

  it("keeps showing the value when `from` changes", async () => {
    const { container, rerender } = render(<NumberTicker value={50} duration={0.02} locale="en-US" />);
    await settle();
    rerender(<NumberTicker value={50} from={10} duration={0.02} locale="en-US" />);
    await settle();
    expect(container.textContent).toBe("50");
  });
});

describe("Terminal", () => {
  it("keeps typing while its parent re-renders", () => {
    vi.useFakeTimers();
    const { container, rerender } = render(<Terminal typeSpeed={35} lines={["npm test"]} />);
    for (let i = 0; i < 40; i++) {
      act(() => { vi.advanceTimersByTime(20); });
      rerender(<Terminal typeSpeed={35} lines={["npm test"]} />);
    }
    expect(container.textContent).toContain("npm test");
  });
});

describe("Circuit components", () => {
  const glow = (container: HTMLElement) =>
    [...container.querySelectorAll<HTMLElement>("div")].map((el) => el.style.boxShadow).filter(Boolean);

  it("CircuitBoard gives active nodes a valid glow", () => {
    const { container } = render(<CircuitBoard nodes={nodes} connections={[]} />);
    expect(glow(container)).toHaveLength(1);
  });

  it("sizes the pulse filter from the drawing, so straight wires keep their pulse", () => {
    const { container } = render(<><CircuitBoard nodes={nodes} connections={[]} /><CircuitTrace path="M0 20 H200" /></>);
    expect([...container.querySelectorAll("filter")].map((f) => f.getAttribute("filterUnits"))).toEqual(["userSpaceOnUse", "userSpaceOnUse"]);
  });

  it("CircuitNode glows with its default colour", () => {
    const { container } = render(<CircuitNode status="active">x</CircuitNode>);
    expect(glow(container)).toHaveLength(1);
  });

  it("CircuitBoard follows data-theme as well as the dark class", () => {
    const label = () => render(<CircuitBoard nodes={nodes} connections={[]} />).getByText("VM").style.color;
    const light = label();
    document.body.innerHTML = "";
    document.documentElement.className = "dark";
    const dark = label();
    document.body.innerHTML = "";
    document.documentElement.className = "";
    document.documentElement.setAttribute("data-theme", "dark");
    expect(dark).not.toBe(light);
    expect(label()).toBe(dark);
  });
});
