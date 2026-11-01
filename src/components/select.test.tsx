import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Field } from "./field";
import { Select } from "./select";

function Period(props: { onValueChange?: (value: unknown) => void }) {
  return (
    <Select.Root defaultValue="week" name="period" {...props}>
      <Select.Label>Period</Select.Label>
      <Select.Trigger />
      <Select.Popup>
        <Select.Item value="day">Day</Select.Item>
        <Select.Item value="week">Week</Select.Item>
        <Select.Item value="month" disabled>
          Month
        </Select.Item>
      </Select.Popup>
    </Select.Root>
  );
}

describe("Select", () => {
  it("is named by its label and shows the chosen value", () => {
    render(<Period />);
    expect(screen.getByRole("combobox", { name: "Period" })).toHaveTextContent(
      "week",
    );
  });

  it("chooses an item and reports the value", async () => {
    const onValueChange = vi.fn();
    render(<Period onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(await screen.findByRole("option", { name: "Day" }));
    expect(onValueChange).toHaveBeenCalledWith("day", expect.anything());
    expect(screen.getByRole("combobox")).toHaveTextContent("day");
  });

  it("marks the chosen item as selected", async () => {
    render(<Period />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(await screen.findByRole("option", { name: "Week" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("option", { name: "Month" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("shows the label of an item, given the items", () => {
    render(
      <Select.Root
        defaultValue="week"
        items={[
          { value: "day", label: "Day" },
          { value: "week", label: "This week" },
        ]}
      >
        <Select.Trigger aria-label="Period" />
        <Select.Popup>
          <Select.Item value="week">This week</Select.Item>
        </Select.Popup>
      </Select.Root>,
    );
    expect(screen.getByRole("combobox")).toHaveTextContent("This week");
  });

  it("submits its value and turns invalid in a Field", () => {
    render(
      <form aria-label="Settings">
        <Field.Root invalid>
          <Period />
        </Field.Root>
      </form>,
    );
    const form = screen.getByRole("form") as HTMLFormElement;
    expect(new FormData(form).get("period")).toBe("week");
    expect(screen.getByRole("combobox")).toHaveAttribute("data-invalid");
  });
});
