import { render, screen } from "@testing-library/react";
import { themeColor } from "../test/style";
import { Separator } from "./separator";

describe("Separator", () => {
  it("draws a 1px line across its container in the border color", () => {
    render(
      <div style={{ width: 300 }}>
        <Separator />
      </div>,
    );
    const separator = screen.getByRole("separator");
    const { width, height } = separator.getBoundingClientRect();
    expect(width).toBe(300);
    expect(height).toBe(1);
    expect(getComputedStyle(separator).backgroundColor).toBe(
      themeColor("border"),
    );
  });

  it("stretches a vertical one to the height of its row", () => {
    render(
      <div className="flex items-center gap-3">
        <span style={{ display: "block", height: 40 }}>Profile</span>
        <Separator orientation="vertical" />
        <span>Settings</span>
      </div>,
    );
    const { width, height } = screen
      .getByRole("separator")
      .getBoundingClientRect();
    expect(width).toBe(1);
    expect(height).toBe(40);
  });
});

describe("Default border color", () => {
  it("draws a bare border and an <hr> in the border color", () => {
    render(
      <>
        <div data-testid="box" className="border-b" />
        <hr />
      </>,
    );
    const border = themeColor("border");
    expect(getComputedStyle(screen.getByTestId("box")).borderBottomColor).toBe(
      border,
    );
    expect(getComputedStyle(screen.getByRole("separator")).borderTopColor).toBe(
      border,
    );
  });

  it("still takes a border color class", () => {
    render(<div data-testid="box" className="border border-danger-9" />);
    expect(getComputedStyle(screen.getByTestId("box")).borderTopColor).toBe(
      themeColor("danger-9"),
    );
  });
});
