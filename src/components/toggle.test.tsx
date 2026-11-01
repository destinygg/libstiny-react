import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toggle, ToggleGroup } from "./toggle";
import { Toolbar } from "./toolbar";

describe("Toggle", () => {
  it("toggles its pressed state", async () => {
    const onPressedChange = vi.fn();
    render(
      <Toggle aria-label="Bold" onPressedChange={onPressedChange}>
        B
      </Toggle>,
    );
    const bold = screen.getByRole("button", { name: "Bold" });
    expect(bold).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(bold);
    expect(bold).toHaveAttribute("aria-pressed", "true");
    expect(onPressedChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it("presses one at a time in a group", async () => {
    render(
      <ToggleGroup aria-label="Alignment" defaultValue={["left"]}>
        <Toggle value="left">Left</Toggle>
        <Toggle value="right">Right</Toggle>
      </ToggleGroup>,
    );
    const left = screen.getByRole("button", { name: "Left" });
    const right = screen.getByRole("button", { name: "Right" });
    await userEvent.click(right);
    expect(right).toHaveAttribute("aria-pressed", "true");
    expect(left).toHaveAttribute("aria-pressed", "false");
  });
});

describe("Toolbar.Toggle", () => {
  it("toggles inside a toolbar, and stays reachable by arrow keys", async () => {
    render(
      <Toolbar.Root aria-label="Formatting">
        <Toolbar.Button>Undo</Toolbar.Button>
        <Toolbar.Toggle aria-label="Bold">B</Toolbar.Toggle>
      </Toolbar.Root>,
    );
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    const bold = screen.getByRole("button", { name: "Bold" });
    expect(bold).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(bold).toHaveAttribute("aria-pressed", "true");
  });

  it("is exclusive in a ToggleGroup", async () => {
    render(
      <Toolbar.Root aria-label="Formatting">
        <ToggleGroup aria-label="Alignment" defaultValue={["left"]}>
          <Toolbar.Toggle value="left">Left</Toolbar.Toggle>
          <Toolbar.Toggle value="right">Right</Toolbar.Toggle>
        </ToggleGroup>
      </Toolbar.Root>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Right" }));
    expect(screen.getByRole("button", { name: "Left" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });
});
