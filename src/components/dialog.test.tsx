import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";
import { Dialog } from "./dialog";

function Example() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button />}>Open</Dialog.Trigger>
      <Dialog.Popup>
        <Dialog.Header>
          <Dialog.Title>Delete message</Dialog.Title>
          <Dialog.Description>This can't be undone.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Actions>
          <Dialog.Close render={<Button intent="secondary" />}>
            Cancel
          </Dialog.Close>
        </Dialog.Actions>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

describe("Dialog", () => {
  it("opens from the trigger with an accessible name and description", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveAccessibleName("Delete message");
    expect(dialog).toHaveAccessibleDescription("This can't be undone.");
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Open" });
    await userEvent.click(trigger);
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(trigger).toHaveFocus();
  });

  it("closes from the Close part", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.click(
      await screen.findByRole("button", { name: "Cancel" }),
    );
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("applies the size variant to the popup", async () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Popup size="sm">
          <Dialog.Title>Small</Dialog.Title>
        </Dialog.Popup>
      </Dialog.Root>,
    );
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveClass("max-w-md", "p-6");
    expect(dialog).not.toHaveClass("max-w-2xl", "p-8");
  });

  it("closes from the CloseButton, labelled Close by default", async () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Popup>
          <Dialog.Header>
            <Dialog.Title>Settings</Dialog.Title>
          </Dialog.Header>
          <Dialog.CloseButton />
        </Dialog.Popup>
      </Dialog.Root>,
    );
    await userEvent.click(await screen.findByRole("button", { name: "Close" }));
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
