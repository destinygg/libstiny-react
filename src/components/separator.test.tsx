import { render, screen } from "@testing-library/react";
import { Separator } from "./separator";

describe("Separator", () => {
  it("is a horizontal separator by default", () => {
    render(<Separator />);
    const separator = screen.getByRole("separator");
    expect(separator).toHaveAttribute("aria-orientation", "horizontal");
    expect(separator).toHaveAttribute("data-orientation", "horizontal");
  });

  it("can be vertical", () => {
    render(<Separator orientation="vertical" />);
    expect(screen.getByRole("separator")).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
  });

  it("lets a consumer class win", () => {
    render(<Separator className="bg-danger-9" />);
    const separator = screen.getByRole("separator");
    expect(separator).toHaveClass("bg-danger-9");
    expect(separator).not.toHaveClass("bg-border");
  });
});
