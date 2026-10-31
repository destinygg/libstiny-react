import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Switch } from "./switch";

describe("Switch", () => {
  it("toggles on click", async () => {
    render(<Switch aria-label="Notifications" />);
    const toggle = screen.getByRole("switch");
    expect(toggle).toHaveAttribute("aria-checked", "false");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-checked", "true");
    expect(toggle).toHaveAttribute("data-checked");
  });

  it("applies the small size to the track and thumb", () => {
    render(<Switch aria-label="Small" size="sm" />);
    const toggle = screen.getByRole("switch");
    expect(toggle).toHaveClass("h-5", "w-8");
    expect(toggle.querySelector("span")).toHaveClass("size-3");
  });
});
