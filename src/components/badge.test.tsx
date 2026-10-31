import { render, screen } from "@testing-library/react";
import { Badge } from "./badge";

describe("Badge", () => {
  it("defaults to the primary intent", () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText("New")).toHaveClass(
      "bg-primary-3",
      "text-primary-11",
    );
  });

  it("applies the requested intent", () => {
    render(<Badge intent="success">Live</Badge>);
    expect(screen.getByText("Live")).toHaveClass("bg-success-3");
  });

  it("renders a link through the render prop", () => {
    render(<Badge render={<a href="/live" />}>Live</Badge>);
    const link = screen.getByRole("link", { name: "Live" });
    expect(link).toHaveClass("bg-primary-3");
  });

  it("has a small size for counts", () => {
    render(<Badge size="sm">3</Badge>);
    const badge = screen.getByText("3");
    expect(badge).toHaveClass("h-5");
    expect(badge).not.toHaveClass("h-6");
  });
});
