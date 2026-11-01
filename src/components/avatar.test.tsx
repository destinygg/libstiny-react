import { render, screen } from "@testing-library/react";
import { Avatar, defaultAvatarSrc } from "./avatar";

describe("Avatar", () => {
  it("shows buddy when there's no photo", () => {
    const { container } = render(<Avatar />);
    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      defaultAvatarSrc,
    );
  });

  it("is decorative by default and takes an alt", () => {
    const { container, rerender } = render(<Avatar />);
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
    rerender(<Avatar alt="Destiny" />);
    expect(screen.getByRole("img", { name: "Destiny" })).toBeVisible();
  });

  it("never shows initials or other text", () => {
    const { container } = render(<Avatar alt="Destiny" />);
    expect(container.textContent).toBe("");
  });
});
