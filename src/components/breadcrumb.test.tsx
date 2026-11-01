import { render, screen, within } from "@testing-library/react";
import { Breadcrumb } from "./breadcrumb";

describe("Breadcrumb", () => {
  it("is a named nav around a list, ending in the current page", () => {
    render(
      <Breadcrumb.Root>
        <Breadcrumb.Link href="/auction">Auction</Breadcrumb.Link>
        <Breadcrumb.Link href="/auction/history">History</Breadcrumb.Link>
        <Breadcrumb.Current>Design #42</Breadcrumb.Current>
      </Breadcrumb.Root>,
    );
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    const items = within(nav).getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(within(items[0]!).getByRole("link")).toHaveAttribute(
      "href",
      "/auction",
    );
    expect(screen.getByText("Design #42")).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("takes a custom label", () => {
    render(
      <Breadcrumb.Root aria-label="You are here">
        <Breadcrumb.Current>Home</Breadcrumb.Current>
      </Breadcrumb.Root>,
    );
    expect(
      screen.getByRole("navigation", { name: "You are here" }),
    ).toBeVisible();
  });
});
