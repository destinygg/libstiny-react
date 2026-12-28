import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

describe("SideNav.Search", () => {
  function SearchNav({ onOpen }: { onOpen?: (page: string) => void }) {
    const open = (page: string) => (event: { preventDefault(): void }) => {
      event.preventDefault();
      onOpen?.(page);
    };
    return (
      <SideNav.Root aria-label="Admin">
        <SideNav.Search />
        <SideNav.Item href="#overview" onClick={open("overview")}>
          Overview
        </SideNav.Item>
        <SideNav.Group>
          <SideNav.GroupLabel>Chat</SideNav.GroupLabel>
          <SideNav.Item
            href="#moderation"
            keywords={["ban", "mute"]}
            onClick={open("moderation")}
          >
            Moderation
          </SideNav.Item>
          <SideNav.Item href="#emotes" onClick={open("emotes")}>
            <span>Emotes</span>
            <span>12</span>
          </SideNav.Item>
        </SideNav.Group>
        <SideNav.Group>
          <SideNav.GroupLabel>Shop</SideNav.GroupLabel>
          <SideNav.Item href="#cafe" onClick={open("cafe")}>
            Café menu
          </SideNav.Item>
        </SideNav.Group>
      </SideNav.Root>
    );
  }

  const shown = () =>
    screen.queryAllByRole("link").map((link) => link.textContent);

  it("is optional: without one there's no search box", () => {
    render(<Nav />);
    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(3);
  });

  it("filters items by label as you type, ignoring case and accents", async () => {
    render(<SearchNav />);
    const search = screen.getByRole("searchbox", { name: "Search pages" });
    expect(search).toHaveAttribute("placeholder", "Search pages");
    await userEvent.type(search, "EMO");
    expect(shown()).toEqual(["Emotes12"]);
    await userEvent.clear(search);
    await userEvent.type(search, "cafe");
    expect(shown()).toEqual(["Café menu"]);
  });

  it("matches keywords, and every word typed", async () => {
    render(<SearchNav />);
    const search = screen.getByRole("searchbox");
    await userEvent.type(search, "ban");
    expect(shown()).toEqual(["Moderation"]);
    await userEvent.clear(search);
    await userEvent.type(search, "menu caf");
    expect(shown()).toEqual(["Café menu"]);
  });

  it("hides the items left out, and announces how many match", async () => {
    render(<SearchNav />);
    await userEvent.type(screen.getByRole("searchbox"), "o");
    expect(screen.getByRole("status")).toHaveTextContent("3 pages");
    await userEvent.type(screen.getByRole("searchbox"), "verv");
    expect(screen.getByRole("status")).toHaveTextContent("1 page");
    expect(screen.getByText("Moderation").closest("a")).toHaveAttribute(
      "hidden",
    );
  });

  it("says so when nothing matches", async () => {
    render(<SearchNav />);
    await userEvent.type(screen.getByRole("searchbox"), "zzz");
    expect(shown()).toEqual([]);
    expect(screen.getByText("No pages match", { selector: "p" })).toBeVisible();
    expect(screen.getByRole("status")).toHaveTextContent("No pages match");
  });

  it("opens the first match on Enter and moves to it on the down arrow", async () => {
    const onOpen = vi.fn();
    render(<SearchNav onOpen={onOpen} />);
    const search = screen.getByRole("searchbox");
    await userEvent.type(search, "mot{Enter}");
    expect(onOpen).toHaveBeenCalledWith("emotes");
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("link", { name: /Emotes/ })).toHaveFocus();
  });

  it("clears from its button, which only shows once there's text", async () => {
    render(<SearchNav />);
    const search = screen.getByRole("searchbox");
    expect(
      screen.queryByRole("button", { name: "Clear search" }),
    ).not.toBeInTheDocument();
    await userEvent.type(search, "zzz");
    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(search).toHaveValue("");
    expect(search).toHaveFocus();
    expect(shown()).toHaveLength(4);
  });

  it("clears on Escape without letting the key through", async () => {
    const onKeyDown = vi.fn();
    render(
      <div onKeyDown={onKeyDown}>
        <SearchNav />
      </div>,
    );
    const search = screen.getByRole("searchbox");
    await userEvent.type(search, "zzz");
    onKeyDown.mockClear();
    await userEvent.keyboard("{Escape}");
    expect(search).toHaveValue("");
    expect(shown()).toHaveLength(4);
    expect(onKeyDown).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });
});
