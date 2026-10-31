import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Field } from "./field";
import { Input, InputGroup, Textarea } from "./input";

describe("Input", () => {
  it("applies the size variant", () => {
    render(<Input aria-label="Name" size="sm" />);
    expect(screen.getByLabelText("Name")).toHaveClass("h-8", "text-body-200");
  });

  it("takes a Field's label and invalid state", () => {
    render(
      <Field.Root invalid>
        <Field.Label>Email</Field.Label>
        <Input />
      </Field.Root>,
    );
    expect(screen.getByLabelText("Email")).toHaveAttribute("data-invalid");
  });
});

describe("Textarea", () => {
  it("renders a textarea that a Field labels", async () => {
    const onValueChange = vi.fn();
    render(
      <Field.Root>
        <Field.Label>Bio</Field.Label>
        <Textarea onValueChange={onValueChange} />
      </Field.Root>,
    );
    const textarea = screen.getByLabelText("Bio");
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea).toHaveAttribute("rows", "3");
    await userEvent.type(textarea, "hi");
    expect(onValueChange).toHaveBeenLastCalledWith("hi", expect.anything());
  });
});

describe("InputGroup", () => {
  it("moves the box to the group and passes its size to the input", () => {
    render(
      <InputGroup size="lg" data-testid="group">
        <svg data-testid="icon" />
        <Input aria-label="Search" />
      </InputGroup>,
    );
    expect(screen.getByTestId("group")).toHaveClass("h-12", "border");
    const input = screen.getByLabelText("Search");
    expect(input).not.toHaveClass("border", "h-10", "h-12");
    expect(input).toHaveClass("h-full", "text-body-300");
  });

  it("focuses the input when the group is clicked outside it", async () => {
    render(
      <InputGroup>
        <svg data-testid="icon" />
        <Input aria-label="Search" />
      </InputGroup>,
    );
    await userEvent.click(screen.getByTestId("icon"));
    expect(screen.getByLabelText("Search")).toHaveFocus();
  });

  it("leaves a button in the group alone", async () => {
    const onClick = vi.fn();
    render(
      <InputGroup>
        <Input aria-label="Search" />
        <button onClick={onClick}>Clear</button>
      </InputGroup>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onClick).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Clear" })).toHaveFocus();
  });
});
