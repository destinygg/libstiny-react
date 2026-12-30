import { render, screen } from "@testing-library/react";
import { page, userEvent } from "vitest/browser";
import { themeColor } from "../test/style";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { Field } from "./field";
import { Dialog } from "./dialog";
import { Input, InputGroup } from "./input";
import { Switch } from "./switch";
import { Tabs } from "./tabs";

// Wait for the 150ms color transitions to settle before reading styles.
const settle = () => new Promise((resolve) => setTimeout(resolve, 250));

async function hoverAndRead(element: HTMLElement, property: string) {
  await userEvent.hover(element);
  await settle();
  return getComputedStyle(element).getPropertyValue(property);
}

describe("Input", () => {
  it("keeps the invalid border on hover", async () => {
    render(
      <Field.Root invalid>
        <Field.Label>Email</Field.Label>
        <Input />
      </Field.Root>,
    );
    const input = screen.getByLabelText("Email");
    expect(await hoverAndRead(input, "border-color")).toBe(
      themeColor("danger-9"),
    );
  });

  it("keeps the invalid border while focused", async () => {
    render(
      <Field.Root invalid>
        <Field.Label>Email</Field.Label>
        <Input />
      </Field.Root>,
    );
    const input = screen.getByLabelText("Email");
    input.focus();
    await settle();
    expect(getComputedStyle(input).borderColor).toBe(themeColor("danger-9"));
  });

  it("uses the primary border while focused when valid", async () => {
    render(<Input aria-label="Name" />);
    const input = screen.getByLabelText("Name");
    input.focus();
    await settle();
    expect(getComputedStyle(input).borderColor).toBe(themeColor("primary-9"));
  });
});

describe("Checkbox", () => {
  it("doesn't change color on hover when disabled and checked", async () => {
    render(<Checkbox aria-label="c" disabled defaultChecked />);
    const checkbox = screen.getByRole("checkbox");
    expect(await hoverAndRead(checkbox, "background-color")).toBe(
      themeColor("neutral-4"),
    );
  });

  it("shows the disabled style when disabled and indeterminate", async () => {
    render(<Checkbox aria-label="c" disabled indeterminate />);
    await settle();
    expect(getComputedStyle(screen.getByRole("checkbox")).backgroundColor).toBe(
      themeColor("neutral-4"),
    );
  });

  it("darkens to primary-10 on hover when checked", async () => {
    render(<Checkbox aria-label="c" defaultChecked />);
    const checkbox = screen.getByRole("checkbox");
    expect(await hoverAndRead(checkbox, "background-color")).toBe(
      themeColor("primary-10"),
    );
  });
});

describe("Switch", () => {
  it("doesn't change color on hover when disabled and checked", async () => {
    render(<Switch aria-label="s" disabled defaultChecked />);
    const toggle = screen.getByRole("switch");
    expect(await hoverAndRead(toggle, "background-color")).toBe(
      themeColor("primary-9"),
    );
  });

  it("stays blue on hover when checked", async () => {
    render(<Switch aria-label="s" defaultChecked />);
    const toggle = screen.getByRole("switch");
    expect(await hoverAndRead(toggle, "background-color")).toBe(
      themeColor("primary-10"),
    );
  });
});

describe("Button", () => {
  it("keeps its width and color while loading", async () => {
    const { rerender } = render(<Button>Save changes</Button>);
    const button = screen.getByRole("button");
    const width = button.getBoundingClientRect().width;
    rerender(<Button loading>Save changes</Button>);
    await settle();
    expect(button.getBoundingClientRect().width).toBe(width);
    expect(getComputedStyle(button).backgroundColor).toBe(
      themeColor("primary-9"),
    );
    const spinner = button.querySelector("svg")!.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    expect(spinner.left - box.left).toBeCloseTo(box.right - spinner.right, 0);
  });

  it("keeps an icon 8px from its label at every size, loading or not", async () => {
    for (const size of ["sm", "md", "lg"] as const) {
      const content = (
        <>
          <svg />
          Add to your stream
        </>
      );
      const { rerender, unmount } = render(
        <Button size={size}>{content}</Button>,
      );
      const button = screen.getByRole("button");
      expect(getComputedStyle(button).columnGap).toBe("8px");
      const width = button.getBoundingClientRect().width;
      rerender(
        <Button size={size} loading>
          {content}
        </Button>,
      );
      await settle();
      const wrapper = button.querySelector("span")!;
      expect(getComputedStyle(wrapper).columnGap).toBe("8px");
      expect(button.getBoundingClientRect().width).toBe(width);
      unmount();
    }
  });

  it("lets an icon set its own size", async () => {
    render(
      <Button aria-label="Add">
        <svg data-testid="sized" className="size-4" />
        <svg data-testid="default" />
      </Button>,
    );
    expect(getComputedStyle(screen.getByTestId("sized")).width).toBe("16px");
    expect(getComputedStyle(screen.getByTestId("default")).width).toBe("20px");
  });
});

