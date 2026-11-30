import { render, screen } from "@testing-library/react";
import { Card } from "./card";

describe("Card", () => {
  it("renders its parts", () => {
    render(
      <Card.Root>
        <Card.Header>
          <Card.Title>Title</Card.Title>
          <Card.Description>Subtitle</Card.Description>
        </Card.Header>
        <Card.Content>Body</Card.Content>
      </Card.Root>,
    );
    expect(screen.getByRole("heading", { name: "Title" })).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
  });

  it("exposes prominent as a data attribute for its parts to style against", () => {
    const { container } = render(<Card.Root prominent />);
    expect(container.firstChild).toHaveAttribute("data-prominent");
  });

  it("changes the title's heading level through the render prop", () => {
    render(<Card.Title render={<h2 />}>Title</Card.Title>);
    const heading = screen.getByRole("heading", { level: 2, name: "Title" });
    expect(heading).toHaveClass("text-display-100");
  });

  it("merges a consumer className over the defaults", () => {
    render(<Card.Content className="text-body-300">Body</Card.Content>);
    const content = screen.getByText("Body");
    expect(content).toHaveClass("text-body-300", "flex-1");
    expect(content).not.toHaveClass("text-body-200");
  });

  it("has a horizontal separator", () => {
    render(
      <Card.Root>
        <Card.Separator />
      </Card.Root>,
    );
    expect(screen.getByRole("separator")).toHaveAttribute(
      "aria-orientation",
      "horizontal",
    );
  });
});
