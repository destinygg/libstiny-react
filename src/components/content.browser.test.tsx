import { render, screen } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Empty } from "./empty";
import { SectionHeader } from "./section-header";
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
    const box = screen.getByRole("table").parentElement!;
    expect(box.getBoundingClientRect().width).toBe(200);
    expect(box.scrollWidth).toBeGreaterThan(box.clientWidth);
  });
});

describe("SectionHeader", () => {
  it("draws the bar 3rem shorter than the heading", () => {
    render(<SectionHeader>Upcoming streams</SectionHeader>);
    const heading = screen.getByRole("heading");
    const bar = heading.nextElementSibling!;
    expect(bar.getBoundingClientRect().width).toBe(
      heading.getBoundingClientRect().width - 48,
    );
    expect(getComputedStyle(bar).backgroundColor).toBe(themeColor("primary-9"));
  });

  it("keeps a 2rem bar under a short heading", () => {
    render(<SectionHeader>All</SectionHeader>);
    const bar = screen.getByRole("heading").nextElementSibling!;
    expect(bar.getBoundingClientRect().width).toBe(32);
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
