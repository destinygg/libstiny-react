import { render, screen } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Choicebox } from "./choicebox";
import { Field } from "./field";
import { Label } from "./label";
import { Radio, RadioGroup } from "./radio";
import { SegmentedControl } from "./segmented-control";

// Wait for the 150ms transitions to settle before reading styles.
const settle = () => new Promise((resolve) => setTimeout(resolve, 250));

describe("Radio", () => {
  it("draws a primary ring and dot when checked", async () => {
    render(
      <RadioGroup aria-label="r" defaultValue="a">
        <Radio value="a" aria-label="a" />
      </RadioGroup>,
    );
    await settle();
    const radio = screen.getByRole("radio");
    expect(getComputedStyle(radio).borderColor).toBe(themeColor("primary-9"));
    const dot = radio.firstElementChild as HTMLElement;
    expect(getComputedStyle(dot).backgroundColor).toBe(themeColor("primary-9"));
    expect(dot.getBoundingClientRect().width).toBe(10);
  });

  it("uses the lighter label weight beside a radio", () => {
    render(
      <RadioGroup aria-label="r">
        <Label>
          <Radio value="a" />
          Option
        </Label>
      </RadioGroup>,
    );
    expect(getComputedStyle(screen.getByText("Option")).fontWeight).toBe("500");
  });
});

describe("Field.Item", () => {
  it("lines a description up with the radio's label text", () => {
    render(
      <Field.Root>
        <RadioGroup aria-label="r">
          <Field.Item>
            <Field.Label>
              <Radio value="a" />
              Option
            </Field.Label>
            <Field.Description>Details</Field.Description>
          </Field.Item>
        </RadioGroup>
      </Field.Root>,
    );
    // Measures the text itself, not the label around the radio.
    const textLeft = (text: string) => {
      const node = [...screen.getByText(text).childNodes].find(
        (child) => child.nodeType === Node.TEXT_NODE,
      )!;
      const range = document.createRange();
      range.selectNodeContents(node);
      return range.getBoundingClientRect().left;
    };
    expect(textLeft("Details")).toBe(textLeft("Option"));
  });
});

describe("Choicebox", () => {
  it("glows and colors its text when selected", async () => {
    render(
      <RadioGroup aria-label="Plan" defaultValue="pro">
        <Choicebox value="pro" title="Pro" description="No ads" />
      </RadioGroup>,
    );
    await settle();
    const box = screen.getByRole("radio");
    const style = getComputedStyle(box);
    expect(style.backgroundColor).toBe(themeColor("primary-3"));
    expect(style.boxShadow).not.toBe("none");
    expect(getComputedStyle(screen.getByText("Pro")).color).toBe(
      themeColor("primary-11"),
    );
  });

  it("keeps a long title clear of the corner indicator", () => {
    render(
      <div style={{ width: 240 }}>
        <RadioGroup aria-label="Plan">
          <Choicebox
            value="pro"
            title="A very long plan name that wraps onto lines"
          />
        </RadioGroup>
      </div>,
    );
    const title = screen.getByText(/very long plan/);
    const indicator = screen.getByRole("radio").lastElementChild!;
    expect(title.getBoundingClientRect().right).toBeLessThanOrEqual(
      indicator.getBoundingClientRect().left,
    );
  });
});

describe("SegmentedControl", () => {
  function Filter({ fullWidth = false }: { fullWidth?: boolean }) {
    return (
      <div style={{ width: 600 }}>
        <SegmentedControl.Root
          aria-label="Show"
          defaultValue="winners"
          fullWidth={fullWidth}
        >
          <SegmentedControl.Item value="all">All</SegmentedControl.Item>
          <SegmentedControl.Item value="open">Open bets</SegmentedControl.Item>
          <SegmentedControl.Item value="winners" intent="accent">
            Winners
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>
    );
  }

  it("keeps the accent text color when a chosen accent item is hovered", async () => {
    render(<Filter />);
    const winners = screen.getByRole("radio", { name: "Winners" });
    await userEvent.hover(winners);
    await settle();
    expect(getComputedStyle(winners).color).toBe(themeColor("primary-11"));
    expect(getComputedStyle(winners).backgroundColor).toBe(
      themeColor("primary-3"),
    );
  });

  it("fills the item height inside the padded track", () => {
    render(<Filter />);
    const root = screen.getByRole("radiogroup").getBoundingClientRect();
    const item = screen
      .getByRole("radio", { name: "All" })
      .getBoundingClientRect();
    expect(root.height).toBe(40);
    // 1px border plus 3px padding on each side.
    expect(item.height).toBe(32);
  });

  it("shares the width equally when fullWidth", () => {
    render(<Filter fullWidth />);
    const widths = screen
      .getAllByRole("radio")
      .map((item) => item.getBoundingClientRect().width);
    expect(screen.getByRole("radiogroup").getBoundingClientRect().width).toBe(
      600,
    );
    expect(new Set(widths.map(Math.round)).size).toBe(1);
  });
});
