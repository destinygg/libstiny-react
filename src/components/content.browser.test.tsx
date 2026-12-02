import { render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Empty } from "./empty";
import { Table } from "./table";
import { Toolbar } from "./toolbar";

// Wait for the 150ms color transitions to settle before reading styles.
const settle = () => new Promise((resolve) => setTimeout(resolve, 250));

describe("Table", () => {
  it("rules off the header and every body row but the last", () => {
    render(
      <Table.Root aria-label="t">
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>One</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Two</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    const [header, one, two] = screen.getAllByRole("row");
    const border = (row: HTMLElement) =>
      getComputedStyle(row).borderBottomWidth;
    expect(border(header!)).toBe("1px");
    expect(border(one!)).toBe("1px");
    expect(border(two!)).toBe("0px");
    expect(getComputedStyle(header!).borderBottomColor).toBe(
      themeColor("border"),
    );
  });

  it("scrolls sideways inside its box instead of overflowing", () => {
    render(
      <div style={{ width: 200 }}>
        <Table.Root aria-label="t">
          <Table.Body>
            <Table.Row>
              <Table.Cell className="whitespace-nowrap">
                A very long cell that doesn't fit in two hundred pixels
              </Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </div>,
    );
    const viewport = screen.getByRole("table").parentElement!;
    expect(viewport.parentElement!.getBoundingClientRect().width).toBe(200);
    expect(viewport.scrollWidth).toBeGreaterThan(viewport.clientWidth);
  });

  function WideTable({ width = 200 }: { width?: number }) {
    return (
      <div style={{ width }}>
        <Table.Root aria-label="t">
          <Table.Body>
            <Table.Row>
              <Table.Cell className="whitespace-nowrap">
                A very long cell that doesn't fit in two hundred pixels
              </Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </div>
    );
  }

  const cutOff = (viewport: HTMLElement, side: "start" | "end") =>
    parseFloat(
      viewport.style.getPropertyValue(`--scroll-area-overflow-x-${side}`) ||
        "0",
    );

  it("fades whichever side has columns cut off", async () => {
    render(<WideTable />);
    const viewport = screen.getByRole("table").parentElement!;
    expect(getComputedStyle(viewport).maskImage).toContain("linear-gradient");
    await waitFor(() => expect(cutOff(viewport, "end")).toBeGreaterThan(0));
    expect(cutOff(viewport, "start")).toBe(0);
    viewport.scrollLeft = viewport.scrollWidth;
    await waitFor(() => expect(cutOff(viewport, "start")).toBeGreaterThan(0));
    expect(cutOff(viewport, "end")).toBe(0);
  });

  it("uses the thin themed scrollbar, not the browser's", async () => {
    render(<WideTable />);
    const viewport = screen.getByRole("table").parentElement!;
    const scrollbar = await waitFor(() => {
      const found = viewport.parentElement!.querySelector(
        "[data-orientation=horizontal]",
      );
      expect(found).not.toBeNull();
      return found as HTMLElement;
    });
    expect(scrollbar.getBoundingClientRect().height).toBe(10);
    expect(viewport.offsetHeight).toBe(viewport.clientHeight);
  });

  it("can be scrolled from the keyboard only while it overflows", async () => {
    const { unmount } = render(<WideTable />);
    const viewport = screen.getByRole("table").parentElement!;
    await waitFor(() => expect(viewport).toHaveAttribute("tabindex", "0"));
    await userEvent.tab();
    expect(viewport).toHaveFocus();
    // The box draws the ring, so the fade doesn't hide its edges.
    expect(getComputedStyle(viewport).outlineStyle).toBe("none");
    expect(getComputedStyle(viewport.parentElement!).outlineColor).toBe(
      themeColor("primary-9"),
    );
    expect(getComputedStyle(viewport.parentElement!).outlineWidth).toBe("2px");
    unmount();

    render(<WideTable width={800} />);
    const fits = screen.getByRole("table").parentElement!;
    await waitFor(() => expect(fits).toHaveAttribute("tabindex", "-1"));
  });

  it("keeps sideways swipes from going back a page, but not up and down", () => {
    render(<WideTable />);
    const viewport = screen.getByRole("table").parentElement!;
    expect(getComputedStyle(viewport).overscrollBehaviorX).toBe("contain");
    expect(getComputedStyle(viewport).overscrollBehaviorY).toBe("auto");
  });
});

describe("Empty", () => {
  it("centers its content in the spare space when fill", () => {
    render(
      <div style={{ display: "flex", flexDirection: "column", height: 600 }}>
        <Empty.Root fill data-testid="empty">
          <Empty.Title>Nothing here</Empty.Title>
        </Empty.Root>
      </div>,
    );
    const empty = screen.getByTestId("empty").getBoundingClientRect();
    const title = screen.getByText("Nothing here").getBoundingClientRect();
    expect(empty.height).toBe(600);
    expect(title.top + title.height / 2).toBeCloseTo(300, 0);
  });
});

describe("Empty spacing", () => {
  it("keeps the description close to the title, and the rest further apart", () => {
    render(
      <Empty.Root>
        <Empty.Icon data-testid="icon" />
        <Empty.Title>Nothing here</Empty.Title>
        <Empty.Description>Add something to start.</Empty.Description>
      </Empty.Root>,
    );
    const icon = screen.getByTestId("icon").getBoundingClientRect();
    const title = screen.getByText("Nothing here").getBoundingClientRect();
    const description = screen
      .getByText("Add something to start.")
      .getBoundingClientRect();
    expect(title.top - icon.bottom).toBe(12);
    expect(description.top - title.bottom).toBe(4);
  });
});

describe("Toolbar", () => {
  function Bar() {
    return (
      <Toolbar.Root aria-label="Formatting">
        <Toolbar.Button iconOnly aria-label="Bold">
          B
        </Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Button disabled>Emotes</Toolbar.Button>
      </Toolbar.Root>
    );
  }

  it("hovers a step above the bar's own fill", async () => {
    render(<Bar />);
    const bold = screen.getByRole("button", { name: "Bold" });
    await userEvent.hover(bold);
    await settle();
    expect(getComputedStyle(bold).backgroundColor).toBe(
      themeColor("neutral-5"),
    );
  });

  it("keeps a disabled control dimmed, without a hover fill", async () => {
    render(<Bar />);
    const emotes = screen.getByRole("button", { name: "Emotes" });
    await userEvent.hover(emotes);
    await settle();
    expect(getComputedStyle(emotes).opacity).toBe("0.4");
    expect(getComputedStyle(emotes).backgroundColor).toBe("rgba(0, 0, 0, 0)");
  });

  it("makes icon-only buttons square, with the separator spanning the controls", () => {
    render(<Bar />);
    const bold = screen.getByRole("button", { name: "Bold" });
    const { width, height } = bold.getBoundingClientRect();
    expect(width).toBe(height);
    const separator = screen.getByRole("separator").getBoundingClientRect();
    expect(separator.width).toBe(1);
    // Inset by its margin from the bar's padding box.
    expect(separator.height).toBe(height - 8);
  });
});
