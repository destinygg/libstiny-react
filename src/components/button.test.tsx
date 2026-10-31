import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

describe("Button", () => {
  it("renders a native button with the default intent and size", () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveClass("bg-primary-9", "h-10");
  });

  it("applies intent and size variants", () => {
    render(
      <Button intent="danger" size="lg" iconOnly>
        Delete
      </Button>,
    );
    expect(screen.getByRole("button")).toHaveClass(
      "bg-danger-9",
      "h-12",
      "aspect-square",
    );
  });

  it("lets a consumer className override the defaults", () => {
    render(<Button className="bg-success-9 px-8">Go</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("bg-success-9", "px-8");
    expect(button).not.toHaveClass("bg-primary-9", "px-4");
  });

  it("accepts className as a function of state", () => {
    render(
      <Button disabled className={(state) => (state.disabled ? "is-off" : "")}>
        Go
      </Button>,
    );
    expect(screen.getByRole("button")).toHaveClass("is-off", "bg-primary-9");
  });

  it("marks disabled buttons and ignores clicks", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Go
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("data-disabled");
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders as a link through the render prop", () => {
    render(
      <Button nativeButton={false} render={<a href="/home" />}>
        Home
      </Button>,
    );
    const link = screen.getByRole("button", { name: "Home" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveClass("bg-primary-9");
  });

  describe("loading", () => {
    it("ignores clicks but stays focusable and named", async () => {
      const onClick = vi.fn();
      render(
        <Button loading onClick={onClick}>
          Save
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Save" });
      expect(button).toHaveAttribute("aria-busy", "true");
      expect(button).toHaveAttribute("data-loading");
      await userEvent.click(button);
      expect(onClick).not.toHaveBeenCalled();
      await userEvent.tab();
      expect(button).toHaveFocus();
    });

    it("keeps the content in place behind a spinner", () => {
      render(<Button loading>Save</Button>);
      const button = screen.getByRole("button");
      expect(screen.getByText("Save")).toHaveClass("opacity-0");
      expect(button.querySelector("svg[aria-hidden]")).not.toBeNull();
    });

    it("renders the content directly when not loading", () => {
      render(<Button>Save</Button>);
      const button = screen.getByRole("button");
      expect(button).not.toHaveAttribute("aria-busy");
      expect(button.querySelector("svg")).toBeNull();
    });
  });
});
