import { render, screen } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Alert } from "./alert";
import { Breadcrumb } from "./breadcrumb";
import { Navbar } from "./navbar";
import { SideNav } from "./side-nav";
import { Stepper } from "./stepper";

// Wait for the transitions to settle before reading styles.
const settle = () => new Promise((resolve) => setTimeout(resolve, 350));

describe("SideNav", () => {
  function Nav() {
    return (
      <SideNav.Root aria-label="Settings" style={{ width: 240 }}>
        <SideNav.Item href="#overview">Overview</SideNav.Item>
        <SideNav.Group>
          <SideNav.GroupLabel>Chat</SideNav.GroupLabel>
          <SideNav.Item href="#emotes" active>
            Emotes
          </SideNav.Item>
          <SideNav.Item href="#filters">Filters</SideNav.Item>
        </SideNav.Group>
        <SideNav.Item href="#about">About</SideNav.Item>
      </SideNav.Root>
    );
  }

  it("labels a group in small, dim text, flush with its items", () => {
    render(<Nav />);
    const label = screen.getByText("Chat");
    const style = getComputedStyle(label);
    expect(style.textTransform).toBe("none");
    expect(style.fontSize).toBe("14px");
    expect(style.fontWeight).toBe("600");
    expect(style.color).toBe(themeColor("foreground-subtle"));
    const emotes = screen.getByRole("link", { name: "Emotes" });
    const overview = screen.getByRole("link", { name: "Overview" });
    // No indent: a group's items line up with the items outside it, and the
    // label with their icons.
    expect(emotes.getBoundingClientRect().left).toBe(
      overview.getBoundingClientRect().left,
    );
    expect(parseFloat(style.paddingLeft)).toBe(
      parseFloat(getComputedStyle(emotes).paddingLeft),
    );
  });

  it("lines up labels whether an item has its own icon or the default", () => {
    render(
      <SideNav.Root aria-label="Settings" style={{ width: 240 }}>
        <SideNav.Item href="#a">Plain</SideNav.Item>
        <SideNav.Item href="#b" icon={<svg />}>
          Custom
        </SideNav.Item>
      </SideNav.Root>,
    );
    const icons = screen
      .getAllByRole("link")
      .map((link) => link.querySelector("svg")!.getBoundingClientRect());
    for (const icon of icons) {
      expect(icon.width).toBe(20);
      expect(icon.height).toBe(20);
    }
    const textLeft = (name: string) => {
      const range = document.createRange();
      range.selectNodeContents(
        screen.getByRole("link", { name }).lastChild as Node,
      );
      return range.getBoundingClientRect().left;
    };
    expect(textLeft("Plain")).toBe(textLeft("Custom"));
  });

  it("stacks items 2px apart, with more space around a group", () => {
    render(<Nav />);
    const top = (name: string) =>
      screen.getByRole("link", { name }).getBoundingClientRect().top;
    const bottom = (name: string) =>
      screen.getByRole("link", { name }).getBoundingClientRect().bottom;
    expect(top("Filters")).toBe(bottom("Emotes") + 2);
    expect(top("About")).toBe(bottom("Filters") + 2 + 16);
    const label = screen.getByText("Chat").getBoundingClientRect();
    expect(label.top).toBe(bottom("Overview") + 2 + 16);
  });

  it("fills an item on hover", async () => {
    render(<Nav />);
    const filters = screen.getByRole("link", { name: "Filters" });
    await userEvent.hover(filters);
    await settle();
    expect(getComputedStyle(filters).backgroundColor).toBe(
      themeColor("neutral-3"),
    );
    expect(getComputedStyle(filters).color).toBe(themeColor("foreground"));
  });

  it("shows the active item on a neutral background", () => {
    render(<Nav />);
    const emotes = screen.getByRole("link", { name: "Emotes" });
    expect(getComputedStyle(emotes).backgroundColor).toBe(
      themeColor("neutral-4"),
    );
    expect(getComputedStyle(emotes).color).toBe(themeColor("foreground"));
  });
});

