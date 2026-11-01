import { render, screen } from "@testing-library/react";
import { Alert } from "./alert";

describe("Alert", () => {
  it("renders its parts with no role by default", () => {
    render(
      <Alert.Root data-testid="alert">
        <Alert.Content>
          <Alert.Title>Subscription ending</Alert.Title>
          <Alert.Description>It ends in 3 days.</Alert.Description>
        </Alert.Content>
        <Alert.Actions>
          <button type="button">Renew</button>
        </Alert.Actions>
      </Alert.Root>,
    );
    expect(screen.getByTestId("alert")).not.toHaveAttribute("role");
    expect(screen.getByText("Subscription ending")).toBeVisible();
    expect(screen.getByRole("button", { name: "Renew" })).toBeVisible();
  });

  it("can be announced, and takes an intent", () => {
    render(
      <Alert.Root role="alert" intent="danger">
        <Alert.Title>Payment failed</Alert.Title>
      </Alert.Root>,
    );
    expect(screen.getByRole("alert")).toHaveClass("bg-danger-3");
  });

  it("renders the title as a heading when asked", () => {
    render(
      <Alert.Root>
        <Alert.Title render={<h2 />}>Maintenance tonight</Alert.Title>
      </Alert.Root>,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Maintenance tonight" }),
    ).toBeVisible();
  });
});
