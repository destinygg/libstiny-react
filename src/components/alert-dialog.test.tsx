import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AlertDialog } from "./alert-dialog";
import { Button } from "./button";

function Example() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button intent="danger" />}>
        Ban user
      </AlertDialog.Trigger>
      <AlertDialog.Popup>
        <AlertDialog.Header>
          <AlertDialog.Title>Ban this user?</AlertDialog.Title>
          <AlertDialog.Description>They can appeal.</AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Actions>
          <AlertDialog.Close render={<Button intent="secondary" />}>
            Cancel
          </AlertDialog.Close>
          <AlertDialog.Close render={<Button intent="danger" />}>
            Ban
          </AlertDialog.Close>
        </AlertDialog.Actions>
      </AlertDialog.Popup>
    </AlertDialog.Root>
  );
}

async function open() {
  render(<Example />);
  await userEvent.click(screen.getByRole("button", { name: "Ban user" }));
  return screen.findByRole("alertdialog");
}

describe("AlertDialog", () => {
  it("opens as a small alertdialog with a name and description", async () => {
    const dialog = await open();
    expect(dialog).toHaveAccessibleName("Ban this user?");
    expect(dialog).toHaveAccessibleDescription("They can appeal.");
    expect(dialog).toHaveClass("max-w-md");
  });

  it("focuses the first action, so Cancel goes first", async () => {
    await open();
    await vi.waitFor(() =>
      expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus(),
    );
  });

  it("stays open when clicking outside", async () => {
    await open();
    await userEvent.click(document.body);
    // A regular Dialog would start closing here.
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(screen.getByRole("alertdialog")).not.toHaveAttribute(
      "data-ending-style",
    );
    expect(screen.getByRole("alertdialog")).toHaveAttribute("data-open");
  });

  it("closes on Escape", async () => {
    await open();
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() =>
      expect(screen.queryByRole("alertdialog")).toBeNull(),
    );
  });
});