describe("Navbar", () => {
  it("shows the active item in primary colors", () => {
    render(
      <Navbar.Links aria-label="Main">
        <Navbar.Item href="/" active>
          Home
        </Navbar.Item>
      </Navbar.Links>,
    );
    const home = screen.getByRole("link", { name: "Home" });
    expect(getComputedStyle(home).backgroundColor).toBe(
      themeColor("primary-3"),
    );
    expect(getComputedStyle(home).color).toBe(themeColor("primary-11"));
  });
});

describe("Breadcrumb", () => {
  it("draws a dot between crumbs but not before the first", () => {
    render(
      <Breadcrumb.Root>
        <Breadcrumb.Link href="/a">Auction</Breadcrumb.Link>
        <Breadcrumb.Current>Design</Breadcrumb.Current>
      </Breadcrumb.Root>,
    );
    const [first, second] = screen.getAllByRole("listitem");
    expect(getComputedStyle(first!, "::before").content).toBe("none");
    const dot = getComputedStyle(second!, "::before");
    expect(dot.width).toBe("3px");
    expect(dot.backgroundColor).toBe(themeColor("neutral-7"));
  });
});

describe("Stepper", () => {
  function Steps({ width = 600 }: { width?: number }) {
    return (
      <div style={{ width }}>
        <Stepper.Root aria-label="Steps">
          <Stepper.Step status="complete">Upload your design</Stepper.Step>
          <Stepper.Step status="current">Details</Stepper.Step>
          <Stepper.Step>Review</Stepper.Step>
        </Stepper.Root>
      </div>
    );
  }

  it("shares the width equally, filling done and current bars in white", () => {
    render(<Steps />);
    const steps = screen.getAllByRole("listitem");
    const widths = steps.map((step) => step.getBoundingClientRect().width);
    // Equal up to sub-pixel rounding: 584px doesn't split evenly in three.
    for (const width of widths) expect(width).toBeCloseTo(widths[0]!, 0);
    const bars = steps.map((step) => getComputedStyle(step, "::before"));
    expect(bars.map((bar) => bar.backgroundColor)).toEqual([
      themeColor("foreground"),
      themeColor("foreground"),
      themeColor("neutral-6"),
    ]);
    expect(bars[0]!.height).toBe("4px");
  });

  it("labels steps in sentence case, the current one brightest", () => {
    render(<Steps />);
    const label = (text: string) => getComputedStyle(screen.getByText(text));
    expect(label("Details").textTransform).toBe("none");
    expect(label("Details").fontSize).toBe("14px");
    expect(label("Details").color).toBe(themeColor("foreground"));
    expect(label("Review").color).toBe(themeColor("foreground-subtle"));
  });

  it("numbers the steps, with a check once one is done", () => {
    render(<Steps />);
    const [done, current, upcoming] = screen.getAllByRole("listitem");
    expect(done!.querySelector("[aria-hidden] svg")).not.toBeNull();
    const number = (step: HTMLElement) =>
      getComputedStyle(step.querySelector("[aria-hidden] > span")!, "::before")
        .content;
    // Chrome reports counters unresolved; each step counts itself.
    expect(number(current!)).toBe("counter(step)");
    expect(number(upcoming!)).toBe("counter(step)");
    expect(getComputedStyle(upcoming!).counterIncrement).toBe("step 1");
    expect(getComputedStyle(screen.getByRole("list")).counterReset).toBe(
      "step 0 total 3",
    );
  });

  it("shows only the current step's line when narrow, keeping the rest for screen readers", () => {
    render(<Steps width={320} />);
    const details = screen.getByText("Details");
    const prefix = getComputedStyle(details.firstElementChild!, "::before");
    expect(prefix.content).toBe(
      '"Step " counter(step) " of " counter(total) ": "',
    );
    expect(prefix.display).not.toBe("none");
    const list = screen.getByRole("list").getBoundingClientRect();
    // The line spans the whole stepper rather than its own column.
    expect(details.parentElement!.getBoundingClientRect().width).toBe(
      list.width,
    );
    const review = screen.getByText("Review").parentElement!;
    expect(getComputedStyle(review).position).toBe("absolute");
    expect(review.getBoundingClientRect().width).toBe(1);
  });
});

