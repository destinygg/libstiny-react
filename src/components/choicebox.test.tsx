import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Choicebox } from "./choicebox";
import { RadioGroup } from "./radio";

describe("Choicebox", () => {
  it("is named by its title and described by its description", () => {
    render(
      <RadioGroup aria-label="Plan">
        <Choicebox value="free" title="Free" description="Ads included" />
      </RadioGroup>,
    );
    const radio = screen.getByRole("radio", { name: "Free" });
    expect(radio).toHaveAccessibleDescription("Ads included");
  });

  it("is selected by clicking anywhere on it", async () => {
    render(
      <RadioGroup aria-label="Plan" defaultValue="free">
        <Choicebox value="free" title="Free" />
        <Choicebox value="pro" title="Pro" description="No ads">
          <span>$5 a month</span>
        </Choicebox>
      </RadioGroup>,
    );
    await userEvent.click(screen.getByText("$5 a month"));
    expect(screen.getByRole("radio", { name: "Pro" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("radio", { name: "Free" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });
});
