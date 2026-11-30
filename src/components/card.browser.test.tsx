import { render, screen } from "@testing-library/react";
import { themeColor } from "../test/style";
import { Card, type CardRootProps } from "./card";

function SectionedCard(props: CardRootProps) {
  return (
    <Card.Root style={{ width: 384 }} data-testid="card" {...props}>
      <Card.Content>Body</Card.Content>
      <Card.Separator />
      <Card.Footer>Footer</Card.Footer>
    </Card.Root>
  );
}

describe("Card.Separator", () => {
  it("runs from edge to edge, spaced like the card's padding", () => {
    render(<SectionedCard />);
    const card = screen.getByTestId("card");
    const separator = screen.getByRole("separator").getBoundingClientRect();
    const box = card.getBoundingClientRect();
    // Inside the card's 1px border on both sides.
    expect(separator.left).toBe(box.left + 1);
    expect(separator.width).toBe(card.clientWidth);
    expect(separator.height).toBe(1);
    const padding = parseFloat(getComputedStyle(card).paddingTop);
    expect(padding).toBe(24);
    const body = screen.getByText("Body").getBoundingClientRect();
    const footer = screen.getByText("Footer").getBoundingClientRect();
    expect(separator.top - body.bottom).toBe(padding);
    expect(footer.top - separator.bottom).toBe(padding);
  });

  it("still reaches the edges when the card's padding changes", () => {
    render(<SectionedCard className="[--card-padding:--spacing(4)]" />);
    const card = screen.getByTestId("card");
    expect(getComputedStyle(card).paddingLeft).toBe("16px");
    const separator = screen.getByRole("separator").getBoundingClientRect();
    expect(separator.left).toBe(card.getBoundingClientRect().left + 1);
    expect(separator.width).toBe(card.clientWidth);
  });

  it("is fainter than the card's border, blue in a prominent card", () => {
    const { unmount } = render(<SectionedCard />);
    expect(
      getComputedStyle(screen.getByRole("separator")).backgroundColor,
    ).toBe(themeColor("neutral-4"));
    unmount();
    render(<SectionedCard prominent />);
    expect(
      getComputedStyle(screen.getByRole("separator")).backgroundColor,
    ).toBe(themeColor("primary-5"));
  });
});
