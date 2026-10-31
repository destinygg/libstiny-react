import { render, screen } from "@testing-library/react";
import { Field } from "./field";
import { Input } from "./input";

describe("Field and Input", () => {
  it("labels the input and links the description", () => {
    render(
      <Field.Root>
        <Field.Label>Username</Field.Label>
        <Input />
        <Field.Description>Shown in chat</Field.Description>
      </Field.Root>,
    );
    const input = screen.getByLabelText("Username");
    expect(input).toHaveAccessibleDescription("Shown in chat");
  });

  it("marks the input invalid and shows the error", () => {
    render(
      <Field.Root invalid>
        <Field.Label>Email</Field.Label>
        <Input />
        <Field.Error match>Enter a valid email</Field.Error>
      </Field.Root>,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("data-invalid");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Enter a valid email")).toBeInTheDocument();
  });
});
