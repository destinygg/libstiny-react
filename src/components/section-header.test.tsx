import { render, screen } from "@testing-library/react";
import { SectionHeader } from "./section-header";

describe("SectionHeader", () => {
  it("renders a level 2 heading by default, with the bar hidden", () => {
    const { container } = render(<SectionHeader>Schedule</SectionHeader>);
    expect(
      screen.getByRole("heading", { level: 2, name: "Schedule" }),
    ).toBeVisible();
    expect(container.querySelector("[aria-hidden]")).toBeInTheDocument();
  });

  it("takes another level", () => {
    render(<SectionHeader level={3}>Past streams</SectionHeader>);
    expect(screen.getByRole("heading", { level: 3 })).toBeVisible();
  });
});
