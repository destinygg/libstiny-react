import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Field } from "./field";
import { NumberField } from "./number-field";
import { Slider } from "./slider";
import { Progress } from "./progress";

describe("NumberField", () => {
  it("is labelled by a Field and steps with its buttons", async () => {
    render(
      <Field.Root>
        <Field.Label>Months</Field.Label>
        <NumberField defaultValue={1} min={1} max={3} />
      </Field.Root>,
    );
    const input = screen.getByRole("textbox", { name: "Months" });
    const decrease = screen.getByRole("button", { name: "Decrease" });
    expect(decrease).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Increase" }));
    expect(input).toHaveValue("2");
  });
});

describe("Slider", () => {
  it("is labelled and moves with the arrow keys", async () => {
    render(
      <Slider.Root defaultValue={50}>
        <Slider.Label>Volume</Slider.Label>
        <Slider.Value />
        <Slider.Control />
      </Slider.Root>,
    );
    const slider = screen.getByRole("slider", { name: "Volume" });
    slider.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(slider).toHaveAttribute("aria-valuenow", "51");
    expect(screen.getByText("51")).toBeVisible();
  });

  it("takes two Thumbs for a range", () => {
    render(
      <Slider.Root defaultValue={[20, 80]} aria-label="Price">
        <Slider.Control>
          <Slider.Thumb index={0} aria-label="Minimum" />
          <Slider.Thumb index={1} aria-label="Maximum" />
        </Slider.Control>
      </Slider.Root>,
    );
    expect(screen.getByRole("slider", { name: "Minimum" })).toHaveAttribute(
      "aria-valuenow",
      "20",
    );
    expect(screen.getByRole("slider", { name: "Maximum" })).toHaveAttribute(
      "aria-valuenow",
      "80",
    );
  });
});

describe("Progress", () => {
  it("is a named progressbar with its value", () => {
    render(
      <Progress.Root value={40}>
        <Progress.Label>Uploading emote</Progress.Label>
        <Progress.Value />
        <Progress.Track />
      </Progress.Root>,
    );
    const bar = screen.getByRole("progressbar", { name: "Uploading emote" });
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    expect(screen.getByText("40%")).toBeVisible();
  });

  it("has no value when indeterminate", () => {
    render(
      <Progress.Root value={null} aria-label="Loading">
        <Progress.Track />
      </Progress.Root>,
    );
    expect(screen.getByRole("progressbar")).not.toHaveAttribute(
      "aria-valuenow",
    );
  });
});
