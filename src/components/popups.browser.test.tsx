import { render, screen } from "@testing-library/react";
import { userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Button } from "./button";
import { Drawer } from "./drawer";
import { Menu } from "./menu";
import { Popover } from "./popover";

// Wait for the enter transitions to finish before measuring.
const settle = () => new Promise((resolve) => setTimeout(resolve, 400));

const rect = (element: Element) => element.getBoundingClientRect();

describe("Popover", () => {
  function Example({ className }: { className?: string }) {
    return (
      <div className={className}>
        <Popover.Root defaultOpen>
          <Popover.Trigger render={<Button />}>Info</Popover.Trigger>
          <Popover.Popup className="w-48">
            <Popover.Description>Details</Popover.Description>
          </Popover.Popup>
        </Popover.Root>
      </div>
    );
  }

  const arrowOf = (popup: HTMLElement) =>
    popup.querySelector<HTMLElement>("[data-side]:not([role])")!;

  it("points the arrow at the trigger from the popup's top edge", async () => {
    render(<Example className="p-16" />);
    const popup = await screen.findByRole("dialog");
    await settle();
    const arrow = rect(arrowOf(popup));
    const box = rect(popup);
    const trigger = rect(screen.getByRole("button", { name: "Info" }));
    // Overlaps the popup's 1px border so the border doesn't cut across it.
    expect(arrow.bottom).toBeCloseTo(box.top + 1, 0);
    expect(arrow.top).toBeGreaterThan(trigger.bottom);
    expect(arrow.left + arrow.width / 2).toBeCloseTo(
      trigger.left + trigger.width / 2,
      0,
    );
  });

  it("centers the arrow on the trigger from the side too", async () => {
    render(
      <div className="p-16">
        <Popover.Root defaultOpen>
          <Popover.Trigger render={<Button />}>Info</Popover.Trigger>
          <Popover.Popup side="right" className="w-48">
            <Popover.Description>Details</Popover.Description>
          </Popover.Popup>
        </Popover.Root>
      </div>,
    );
    const popup = await screen.findByRole("dialog");
    await settle();
    const arrow = rect(arrowOf(popup));
    const trigger = rect(screen.getByRole("button", { name: "Info" }));
    expect(arrow.right).toBeCloseTo(rect(popup).left + 1, 0);
    expect(arrow.top + arrow.height / 2).toBeCloseTo(
      trigger.top + trigger.height / 2,
      0,
    );
  });

  it("flips above the trigger, arrow and all, when there's no room below", async () => {
    render(
      <Example className="fixed inset-x-0 bottom-0 flex justify-center" />,
    );
    const popup = await screen.findByRole("dialog");
    await settle();
    expect(popup).toHaveAttribute("data-side", "top");
    const trigger = rect(screen.getByRole("button", { name: "Info" }));
    const arrow = rect(arrowOf(popup));
    expect(rect(popup).bottom).toBeLessThan(trigger.top);
    expect(arrow.top).toBeCloseTo(rect(popup).bottom - 1, 0);
  });
});

describe("Menu", () => {
  async function openMenu(children: React.ReactNode) {
    render(
      <Menu.Root defaultOpen>
        <Menu.Trigger render={<Button />}>Actions</Menu.Trigger>
        <Menu.Popup>{children}</Menu.Popup>
      </Menu.Root>,
    );
    const menu = await screen.findByRole("menu");
    await settle();
    return menu;
  }

  it("highlights the hovered item", async () => {
    await openMenu(<Menu.Item>Profile</Menu.Item>);
    const item = screen.getByRole("menuitem", { name: "Profile" });
    await userEvent.hover(item);
    await settle();
    const style = getComputedStyle(item);
    expect(style.backgroundColor).toBe(themeColor("neutral-3"));
    expect(style.color).toBe(themeColor("foreground"));
  });

  it("keeps a highlighted disabled item's text dim", async () => {
    await openMenu(<Menu.Item disabled>Delete account</Menu.Item>);
    const item = screen.getByRole("menuitem", { name: "Delete account" });
    await userEvent.hover(item);
    await settle();
    expect(item).toHaveAttribute("data-highlighted");
    expect(getComputedStyle(item).color).toBe(themeColor("foreground-subtle"));
  });

  it("spaces radio items like other items", async () => {
    await openMenu(
      <>
        <Menu.Group>
          <Menu.Item>A</Menu.Item>
          <Menu.Item>B</Menu.Item>
        </Menu.Group>
        <Menu.RadioGroup defaultValue="c">
          <Menu.RadioItem value="c">C</Menu.RadioItem>
          <Menu.RadioItem value="d">D</Menu.RadioItem>
        </Menu.RadioGroup>
      </>,
    );
    const top = (name: string) => rect(screen.getByText(name)).top;
    expect(top("D") - top("C")).toBe(top("B") - top("A"));
  });

  it("lines a submenu's first item up with its trigger", async () => {
    await openMenu(
      <Menu.SubmenuRoot>
        <Menu.SubmenuTrigger>Mute for</Menu.SubmenuTrigger>
        <Menu.SubmenuPopup>
          <Menu.Item>1 hour</Menu.Item>
        </Menu.SubmenuPopup>
      </Menu.SubmenuRoot>,
    );
    const trigger = screen.getByRole("menuitem", { name: "Mute for" });
    await userEvent.click(trigger);
    const first = await screen.findByRole("menuitem", { name: "1 hour" });
    await settle();
    expect(rect(first).top).toBeCloseTo(rect(trigger).top, 0);
    // Beside the parent menu, not over it.
    const parent = screen.getAllByRole("menu")[0]!;
    expect(rect(first).left).toBeGreaterThan(rect(parent).right);
  });
});

describe("Drawer", () => {
  async function openDrawer(swipeDirection: "left" | "right") {
    render(
      <Drawer.Root defaultOpen swipeDirection={swipeDirection}>
        <Drawer.Popup aria-label="Menu">
          <Drawer.Item href="#">Home</Drawer.Item>
        </Drawer.Popup>
      </Drawer.Root>,
    );
    const popup = await screen.findByRole("dialog");
    await settle();
    return popup;
  }

  it("rests against the left edge, above the page", async () => {
    const popup = await openDrawer("left");
    const box = rect(popup);
    expect(box.left).toBe(0);
    expect(box.height).toBe(window.innerHeight);
    const center = document.elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2,
    );
    expect(popup.contains(center)).toBe(true);
  });

  it("rests against the right edge with swipeDirection right", async () => {
    const popup = await openDrawer("right");
    expect(rect(popup).right).toBe(document.documentElement.clientWidth);
  });
});
