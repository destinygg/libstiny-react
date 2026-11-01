import { render, screen } from "@testing-library/react";
import { Empty } from "./empty";

describe("Empty", () => {
  it("renders its parts, with the icon hidden from assistive technology", () => {
    render(
      <Empty.Root data-testid="empty" fill>
        <Empty.Icon data-testid="icon">
          <svg />
        </Empty.Icon>
        <Empty.Title>No messages yet</Empty.Title>
        <Empty.Description>Mentions show up here.</Empty.Description>
        <Empty.Action>
          <button type="button">Open chat</button>
        </Empty.Action>
      </Empty.Root>,
    );
    expect(screen.getByTestId("icon")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByText("No messages yet")).toBeVisible();
    expect(screen.getByRole("button", { name: "Open chat" })).toBeVisible();
    expect(screen.getByTestId("empty")).toHaveClass("flex-1");
  });
});
