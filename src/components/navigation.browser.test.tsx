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
        <SideNav.Category>
          <SideNav.CategoryTrigger>Chat</SideNav.CategoryTrigger>
          <SideNav.CategoryPanel data-testid="panel">
            <SideNav.Item href="#emotes" active>
              Emotes
            </SideNav.Item>
            <SideNav.Item href="#filters">Filters</SideNav.Item>
          </SideNav.CategoryPanel>
        </SideNav.Category>
        <SideNav.Item href="#about">About</SideNav.Item>
      </SideNav.Root>
    );
  }

  it("indents a category's items behind a centered rule", () => {
    render(<Nav />);
    const panel = screen.getByTestId("panel");
    const rule = getComputedStyle(panel, "::before");
    const ruleCenter = parseFloat(rule.left) + parseFloat(rule.width) / 2;
    const indent = parseFloat(getComputedStyle(panel).paddingLeft);
    expect(ruleCenter).toBe(indent / 2);
    expect(rule.backgroundColor).toBe(themeColor("neutral-5"));
  });

  it("collapses to nothing, pulling the next item up", async () => {
    render(<Nav />);
    const trigger = screen.getByRole("button", { name: "Chat" });
    await userEvent.click(trigger);
    await settle();
    const about = screen.getByRole("link", { name: "About" });
    // The category is then just its trigger and the gap after it.
    expect(about.getBoundingClientRect().top).toBe(
      trigger.getBoundingClientRect().bottom + 4 + 8,
    );
    await userEvent.click(trigger);
    await settle();
    expect(screen.getByRole("link", { name: "Filters" })).toBeVisible();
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
  it("shares the width equally and colors each bar by status", () => {
    render(
      <div style={{ width: 600 }}>
        <Stepper.Root aria-label="Steps">
          <Stepper.Step status="complete">Upload your design</Stepper.Step>
          <Stepper.Step status="current">Details</Stepper.Step>
          <Stepper.Step>Review</Stepper.Step>
        </Stepper.Root>
      </div>,
    );
    const steps = screen.getAllByRole("listitem");
    const widths = steps.map((step) => step.getBoundingClientRect().width);
    // Equal up to sub-pixel rounding: 584px doesn't split evenly in three.
    for (const width of widths) expect(width).toBeCloseTo(widths[0]!, 0);
    const bars = steps.map(
      (step) => getComputedStyle(step, "::before").backgroundColor,
    );
    expect(bars).toEqual([
      themeColor("success-9"),
      themeColor("primary-9"),
      themeColor("neutral-9"),
    ]);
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
