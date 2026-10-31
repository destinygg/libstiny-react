import { render, screen } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { Field } from "./field";
import { Input } from "./input";
import { Switch } from "./switch";
import { Tabs } from "./tabs";

// Wait for the 150ms color transitions to settle before reading styles.
const settle = () => new Promise((resolve) => setTimeout(resolve, 250));

async function hoverAndRead(element: HTMLElement, property: string) {
  await userEvent.hover(element);
  await settle();
  return getComputedStyle(element).getPropertyValue(property);
}

describe("Input", () => {
  it("keeps the invalid border on hover", async () => {
    render(
      <Field.Root invalid>
        <Field.Label>Email</Field.Label>
        <Input />
      </Field.Root>,
    );
    const input = screen.getByLabelText("Email");
    expect(await hoverAndRead(input, "border-color")).toBe(
      themeColor("danger-9"),
    );
  });

  it("keeps the invalid border while focused", async () => {
    render(
      <Field.Root invalid>
        <Field.Label>Email</Field.Label>
        <Input />
      </Field.Root>,
    );
    const input = screen.getByLabelText("Email");
    input.focus();
    await settle();
    expect(getComputedStyle(input).borderColor).toBe(themeColor("danger-9"));
  });

  it("uses the primary border while focused when valid", async () => {
    render(<Input aria-label="Name" />);
    const input = screen.getByLabelText("Name");
    input.focus();
    await settle();
    expect(getComputedStyle(input).borderColor).toBe(themeColor("primary-9"));
  });
});

describe("Checkbox", () => {
  it("doesn't change color on hover when disabled and checked", async () => {
    render(<Checkbox aria-label="c" disabled defaultChecked />);
    const checkbox = screen.getByRole("checkbox");
    expect(await hoverAndRead(checkbox, "background-color")).toBe(
      themeColor("neutral-4"),
    );
  });

  it("shows the disabled style when disabled and indeterminate", async () => {
    render(<Checkbox aria-label="c" disabled indeterminate />);
    await settle();
    expect(getComputedStyle(screen.getByRole("checkbox")).backgroundColor).toBe(
      themeColor("neutral-4"),
    );
  });

  it("darkens to primary-10 on hover when checked", async () => {
    render(<Checkbox aria-label="c" defaultChecked />);
    const checkbox = screen.getByRole("checkbox");
    expect(await hoverAndRead(checkbox, "background-color")).toBe(
      themeColor("primary-10"),
    );
  });
});

describe("Switch", () => {
  it("doesn't change color on hover when disabled and checked", async () => {
    render(<Switch aria-label="s" disabled defaultChecked />);
    const toggle = screen.getByRole("switch");
    expect(await hoverAndRead(toggle, "background-color")).toBe(
      themeColor("primary-9"),
    );
  });

  it("stays blue on hover when checked", async () => {
    render(<Switch aria-label="s" defaultChecked />);
    const toggle = screen.getByRole("switch");
    expect(await hoverAndRead(toggle, "background-color")).toBe(
      themeColor("primary-10"),
    );
  });
});

describe("Button", () => {
  it("lets an icon set its own size", async () => {
    render(
      <Button aria-label="Add">
        <svg data-testid="sized" className="size-4" />
        <svg data-testid="default" />
      </Button>,
    );
    expect(getComputedStyle(screen.getByTestId("sized")).width).toBe("16px");
    expect(getComputedStyle(screen.getByTestId("default")).width).toBe("20px");
  });
});

describe("Tabs", () => {
  it("left-aligns vertical tabs", () => {
    render(
      <Tabs.Root orientation="vertical" defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">A longer tab</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    );
    expect(
      getComputedStyle(screen.getByRole("tab", { name: "A" })).justifyContent,
    ).toBe("flex-start");
  });

  it("scrolls the list sideways instead of squashing the tabs", () => {
    render(
      <Tabs.Root defaultValue="a" className="w-40">
        <Tabs.List>
          <Tabs.Tab value="a">Overview</Tabs.Tab>
          <Tabs.Tab value="b">Moderation</Tabs.Tab>
          <Tabs.Tab value="c">Subscriptions</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    );
    const list = screen.getByRole("tablist");
    expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
    expect(list.getBoundingClientRect().width).toBe(160);
  });
});
