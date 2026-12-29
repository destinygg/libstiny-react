import { render, screen } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Alert } from "./alert";
import { Breadcrumb } from "./breadcrumb";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { SideNav } from "./side-nav";
import { Switch } from "./switch";

// Wait for the 150ms color transitions to settle before reading styles.
const settle = () => new Promise((resolve) => setTimeout(resolve, 250));

describe("focus rings", () => {
  it("draw a solid primary ring when a control is reached from the keyboard", async () => {
    render(
      <div>
        <Button>Save</Button>
        <Checkbox aria-label="Agree" />
        <Switch aria-label="Notifications" />
        <Breadcrumb.Root>
          <Breadcrumb.Link href="#home">Home</Breadcrumb.Link>
        </Breadcrumb.Root>
        <SideNav.Root aria-label="Settings">
          <SideNav.Item href="#emotes">Emotes</SideNav.Item>
        </SideNav.Root>
        <Alert.Root>
          <Alert.Title>Maintenance</Alert.Title>
          <Alert.CloseButton />
        </Alert.Root>
      </div>,
    );
    const controls = [
      screen.getByRole("button", { name: "Save" }),
      screen.getByRole("checkbox", { name: "Agree" }),
      screen.getByRole("switch", { name: "Notifications" }),
      screen.getByRole("link", { name: "Home" }),
      screen.getByRole("link", { name: "Emotes" }),
      screen.getByRole("button", { name: "Dismiss" }),
    ];
    for (const control of controls) {
      await userEvent.tab();
      expect(control).toHaveFocus();
      await settle();
      const style = getComputedStyle(control);
      expect(style.outlineStyle, control.textContent ?? "").toBe("solid");
      expect(style.outlineWidth).toBe("2px");
      expect(style.outlineColor).toBe(themeColor("primary-9"));
    }
  });

  it("stay hidden after a click", async () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    await userEvent.click(button);
    expect(button).toHaveFocus();
    expect(getComputedStyle(button).outlineStyle).toBe("none");
  });
});
