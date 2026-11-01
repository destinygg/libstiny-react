import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Field } from "./field";
import { Fieldset } from "./fieldset";
import { Label } from "./label";
import { Radio, RadioGroup } from "./radio";

function Sizes(props: { onValueChange?: (value: unknown) => void }) {
  return (
    <RadioGroup aria-label="Size" defaultValue="md" {...props}>
      <Label>
        <Radio value="sm" />
        Small
      </Label>
      <Label>
        <Radio value="md" />
        Medium
      </Label>
      <Label>
        <Radio value="lg" disabled />
        Large
      </Label>
    </RadioGroup>
  );
}

describe("Radio", () => {
  it("names each radio from its label and checks the default", () => {
    render(<Sizes />);
    expect(screen.getByRole("radiogroup", { name: "Size" })).toBeVisible();
    expect(screen.getByRole("radio", { name: "Medium" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("radio", { name: "Small" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("selects on click and reports the value", async () => {
    const onValueChange = vi.fn();
    render(<Sizes onValueChange={onValueChange} />);
    await userEvent.click(screen.getByText("Small"));
    expect(screen.getByRole("radio", { name: "Small" })).toHaveAttribute(
      "data-checked",
    );
    expect(onValueChange).toHaveBeenCalledWith("sm", expect.anything());
  });

  it("moves the selection with the arrow keys, skipping disabled radios", async () => {
    render(<Sizes />);
    await userEvent.tab();
    expect(screen.getByRole("radio", { name: "Medium" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "Small" })).toHaveFocus();
    expect(screen.getByRole("radio", { name: "Small" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("is named by a Fieldset legend and submits through a Field", () => {
    render(
      <form aria-label="Settings">
        <Field.Root name="storage">
          <Fieldset.Root render={<RadioGroup defaultValue="ssd" />}>
            <Fieldset.Legend>Storage type</Fieldset.Legend>
            <Field.Item>
              <Field.Label>
                <Radio value="ssd" />
                SSD
              </Field.Label>
            </Field.Item>
            <Field.Item>
              <Field.Label>
                <Radio value="hdd" />
                HDD
              </Field.Label>
            </Field.Item>
          </Fieldset.Root>
        </Field.Root>
      </form>,
    );
    expect(
      screen.getByRole("radiogroup", { name: "Storage type" }),
    ).toBeVisible();
    expect(screen.getByRole("radio", { name: "HDD" })).toBeVisible();
    const form = screen.getByRole("form") as HTMLFormElement;
    expect(new FormData(form).get("storage")).toBe("ssd");
  });
});
