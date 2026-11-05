import { act, render, screen, waitFor } from "@testing-library/react";
import { page, userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Button } from "./button";
import { Drawer } from "./drawer";
import { Progress } from "./progress";
import { ScrollArea } from "./scroll-area";
import { Slider } from "./slider";
import { Table } from "./table";
import { createToastManager, ToastProvider } from "./toast";

// Wait for transitions to settle before measuring.
const settle = () => new Promise((resolve) => setTimeout(resolve, 600));

describe("ScrollArea", () => {
  it("shows its scrollbar on hover and fades the edge with more below", async () => {
    render(
      <ScrollArea fade style={{ height: 200, width: 300 }} data-testid="area">
        <div style={{ height: 1000 }}>Long content</div>
      </ScrollArea>,
    );
    const area = screen.getByTestId("area");
    // Base UI adds the scrollbar once it has measured the overflow.
    const scrollbar = await waitFor(() => {
      const found = area.querySelector("[data-orientation=vertical]");
      expect(found).not.toBeNull();
      return found as HTMLElement;
    });
    expect(getComputedStyle(scrollbar).opacity).toBe("0");
    await userEvent.hover(area);
    await settle();
    expect(getComputedStyle(scrollbar).opacity).toBe("1");
    const viewport = screen.getByText("Long content").parentElement!;
    expect(getComputedStyle(viewport).maskImage).toContain("linear-gradient");
  });
});

describe("Progress", () => {
  it("fills to its value, and turns green when complete", async () => {
    const { rerender } = render(
      <Progress.Root value={25} aria-label="Upload" style={{ width: 400 }}>
        <Progress.Track />
      </Progress.Root>,
    );
    await settle();
    const indicator = screen
      .getByRole("progressbar")
      .querySelector("[style]") as HTMLElement;
    expect(indicator.getBoundingClientRect().width).toBe(100);
    expect(getComputedStyle(indicator).backgroundColor).toBe(
      themeColor("primary-9"),
    );
    rerender(
      <Progress.Root value={100} aria-label="Upload" style={{ width: 400 }}>
        <Progress.Track />
      </Progress.Root>,
    );
    await settle();
    expect(getComputedStyle(indicator).backgroundColor).toBe(
      themeColor("success-9"),
    );
  });
});

describe("Slider", () => {
  it("centers the thumb on the value along the track", () => {
    render(
      <div style={{ width: 400 }}>
        <Slider.Root defaultValue={50} aria-label="Volume">
          <Slider.Control />
        </Slider.Root>
      </div>,
    );
    const thumb = screen.getByRole("slider").parentElement!;
    const box = thumb.getBoundingClientRect();
    expect(box.left + box.width / 2).toBeCloseTo(200, 0);
  });
});

describe("Table", () => {
  it("makes compact rows 40px tall", () => {
    render(
      <Table.Root aria-label="t" density="compact">
        <Table.Body>
          <Table.Row>
            <Table.Cell>One</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    expect(screen.getByRole("row").getBoundingClientRect().height).toBe(40);
  });

  it("keeps a sticky header in view while the rows scroll", () => {
    render(
      <Table.Root
        aria-label="t"
        stickyHeader
        containerProps={{ style: { maxHeight: 200 } }}
      >
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {Array.from({ length: 20 }, (_, i) => (
            <Table.Row key={i}>
              <Table.Cell>Row {i}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>,
    );
    const box = screen.getByRole("table").parentElement!;
    const head = screen.getByRole("columnheader");
    const top = head.getBoundingClientRect().top;
    box.scrollTop = 300;
    expect(head.getBoundingClientRect().top).toBe(top);
    expect(getComputedStyle(head).backgroundColor).toBe(themeColor("surface"));
  });
});

describe("Drawer sheet", () => {
  it("sits along the bottom edge, full width", async () => {
    render(
      <Drawer.Root swipeDirection="down" defaultOpen>
        <Drawer.Popup aria-label="Actions">Sheet</Drawer.Popup>
      </Drawer.Root>,
    );
    const sheet = screen.getByRole("dialog");
    await settle();
    const box = sheet.getBoundingClientRect();
    expect(box.bottom).toBe(window.innerHeight);
    expect(box.width).toBe(window.innerWidth);
    expect(box.height).toBeLessThan(window.innerHeight / 2);
  });
});

describe("Toast top-center", () => {
  it("stacks down from the top center, newest at the top", async () => {
    const toastManager = createToastManager();
    render(<ToastProvider toastManager={toastManager} position="top-center" />);
    act(() => {
      toastManager.add({ title: "First" });
    });
    act(() => {
      toastManager.add({ title: "Second" });
    });
    await settle();
    const first = screen.getByRole("dialog", { name: "First" });
    const second = screen.getByRole("dialog", { name: "Second" });
    const box = second.getBoundingClientRect();
    expect(box.left + box.width / 2).toBeCloseTo(window.innerWidth / 2, 0);
    expect(box.top).toBeLessThan(window.innerHeight / 4);
    // The older one peeks out below the newest.
    expect(first.getBoundingClientRect().bottom).toBeGreaterThan(box.bottom);

    await userEvent.hover(second);
    await settle();
    expect(first.getBoundingClientRect().top).toBeGreaterThan(
      second.getBoundingClientRect().bottom,
    );
  });
});

describe("Button iconOnly mobile", () => {
  it.each([
    [375, true],
    [1024, false],
  ])("at %ipx wide, is square: %s", async (width, square) => {
    await page.viewport(width, 800);
    render(
      <Button iconOnly="mobile">
        <svg aria-hidden viewBox="0 0 24 24" />
        New todo
      </Button>,
    );
    const button = screen.getByRole("button", { name: "New todo" });
    await waitFor(() => {
      const { width: w, height: h } = button.getBoundingClientRect();
      expect(w === h).toBe(square);
    });
  });
});

describe("Button disabled", () => {
  it("fills and outlines a disabled secondary button", () => {
    render(
      <Button intent="secondary" disabled>
        Save
      </Button>,
    );
    const style = getComputedStyle(screen.getByRole("button"));
    expect(style.backgroundColor).toBe(themeColor("neutral-3"));
    expect(style.color).toBe(themeColor("neutral-10"));
  });

  it("leaves a disabled tertiary button unfilled and unoutlined", async () => {
    render(
      <Button intent="tertiary" disabled>
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    await userEvent.hover(button);
    await settle();
    const style = getComputedStyle(button);
    expect(style.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    // Tailwind always sets the full shadow stack; every layer has 0 spread.
    expect(style.boxShadow).not.toMatch(/0px 0px 0px [1-9]/);
    expect(style.color).toBe(themeColor("neutral-10"));
  });
});