describe("Tabs", () => {
  it("left-aligns vertical tabs", () => {
    render(
      <Tabs.Root orientation="vertical" defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">A longer tab</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    );
    expect(
      getComputedStyle(screen.getByRole("tab", { name: "A" })).justifyContent,
    ).toBe("flex-start");
  });

  it("scrolls the list sideways instead of squashing the tabs", () => {
    render(
      <Tabs.Root defaultValue="a" className="w-40">
        <Tabs.List>
          <Tabs.Tab value="a">Overview</Tabs.Tab>
          <Tabs.Tab value="b">Moderation</Tabs.Tab>
          <Tabs.Tab value="c">Subscriptions</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    );
    const list = screen.getByRole("tablist");
    expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
    expect(list.getBoundingClientRect().width).toBe(160);
  });
});

describe("InputGroup", () => {
  it("takes the input's invalid border, also while focused", async () => {
    render(
      <Field.Root invalid>
        <Field.Label>Amount</Field.Label>
        <InputGroup data-testid="group">
          <Input />
          kg
        </InputGroup>
      </Field.Root>,
    );
    screen.getByLabelText("Amount").focus();
    await settle();
    expect(getComputedStyle(screen.getByTestId("group")).borderColor).toBe(
      themeColor("danger-9"),
    );
  });

  it("uses the primary border while the input is focused", async () => {
    render(
      <InputGroup data-testid="group">
        <Input aria-label="Search" />
      </InputGroup>,
    );
    screen.getByLabelText("Search").focus();
    // Hovered as well: hover must not take over from focus.
    expect(
      await hoverAndRead(screen.getByTestId("group"), "border-color"),
    ).toBe(themeColor("primary-9"));
  });

  it("matches a plain input's height", () => {
    render(
      <>
        <Input aria-label="Plain" size="sm" />
        <InputGroup size="sm" data-testid="group">
          <Input aria-label="Grouped" />
        </InputGroup>
      </>,
    );
    expect(screen.getByTestId("group").getBoundingClientRect().height).toBe(
      screen.getByLabelText("Plain").getBoundingClientRect().height,
    );
  });
});

describe("Tabs overflow fade", () => {
  function Overflowing() {
    return (
      <Tabs.Root defaultValue="a" className="w-40">
        <Tabs.List>
          <Tabs.Tab value="a">Overview</Tabs.Tab>
          <Tabs.Tab value="b">Moderation</Tabs.Tab>
          <Tabs.Tab value="c">Subscriptions</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    );
  }

  it("fades only the end that has tabs cut off", async () => {
    render(<Overflowing />);
    const list = screen.getByRole("tablist");
    expect(list).toHaveAttribute("data-overflow-end");
    expect(list).not.toHaveAttribute("data-overflow-start");
    expect(getComputedStyle(list).maskImage).toContain("gradient");

    list.scrollLeft = list.scrollWidth;
    await vi.waitFor(() => {
      expect(list).toHaveAttribute("data-overflow-start");
      expect(list).not.toHaveAttribute("data-overflow-end");
    });
  });

  it("doesn't fade a list that fits", () => {
    render(
      <Tabs.Root defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">One</Tabs.Tab>
          <Tabs.Tab value="b">Two</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    );
    const list = screen.getByRole("tablist");
    expect(list).not.toHaveAttribute("data-overflow-end");
    expect(getComputedStyle(list).maskImage).toBe("none");
  });
});

describe("Dialog.CloseButton", () => {
  it("sits in the corner without covering the title", async () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Popup>
          <Dialog.Header>
            <Dialog.Title>
              A title long enough to run the full width of the dialog popup
            </Dialog.Title>
          </Dialog.Header>
          <Dialog.CloseButton />
        </Dialog.Popup>
      </Dialog.Root>,
    );
    const close = await screen.findByRole("button", { name: "Close" });
    await settle();
    const title = screen.getByRole("heading").getBoundingClientRect();
    const button = close.getBoundingClientRect();
    expect(button.left).toBeGreaterThanOrEqual(title.right);
    // Vertically centered on the title's first line.
    expect(button.top + button.height / 2).toBeCloseTo(title.top + 12, 0);
  });

  it.each([
    [375, 24],
    [1024, 32],
  ])(
    "pads a dialog %ipx wide by %ipx, with the button still in line",
    async (width, padding) => {
      await page.viewport(width, 800);
      render(
        <Dialog.Root defaultOpen>
          <Dialog.Popup>
            <Dialog.Header>
              <Dialog.Title>Edit todo</Dialog.Title>
            </Dialog.Header>
            <Dialog.CloseButton />
          </Dialog.Popup>
        </Dialog.Root>,
      );
      const close = await screen.findByRole("button", { name: "Close" });
      await settle();
      const popup = screen.getByRole("dialog");
      expect(getComputedStyle(popup).paddingTop).toBe(`${padding}px`);
      const title = screen.getByRole("heading").getBoundingClientRect();
      const button = close.getBoundingClientRect();
      expect(button.top + button.height / 2).toBeCloseTo(title.top + 12, 0);
      // As far from the right edge as the title is from the left.
      const box = popup.getBoundingClientRect();
      expect(box.right - button.right).toBeCloseTo(
        title.left - box.left - 4,
        0,
      );
    },
  );
});
