import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion } from "./accordion";

function Faq(props: { multiple?: boolean }) {
  return (
    <Accordion.Root {...props}>
      <Accordion.Item value="a">
        <Accordion.Trigger>How do I subscribe?</Accordion.Trigger>
        <Accordion.Panel>From the subscribe page.</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="b">
        <Accordion.Trigger>Can I gift a sub?</Accordion.Trigger>
        <Accordion.Panel>Yes, from the same page.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}

describe("Accordion", () => {
  it("puts each trigger in a heading and opens one at a time", async () => {
    render(<Faq />);
    expect(
      screen.getByRole("heading", { level: 3, name: "How do I subscribe?" }),
    ).toBeVisible();
    const first = screen.getByRole("button", { name: "How do I subscribe?" });
    const second = screen.getByRole("button", { name: "Can I gift a sub?" });
    await userEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps several open when multiple", async () => {
    render(<Faq multiple />);
    for (const name of ["How do I subscribe?", "Can I gift a sub?"]) {
      await userEvent.click(screen.getByRole("button", { name }));
    }
    for (const button of screen.getAllByRole("button")) {
      expect(button).toHaveAttribute("aria-expanded", "true");
    }
  });

  it("leaves closed panels findable by the browser's page search", () => {
    render(<Faq />);
    expect(
      screen.getByText("From the subscribe page.").closest("[hidden]"),
    ).toHaveAttribute("hidden", "until-found");
  });
});
