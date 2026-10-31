import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "./checkbox";
import { Field } from "./field";
import { Label } from "./label";
import { Switch } from "./switch";

describe("Label", () => {
  it("names and toggles a wrapped checkbox", async () => {
    render(
      <Label>
        <Checkbox />
        Remember me
      </Label>,
    );
    const checkbox = screen.getByRole("checkbox", { name: "Remember me" });
    await userEvent.click(screen.getByText("Remember me"));
    expect(checkbox).toHaveAttribute("aria-checked", "true");
  });

  it("names a switch inside a Field", async () => {
    render(
      <Field.Root>
        <Field.Label>
          <Switch />
          Show timestamps
        </Field.Label>
      </Field.Root>,
    );
    const toggle = screen.getByRole("switch", { name: "Show timestamps" });
    await userEvent.click(screen.getByText("Show timestamps"));
    expect(toggle).toHaveAttribute("aria-checked", "true");
  });

  it("renders a different element through the render prop", () => {
    render(<Label render={<span />}>Text</Label>);
    expect(screen.getByText("Text").tagName).toBe("SPAN");
  });
});