describe("Alert", () => {
  it("is compact, with its icon level with the title", () => {
    render(
      <Alert.Root data-testid="alert">
        <svg data-testid="icon" />
        <Alert.Content>
          <Alert.Title>Title</Alert.Title>
          <Alert.Description>
            A description long enough to wrap onto a second line, and then a
            third, in a narrow alert.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>,
    );
    const alert = getComputedStyle(screen.getByTestId("alert"));
    expect(alert.padding).toBe("12px 16px");
    expect(alert.columnGap).toBe("12px");
    expect(alert.borderRadius).toBe("10px");
    const title = screen.getByText("Title");
    expect(getComputedStyle(title).fontSize).toBe("16px");
    expect(getComputedStyle(title).fontWeight).toBe("600");
    const text = screen.getByText(/A description/);
    expect(getComputedStyle(text).fontSize).toBe("14px");
    expect(getComputedStyle(text).fontWeight).toBe("400");
    const icon = screen.getByTestId("icon").getBoundingClientRect();
    const line = title.getBoundingClientRect();
    expect(icon.height).toBe(20);
    expect(icon.top + icon.height / 2).toBe(line.top + line.height / 2);
  });

  it("gives a neutral alert a brighter title than its text", () => {
    render(
      <Alert.Root>
        <Alert.Content>
          <Alert.Title>Title</Alert.Title>
          <Alert.Description>Text</Alert.Description>
        </Alert.Content>
      </Alert.Root>,
    );
    expect(getComputedStyle(screen.getByText("Title")).color).toBe(
      themeColor("foreground"),
    );
    expect(getComputedStyle(screen.getByText("Text")).color).toBe(
      themeColor("foreground-muted"),
    );
  });

  it("colors the title and text alike in a colored alert", () => {
    render(
      <Alert.Root intent="success">
        <Alert.Title>Title</Alert.Title>
      </Alert.Root>,
    );
    expect(getComputedStyle(screen.getByText("Title")).color).toBe(
      themeColor("success-11"),
    );
  });
});

describe("SideNav.Search", () => {
  it("takes filtered-out items, and groups left empty, out of the layout", async () => {
    render(
      <SideNav.Root aria-label="Admin" style={{ width: 240 }}>
        <SideNav.Search />
        <SideNav.Item href="#overview">Overview</SideNav.Item>
        <SideNav.Group data-testid="chat">
          <SideNav.GroupLabel>Chat</SideNav.GroupLabel>
          <SideNav.Item href="#emotes">Emotes</SideNav.Item>
        </SideNav.Group>
      </SideNav.Root>,
    );
    const emotes = screen.getByRole("link", { name: "Emotes" });
    const chat = screen.getByTestId("chat");
    expect(getComputedStyle(chat).display).toBe("flex");
    await userEvent.type(screen.getByRole("searchbox"), "over");
    expect(getComputedStyle(emotes).display).toBe("none");
    expect(getComputedStyle(chat).display).toBe("none");
    expect(
      getComputedStyle(screen.getByRole("link", { name: "Overview" })).display,
    ).toBe("flex");
  });

  it("is a borderless row like an item, its magnifier lined up with their icons", async () => {
    render(
      <SideNav.Root aria-label="Admin" style={{ width: 240 }}>
        <SideNav.Search />
        <SideNav.Item href="#overview">Overview</SideNav.Item>
      </SideNav.Root>,
    );
    const search = screen.getByRole("searchbox");
    const row = search.parentElement!;
    const style = getComputedStyle(row);
    expect(style.borderTopWidth).toBe("0px");
    expect(style.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    expect(row.getBoundingClientRect().height).toBe(40);
    const link = screen.getByRole("link", { name: "Overview" });
    expect(row.querySelector("svg")!.getBoundingClientRect().left).toBe(
      link.querySelector("svg")!.getBoundingClientRect().left,
    );
    expect(getComputedStyle(search).fontSize).toBe(
      getComputedStyle(link).fontSize,
    );
    await userEvent.click(search);
    await settle();
    expect(getComputedStyle(row).backgroundColor).toBe(themeColor("neutral-3"));
  });
});
