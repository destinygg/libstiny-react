import { render, screen } from "@testing-library/react";
import { Stepper } from "./stepper";

describe("Stepper", () => {
  it("lists the steps, marks the current one and announces completed ones", () => {
    render(
      <Stepper.Root aria-label="Submit a design">
        <Stepper.Step status="complete">Upload</Stepper.Step>
        <Stepper.Step status="current">Details</Stepper.Step>
        <Stepper.Step>Review</Stepper.Step>
      </Stepper.Root>,
    );
    const list = screen.getByRole("list", { name: "Submit a design" });
    const steps = screen.getAllByRole("listitem");
    expect(list).toContainElement(steps[0]!);
    expect(steps[0]).toHaveTextContent("Completed: Upload");
    expect(steps[1]).toHaveAttribute("aria-current", "step");
    expect(steps[2]).not.toHaveAttribute("aria-current");
    expect(steps[2]).toHaveAttribute("data-status", "upcoming");
  });
});
