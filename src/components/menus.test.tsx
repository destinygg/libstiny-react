import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContextMenu } from "./context-menu";
import { Kbd } from "./kbd";
import { Menu } from "./menu";
import { ScrollArea } from "./scroll-area";

describe("ContextMenu", () => {
  it("opens on right-click and runs an item", async () => {
    const onClick = vi.fn();
    render(
      <ContextMenu.Root>
        <ContextMenu.Trigger>A chat message</ContextMenu.Trigger>
        <ContextMenu.Popup>
          <Menu.Item onClick={onClick}>
            Mention
            <Kbd className="ml-auto">M</Kbd>
          </Menu.Item>
        </ContextMenu.Popup>
      </ContextMenu.Root>,
    );
    fireEvent.contextMenu(screen.getByText("A chat message"));
    const item = await screen.findByRole("menuitem", { name: /Mention/ });
    await userEvent.click(item);
    expect(onClick).toHaveBeenCalled();
  });
});

describe("ScrollArea", () => {
  it("passes props to the scrolling element", () => {
    render(
      <ScrollArea viewportProps={{ "aria-label": "Chat" } as object}>
        <p>Hello</p>
      </ScrollArea>,
    );
    expect(screen.getByText("Hello").closest("[aria-label]")).toHaveAttribute(
      "aria-label",
      "Chat",
    );
  });
});
