import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SegmentedControl } from "./segmented-control";

function Filter(props: { fullWidth?: boolean }) {
  return (
    <SegmentedControl.Root aria-label="Show" defaultValue="all" {...props}>
      <SegmentedControl.Item value="all">All</SegmentedControl.Item>
      <SegmentedControl.Item value="open">Open</SegmentedControl.Item>
      <SegmentedControl.Item value="winners" intent="accent">
        Winners
      </SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}

describe("SegmentedControl", () => {
  it("is a radio group named by its items' text", () => {
    render(<Filter />);
    expect(screen.getByRole("radiogroup", { name: "Show" })).toBeVisible();
    expect(screen.getByRole("radio", { name: "All" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("keeps one item chosen when the chosen one is clicked again", async () => {
    render(<Filter />);
    const all = screen.getByRole("radio", { name: "All" });
    await userEvent.click(all);
    expect(all).toHaveAttribute("aria-checked", "true");
    await userEvent.click(screen.getByRole("radio", { name: "Open" }));
    expect(all).toHaveAttribute("aria-checked", "false");
  });

  it("moves with the arrow keys", async () => {
    render(<Filter />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Open" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("uses the accent colors for an accent item", () => {
    render(<Filter />);
    expect(screen.getByRole("radio", { name: "Winners" }).className).toContain(
      "data-checked:bg-primary-3",
    );
  });

  it("stretches when fullWidth", () => {
    render(<Filter fullWidth />);
    const root = screen.getByRole("radiogroup");
    expect(root).toHaveAttribute("data-full-width");
    expect(root).toHaveClass("w-full");
  });
});
