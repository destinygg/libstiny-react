import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";
import { Popover, type PopoverPopupProps } from "./popover";

function Example(props: PopoverPopupProps) {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button />}>Info</Popover.Trigger>
      <Popover.Popup {...props}>
        <Popover.Title>Flair</Popover.Title>
        <Popover.Description>Shown next to your name.</Popover.Description>
        <Popover.CloseButton />
      </Popover.Popup>
    </Popover.Root>
  );
}

async function open(props: PopoverPopupProps = {}) {
  render(<Example {...props} />);
  await userEvent.click(screen.getByRole("button", { name: "Info" }));
  return screen.findByRole("dialog");
}

describe("Popover", () => {
  it("opens from the trigger, named and described by its parts", async () => {
    const popup = await open();
    expect(popup).toHaveAccessibleName("Flair");
    expect(popup).toHaveAccessibleDescription("Shown next to your name.");
  });

  it("draws an arrow unless turned off", async () => {
    const popup = await open();
    expect(popup.querySelector("[data-side]:not([role])")).not.toBeNull();
  });

  it("leaves the arrow out with arrow={false}", async () => {
    const popup = await open({ arrow: false });
    expect(popup.querySelector("[data-side]:not([role])")).toBeNull();
  });

  it("closes from the CloseButton, labelled Close by default", async () => {
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    await open();
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(screen.getByRole("button", { name: "Info" })).toHaveFocus();
  });
});
