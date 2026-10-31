import { render, screen } from "@testing-library/react";
import { Spinner } from "./spinner";

describe("Spinner", () => {
  it("is hidden from assistive technology by default", () => {
    const { container } = render(<Spinner />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden");
  });

  it("becomes an image when labelled", () => {
    render(<Spinner aria-label="Loading messages" />);
    expect(
      screen.getByRole("img", { name: "Loading messages" }),
    ).not.toHaveAttribute("aria-hidden");
  });
});
