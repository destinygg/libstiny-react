import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Pagination, paginationRange } from "./pagination";

describe("paginationRange", () => {
  it.each([
    [1, 1, [1]],
    [1, 5, [1, 2, 3, 4, 5]],
    [4, 7, [1, 2, 3, 4, 5, 6, 7]],
    [1, 20, [1, 2, 3, 4, 5, null, 20]],
    [4, 20, [1, 2, 3, 4, 5, null, 20]],
    [5, 20, [1, null, 4, 5, 6, null, 20]],
    [17, 20, [1, null, 16, 17, 18, 19, 20]],
    [20, 20, [1, null, 16, 17, 18, 19, 20]],
  ])("page %i of %i", (page, count, expected) => {
    expect(paginationRange(page, count)).toEqual(expected);
  });

  it("always has 7 slots past 7 pages", () => {
    for (let page = 1; page <= 30; page++) {
      expect(paginationRange(page, 30)).toHaveLength(7);
      expect(paginationRange(page, 30)).toContain(page);
    }
  });
});

describe("Pagination", () => {
  it("is a named nav marking the current page", () => {
    render(
      <Pagination page={5} pageCount={20} getHref={(p) => `?page=${p}`} />,
    );
    const nav = screen.getByRole("navigation", { name: "Pagination" });
    expect(within(nav).getByRole("link", { name: "Page 5" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(nav).getByRole("link", { name: "Page 20" })).toHaveAttribute(
      "href",
      "?page=20",
    );
    expect(within(nav).getByRole("link", { name: /Next/ })).toHaveAttribute(
      "href",
      "?page=6",
    );
  });

  it("disables Previous on the first page", () => {
    render(<Pagination page={1} pageCount={3} getHref={(p) => `?page=${p}`} />);
    const previous = screen.getByText("Previous").closest("a")!;
    expect(previous).toHaveAttribute("aria-disabled", "true");
    expect(previous).not.toHaveAttribute("href");
  });

  it("calls onPageChange from buttons", async () => {
    const onPageChange = vi.fn();
    render(<Pagination page={2} pageCount={3} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Page 3" }));
    await userEvent.click(screen.getByRole("button", { name: /Previous/ }));
    expect(onPageChange.mock.calls).toEqual([[3], [1]]);
    // The current page does nothing.
    await userEvent.click(screen.getByRole("button", { name: "Page 2" }));
    expect(onPageChange).toHaveBeenCalledTimes(2);
  });
});
