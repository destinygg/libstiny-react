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
});
