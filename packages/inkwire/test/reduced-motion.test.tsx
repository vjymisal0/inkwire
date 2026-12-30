import { render } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { CircuitBoard, CircuitNode, CircuitPattern, CircuitTrace, Sparkline } from "../src";

// framer-motion reads this query once per page, so these tests have their own file.
beforeAll(() => {
  window.matchMedia = ((query: string) => ({
    matches: query.includes("prefers-reduced-motion"), media: query, onchange: null,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});

const pulses = (container: HTMLElement) => container.querySelectorAll("path[filter]").length;

describe("with prefers-reduced-motion", () => {
  it("CircuitPattern draws its traces without moving pulses", () => {
    const { container } = render(<CircuitPattern pattern="network" />);
    expect(container.querySelectorAll("path")).toHaveLength(4);
    expect(pulses(container)).toBe(0);
  });

  it("CircuitBoard shows its nodes at once", () => {
    const { getByText } = render(<CircuitBoard nodes={[{ id: "a", x: 40, y: 40, label: "VM", status: "active" }]} connections={[]} />);
    const node = getByText("VM").parentElement!;
    expect(node.style.opacity).not.toBe("0");
    expect(node.style.transform).not.toContain("scale(0)");
  });

  it("CircuitTrace has no moving pulse", () => {
    expect(pulses(render(<CircuitTrace path="M0 0 H100" />).container)).toBe(0);
  });

  it("Sparkline renders the same elements as on the server, so hydration keeps the page", () => {
    expect(render(<Sparkline data={[1, 2]} />).container.querySelectorAll("circle")).toHaveLength(2);
  });

  it("CircuitNode still renders its children", () => {
    expect(render(<CircuitNode status="processing">cpu</CircuitNode>).getByText("cpu")).toBeTruthy();
  });
});
