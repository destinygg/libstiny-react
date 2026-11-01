import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tooltip } from "./tooltip";

describe("Tooltip", () => {
  it("opens on keyboard focus and closes on Escape", async () => {
    render(
      <Tooltip.Root>
        <Tooltip.Trigger aria-label="Bold">B</Tooltip.Trigger>
        <Tooltip.Popup>Bold</Tooltip.Popup>
      </Tooltip.Root>,
    );
    expect(screen.queryByText("Bold", { selector: "[data-side]" })).toBeNull();
    await userEvent.tab();
    expect(
      await screen.findByText("Bold", { selector: "[data-side]" }),
    ).toBeVisible();
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Bold" })).not.toHaveAttribute(
      "data-popup-open",
    );
  });
});
