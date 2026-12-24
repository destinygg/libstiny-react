import { render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Avatar, defaultAvatarSrc } from "./avatar";
import { Toolbar } from "./toolbar";
import { Toggle } from "./toggle";
import { Tooltip } from "./tooltip";
import { Button } from "./button";
import { Select } from "./select";

// Wait for transitions to settle before reading styles.
const settle = () => new Promise((resolve) => setTimeout(resolve, 300));

// A 1×1 PNG, so a real photo loads without a server.
const photo =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

describe("Avatar", () => {
  it("shows a photo that loads, and buddy when one fails", async () => {
    const { container, rerender } = render(<Avatar src={photo} />);
    await waitFor(() =>
      expect(container.querySelector("img")).toHaveAttribute("src", photo),
    );

    rerender(<Avatar src="/does-not-exist.png" />);
    await waitFor(() =>
      expect(container.querySelector("img")).toHaveAttribute(
        "src",
        defaultAvatarSrc,
      ),
    );

    // A new photo after a failure gets its own try.
    rerender(<Avatar src={photo} />);
    await waitFor(() =>
      expect(container.querySelector("img")).toHaveAttribute("src", photo),
    );
  });

  it("is a circle of the chosen size, cropping the photo to fill it", async () => {
    const { container } = render(<Avatar size="lg" />);
    const root = container.firstElementChild as HTMLElement;
    const img = container.querySelector("img")!;
    await waitFor(() => expect(img.complete).toBe(true));
    expect(root.getBoundingClientRect().width).toBe(48);
    expect(getComputedStyle(root).borderRadius).not.toBe("0px");
    expect(img.getBoundingClientRect().width).toBe(48);
    expect(getComputedStyle(img).objectFit).toBe("cover");
  });
});

describe("Tooltip", () => {
  it("shows above its trigger on hover, black on white", async () => {
    // Clear of the viewport's top edge, so it has room above.
    render(
      <div style={{ padding: 100 }}>
        <Tooltip.Root>
          <Tooltip.Trigger
            delay={0}
            render={<Button iconOnly aria-label="Bold" />}
          />
          <Tooltip.Popup>Bold</Tooltip.Popup>
        </Tooltip.Root>
      </div>,
    );
    const trigger = screen.getByRole("button", { name: "Bold" });
    await userEvent.hover(trigger);
    const popup = await screen.findByText("Bold", { selector: "[data-side]" });
    await settle();
    expect(popup.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      trigger.getBoundingClientRect().top,
    );
    expect(getComputedStyle(popup).backgroundColor).toBe(themeColor("white"));
    expect(getComputedStyle(popup).color).toBe(themeColor("black"));
    expect(getComputedStyle(popup).borderTopWidth).toBe("0px");
  });
});

describe("Toggle", () => {
  it("reads in the brand color when pressed", async () => {
    render(
      <Toggle aria-label="Bold" defaultPressed>
        B
      </Toggle>,
    );
    const toggle = screen.getByRole("button", { name: "Bold" });
    // The pointer may still rest where an earlier test left it.
    await userEvent.unhover(toggle);
    await settle();
    expect(getComputedStyle(toggle).backgroundColor).toBe(
      themeColor("primary-3"),
    );
    expect(getComputedStyle(toggle).color).toBe(themeColor("primary-11"));
  });

  it("tells a pressed toolbar toggle apart from a hovered button", async () => {
    render(
      <Toolbar.Root aria-label="Formatting">
        <Toolbar.Toggle iconOnly aria-label="Bold" defaultPressed>
          B
        </Toolbar.Toggle>
        <Toolbar.Button iconOnly aria-label="Clear">
          C
        </Toolbar.Button>
      </Toolbar.Root>,
    );
    const clear = screen.getByRole("button", { name: "Clear" });
    await userEvent.hover(clear);
    await settle();
    const bold = screen.getByRole("button", { name: "Bold" });
    expect(getComputedStyle(bold).backgroundColor).toBe(
      themeColor("primary-4"),
    );
    expect(getComputedStyle(clear).backgroundColor).toBe(
      themeColor("neutral-5"),
    );
  });
});

describe("Select", () => {
  it("lines the chosen item's text up with the trigger's value", async () => {
    // Base UI only lines the list up on the trigger with room around it;
    // at the viewport's edge it opens below instead.
    render(
      <div style={{ padding: 100 }}>
        <Select.Root defaultValue="week">
          <Select.Trigger aria-label="Period" />
          <Select.Popup>
            <Select.Item value="day">Day</Select.Item>
            <Select.Item value="week">Week</Select.Item>
            <Select.Item value="month">Month</Select.Item>
          </Select.Popup>
        </Select.Root>
      </div>,
    );
    const trigger = screen.getByRole("combobox", { name: "Period" });
    const value = trigger.firstElementChild!.getBoundingClientRect();
    await userEvent.click(trigger);
    const option = await screen.findByRole("option", { name: "Week" });
    await settle();
    const text = option.firstElementChild!.getBoundingClientRect();
    expect(text.left).toBeCloseTo(value.left, 0);
    // Within the trigger's 1px border, which Base UI doesn't account for.
    expect(
      Math.abs(text.top + text.height / 2 - (value.top + value.height / 2)),
    ).toBeLessThanOrEqual(1);
    // Covering the trigger evenly on both sides.
    const popup = option.closest("[data-side]")!.getBoundingClientRect();
    const box = trigger.getBoundingClientRect();
    expect(box.left - popup.left).toBe(popup.right - box.right);
    expect(box.left - popup.left).toBeGreaterThan(0);
    // The same size, so the text doesn't jump as the list opens.
    expect(getComputedStyle(option.firstElementChild!).fontSize).toBe(
      getComputedStyle(trigger.firstElementChild!).fontSize,
    );
  });

  it("shows the placeholder in the subtle color", () => {
    render(
      <Select.Root>
        <Select.Trigger aria-label="Period" placeholder="Choose a period" />
        <Select.Popup>
          <Select.Item value="day">Day</Select.Item>
        </Select.Popup>
      </Select.Root>,
    );
    expect(getComputedStyle(screen.getByText("Choose a period")).color).toBe(
      themeColor("foreground-subtle"),
    );
  });
});
