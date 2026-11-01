import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SideNav } from "./side-nav";

function Nav() {
  return (
    <SideNav.Root aria-label="Settings">
      <SideNav.Item href="#overview" active>
        Overview
      </SideNav.Item>
      <SideNav.Category>
        <SideNav.CategoryTrigger>Chat</SideNav.CategoryTrigger>
        <SideNav.CategoryPanel>
          <SideNav.Item href="#emotes">Emotes</SideNav.Item>
          <SideNav.Item href="#filters">Filters</SideNav.Item>
        </SideNav.CategoryPanel>
      </SideNav.Category>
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

  it("opens categories by default and collapses them from the trigger", async () => {
    render(<Nav />);
    const trigger = screen.getByRole("button", { name: "Chat" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Emotes" })).toBeVisible();

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("link", { name: "Emotes" }),
    ).not.toBeInTheDocument();
  });

  it("keeps a collapsed panel findable by the browser's page search", async () => {
    render(<Nav />);
    await userEvent.click(screen.getByRole("button", { name: "Chat" }));
    const emotes = screen.getByText("Emotes");
    expect(emotes.closest("[hidden]")).toHaveAttribute("hidden", "until-found");
  });
});
