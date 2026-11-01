import { render, screen } from "@testing-library/react";
import { Navbar } from "./navbar";

describe("Navbar", () => {
  it("is a header with a named nav and marks the current page", () => {
    render(
      <Navbar.Root>
        <Navbar.Links aria-label="Main">
          <Navbar.Item href="/" active>
            Home
          </Navbar.Item>
          <Navbar.Item href="/bigscreen">Big Screen</Navbar.Item>
          <Navbar.IconItem href="https://x.com" aria-label="X" />
        </Navbar.Links>
        <Navbar.Actions>
          <Navbar.User>Destiny</Navbar.User>
        </Navbar.Actions>
      </Navbar.Root>,
    );
    expect(screen.getByRole("banner")).toBeVisible();
    expect(screen.getByRole("navigation", { name: "Main" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "X" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Destiny" })).toHaveAttribute(
      "type",
      "button",
    );
  });
});
