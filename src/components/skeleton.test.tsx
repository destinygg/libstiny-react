import { render } from "@testing-library/react";
import { Skeleton } from "./skeleton";

describe("Skeleton", () => {
  it("is hidden from assistive technology and takes a shape", () => {
    const { container } = render(<Skeleton className="size-8 rounded-full" />);
    const skeleton = container.firstElementChild!;
    expect(skeleton).toHaveAttribute("aria-hidden", "true");
    expect(skeleton).toHaveClass("size-8", "rounded-full");
    expect(skeleton).not.toHaveClass("h-4", "rounded-sm");
  });
});
