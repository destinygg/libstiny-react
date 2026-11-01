import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toolbar } from "./toolbar";

function Formatting() {
  return (
    <>
      <button type="button">Before</button>
      <Toolbar.Root aria-label="Formatting">
        <Toolbar.Group aria-label="Style">
          <Toolbar.Button iconOnly aria-label="Bold" />
          <Toolbar.Button iconOnly aria-label="Italic" disabled />
        </Toolbar.Group>
        <Toolbar.Separator />
        <Toolbar.Button>Emotes</Toolbar.Button>
      </Toolbar.Root>
      <button type="button">After</button>
    </>
  );
}

describe("Toolbar", () => {
  it("is a named toolbar with a separator", () => {
    render(<Formatting />);
    expect(screen.getByRole("toolbar", { name: "Formatting" })).toBeVisible();
    expect(screen.getByRole("separator")).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
  });

  it("is one Tab stop, with arrow keys moving between controls", async () => {
    render(<Formatting />);
    await userEvent.click(screen.getByRole("button", { name: "Before" }));
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Bold" })).toHaveFocus();
    // Disabled controls stay reachable, so the bar doesn't jump past them.
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "Italic" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "Emotes" })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
  });
});
