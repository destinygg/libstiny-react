import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";
import { Menu } from "./menu";

async function open() {
  await userEvent.click(screen.getByRole("button", { name: "Actions" }));
  return screen.findByRole("menu");
}

describe("Menu", () => {
  it("runs an item's action and closes", async () => {
    const onClick = vi.fn();
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button />}>Actions</Menu.Trigger>
        <Menu.Popup>
          <Menu.Item onClick={onClick}>Delete message</Menu.Item>
        </Menu.Popup>
      </Menu.Root>,
    );
    await open();
    await userEvent.click(
      screen.getByRole("menuitem", { name: "Delete message" }),
    );
    expect(onClick).toHaveBeenCalled();
    await vi.waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("moves between items with the arrow keys, including disabled ones", async () => {
    const onClick = vi.fn();
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button />}>Actions</Menu.Trigger>
        <Menu.Popup>
          <Menu.Item>One</Menu.Item>
          <Menu.Item disabled onClick={onClick}>
            Two
          </Menu.Item>
          <Menu.Item>Three</Menu.Item>
        </Menu.Popup>
      </Menu.Root>,
    );
    screen.getByRole("button", { name: "Actions" }).focus();
    await userEvent.keyboard("{ArrowDown}");
    await screen.findByRole("menu");
    await vi.waitFor(() =>
      expect(screen.getByRole("menuitem", { name: "One" })).toHaveFocus(),
    );
    // Disabled items stay reachable, so they can be discovered, but don't run.
    await userEvent.keyboard("{ArrowDown}");
    const two = screen.getByRole("menuitem", { name: "Two" });
    expect(two).toHaveFocus();
    expect(two).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Three" })).toHaveFocus();
  });

  it("styles danger items", async () => {
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button />}>Actions</Menu.Trigger>
        <Menu.Popup>
          <Menu.Item intent="danger">Ban</Menu.Item>
        </Menu.Popup>
      </Menu.Root>,
    );
    await open();
    expect(screen.getByRole("menuitem", { name: "Ban" })).toHaveClass(
      "text-danger-11",
    );
  });

  it("renders link items as links", async () => {
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button />}>Actions</Menu.Trigger>
        <Menu.Popup>
          <Menu.LinkItem href="/settings">Settings</Menu.LinkItem>
        </Menu.Popup>
      </Menu.Root>,
    );
    await open();
    const link = screen.getByRole("menuitem", { name: "Settings" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/settings");
  });

  it("toggles checkbox items and picks radio items, in labelled groups", async () => {
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button />}>Actions</Menu.Trigger>
        <Menu.Popup>
          <Menu.Group>
            <Menu.GroupLabel>Show</Menu.GroupLabel>
            <Menu.CheckboxItem closeOnClick={false}>Emotes</Menu.CheckboxItem>
          </Menu.Group>
          <Menu.RadioGroup defaultValue="sm">
            <Menu.GroupLabel>Size</Menu.GroupLabel>
            <Menu.RadioItem value="sm" closeOnClick={false}>
              Small
            </Menu.RadioItem>
            <Menu.RadioItem value="lg" closeOnClick={false}>
              Large
            </Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Popup>
      </Menu.Root>,
    );
    await open();
    expect(screen.getByRole("group", { name: "Show" })).toBeInTheDocument();
    const emotes = screen.getByRole("menuitemcheckbox", { name: "Emotes" });
    expect(emotes).toHaveAttribute("aria-checked", "false");
    await userEvent.click(emotes);
    expect(emotes).toHaveAttribute("aria-checked", "true");
    expect(emotes.querySelector("svg")).not.toBeNull();

    const large = screen.getByRole("menuitemradio", { name: "Large" });
    await userEvent.click(large);
    expect(large).toHaveAttribute("aria-checked", "true");
    expect(
      screen.getByRole("menuitemradio", { name: "Small" }),
    ).toHaveAttribute("aria-checked", "false");
  });

  it("opens a submenu from its trigger", async () => {
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button />}>Actions</Menu.Trigger>
        <Menu.Popup>
          <Menu.SubmenuRoot>
            <Menu.SubmenuTrigger>Mute for</Menu.SubmenuTrigger>
            <Menu.SubmenuPopup>
              <Menu.Item>1 hour</Menu.Item>
            </Menu.SubmenuPopup>
          </Menu.SubmenuRoot>
        </Menu.Popup>
      </Menu.Root>,
    );
    await open();
    await userEvent.click(screen.getByRole("menuitem", { name: "Mute for" }));
    expect(
      await screen.findByRole("menuitem", { name: "1 hour" }),
    ).toBeInTheDocument();
  });
});
