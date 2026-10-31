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
});
