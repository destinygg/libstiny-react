import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";
import { Drawer } from "./drawer";

function OffCanvas(props: { swipeDirection?: "left" | "right" }) {
  return (
    <Drawer.Root {...props}>
      <Drawer.Trigger render={<Button />}>Menu</Drawer.Trigger>
      <Drawer.Popup aria-label="Site menu">
        <Drawer.CloseButton />
        <Drawer.Nav>
          <Drawer.Section title="Community">
            <Drawer.Item href="/youtube" active>
              YouTube
            </Drawer.Item>
            <Drawer.Item href="/kick">Kick</Drawer.Item>
          </Drawer.Section>
        </Drawer.Nav>
      </Drawer.Popup>
    </Drawer.Root>
  );
}

async function open(props: { swipeDirection?: "left" | "right" } = {}) {
  render(<OffCanvas {...props} />);
  await userEvent.click(screen.getByRole("button", { name: "Menu" }));
  return screen.findByRole("dialog", { name: "Site menu" });
}

describe("Drawer", () => {
  it("opens from the left by default", async () => {
    const popup = await open();
    expect(popup).toHaveAttribute("data-swipe-direction", "left");
    expect(popup).toHaveClass("data-[swipe-direction=left]:border-r");
  });

  it("opens from the right with swipeDirection", async () => {
    const popup = await open({ swipeDirection: "right" });
    expect(popup).toHaveAttribute("data-swipe-direction", "right");
  });

  it("closes from the CloseButton and on Escape", async () => {
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("marks the active item as the current page", async () => {
    await open();
    const active = screen.getByRole("link", { name: "YouTube" });
    expect(active).toHaveAttribute("aria-current", "page");
    expect(active).toHaveAttribute("data-active");
    expect(screen.getByRole("link", { name: "Kick" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("names each section's group with its title, inside a nav", async () => {
    await open();
    const group = screen.getByRole("group", { name: "Community" });
    expect(group.closest("nav")).not.toBeNull();
  });

  it("renders inline as a Panel", () => {
    render(
      <Drawer.Panel data-testid="panel">
        <Drawer.Item render={<button type="button" />}>Overview</Drawer.Item>
        <Drawer.ActionFooter>
          <Button>Exit</Button>
        </Drawer.ActionFooter>
      </Drawer.Panel>,
    );
    expect(screen.getByTestId("panel")).toHaveClass("bg-surface", "border-r");
    expect(screen.getByRole("button", { name: "Overview" })).toHaveClass(
      "h-10",
    );
  });
});
