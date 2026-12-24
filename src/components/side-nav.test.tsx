import { render, screen } from "@testing-library/react";
import { SideNav } from "./side-nav";

function Nav() {
  return (
    <SideNav.Root aria-label="Settings">
      <SideNav.Item href="#overview" active>
        Overview
      </SideNav.Item>
      <SideNav.Group>
        <SideNav.GroupLabel>Chat</SideNav.GroupLabel>
        <SideNav.Item href="#emotes">Emotes</SideNav.Item>
        <SideNav.Item href="#filters">Filters</SideNav.Item>
      </SideNav.Group>
    </SideNav.Root>
  );
}

describe("SideNav", () => {
  it("is a named nav, with the active item marked as the current page", () => {
    render(<Nav />);
    expect(screen.getByRole("navigation", { name: "Settings" })).toBeVisible();
    const overview = screen.getByRole("link", { name: "Overview" });
    expect(overview).toHaveAttribute("aria-current", "page");
    expect(overview).toHaveAttribute("data-active");
    expect(screen.getByRole("link", { name: "Emotes" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("names a group by its label, with its items inside", () => {
    render(<Nav />);
    const group = screen.getByRole("group", { name: "Chat" });
    expect(group).toContainElement(
      screen.getByRole("link", { name: "Filters" }),
    );
  });

  it("gives every item an icon, a hidden default unless one is passed", () => {
    render(
      <SideNav.Root aria-label="Settings">
        <SideNav.Item href="#a">Plain</SideNav.Item>
        <SideNav.Item href="#b" icon={<svg data-testid="custom" />}>
          Custom
        </SideNav.Item>
      </SideNav.Root>,
    );
    const plain = screen.getByRole("link", { name: "Plain" });
    expect(plain.querySelector("svg")).toHaveAttribute("aria-hidden");
    const custom = screen.getByRole("link", { name: "Custom" });
    expect(custom.querySelectorAll("svg")).toHaveLength(1);
    expect(custom.firstElementChild).toBe(screen.getByTestId("custom"));
  });

  it("has nothing to collapse", () => {
    render(<Nav />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
