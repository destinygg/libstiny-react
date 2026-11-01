import { act, render, screen } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { createToastManager, ToastProvider } from "./toast";

// Wait for the enter transition to finish before measuring.
const settle = () => new Promise((resolve) => setTimeout(resolve, 600));

const centerY = (element: Element) => {
  const { top, height } = element.getBoundingClientRect();
  return top + height / 2;
};

let manager = createToastManager();

async function show(...toasts: Parameters<typeof manager.add>[0][]) {
  manager = createToastManager();
  render(<ToastProvider toastManager={manager} />);
  for (const toast of toasts) {
    act(() => {
      manager.add(toast);
    });
  }
  await settle();
}

describe("Toast", () => {
  it("sits in the bottom-right corner", async () => {
    await show({ title: "Saved" });
    const toast = screen.getByRole("dialog").getBoundingClientRect();
    // 1rem from the edges on small screens, 2rem from 40rem up.
    const inset = matchMedia("(min-width: 40rem)").matches ? 32 : 16;
    expect(window.innerWidth - toast.right).toBe(inset);
    expect(window.innerHeight - toast.bottom).toBe(inset);
  });

  it("centers the close button and spinner on the title's first line", async () => {
    await show({
      title: "Uploading",
      description: "A long description that wraps onto a second line or more.",
      type: "loading",
    });
    const toast = screen.getByRole("dialog");
    const title = centerY(screen.getByText("Uploading"));
    expect(centerY(toast.querySelector("svg.animate-spin")!)).toBe(title);
    await userEvent.hover(toast);
    expect(centerY(screen.getByRole("button", { name: "Close" }))).toBe(title);
  });

  it("centers the close button on a toast without a title", async () => {
    await show({ description: "Copied" });
    await userEvent.hover(screen.getByRole("dialog"));
    expect(centerY(screen.getByRole("button", { name: "Close" }))).toBeCloseTo(
      centerY(screen.getByText("Copied")),
      0,
    );
  });

  it("colors a toast by its type, with the title in the same color", async () => {
    await show({ title: "Couldn't send", type: "error" });
    const toast = screen.getByRole("dialog");
    expect(getComputedStyle(toast).backgroundColor).toBe(
      themeColor("danger-3"),
    );
    expect(getComputedStyle(screen.getByText("Couldn't send")).color).toBe(
      themeColor("danger-11"),
    );
  });

  it("gives a neutral toast a brighter title than its text", async () => {
    await show({ title: "Saved", description: "Changes are live" });
    expect(getComputedStyle(screen.getByText("Saved")).color).toBe(
      themeColor("foreground"),
    );
    expect(getComputedStyle(screen.getByText("Changes are live")).color).toBe(
      themeColor("foreground-muted"),
    );
  });

  it("stacks older toasts behind the newest, and fans them out on hover", async () => {
    await show({ title: "First" }, { title: "Second" });
    const first = screen.getByRole("dialog", { name: "First" });
    const second = screen.getByRole("dialog", { name: "Second" });
    // Collapsed: the older toast peeks out a little above the newest.
    const peek =
      second.getBoundingClientRect().top - first.getBoundingClientRect().top;
    expect(peek).toBeGreaterThan(0);
    expect(peek).toBeLessThan(20);

    await userEvent.hover(second);
    await settle();
    // Fanned out: the older toast sits fully above, with a gap.
    expect(first.getBoundingClientRect().bottom).toBeLessThan(
      second.getBoundingClientRect().top,
    );
  });
});
