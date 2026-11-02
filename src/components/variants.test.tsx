import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { Alert } from "./alert";
import { Badge } from "./badge";
import { Button } from "./button";
import { Card } from "./card";
import { Drawer } from "./drawer";
import { PasswordInput, SearchInput } from "./input";
import { Table } from "./table";
import { createToastManager, ToastProvider } from "./toast";

describe("Alert.CloseButton", () => {
  it("is labelled Dismiss and calls onClick", async () => {
    const onClick = vi.fn();
    render(
      <Alert.Root>
        <Alert.Title>Maintenance tonight</Alert.Title>
        <Alert.CloseButton onClick={onClick} />
      </Alert.Root>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onClick).toHaveBeenCalled();
  });
});

describe("Badge dot", () => {
  it("draws a dot before the text", () => {
    render(<Badge dot>Live</Badge>);
    expect(screen.getByText("Live")).toHaveClass("before:rounded-full");
  });
});

describe("Card interactive", () => {
  it("marks an interactive card for its hover styles", () => {
    render(
      <Card.Root interactive render={<a href="/vod/42" />}>
        VOD
      </Card.Root>,
    );
    expect(screen.getByRole("link", { name: "VOD" })).toHaveAttribute(
      "data-interactive",
    );
  });
});

describe("Table variants", () => {
  it("sorts from a heading button and reports the order", async () => {
    const onSort = vi.fn();
    render(
      <Table.Root
        aria-label="Donors"
        density="compact"
        stickyHeader
        interactive
      >
        <Table.Header>
          <Table.Row>
            <Table.Head sort="descending" onSort={onSort}>
              Amount
            </Table.Head>
            <Table.Head sort="none">Name</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row selected>
            <Table.Cell>$5</Table.Cell>
            <Table.Cell>Bob</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    const table = screen.getByRole("table");
    expect(table).toHaveAttribute("data-density", "compact");
    expect(table).toHaveAttribute("data-sticky-header");
    expect(table).toHaveAttribute("data-interactive");
    expect(
      screen.getByRole("columnheader", { name: "Amount" }),
    ).toHaveAttribute("aria-sort", "descending");
    await userEvent.click(screen.getByRole("button", { name: "Amount" }));
    expect(onSort).toHaveBeenCalled();
    expect(screen.getAllByRole("row")[1]).toHaveAttribute("data-selected");
  });
});

describe("Drawer sheet", () => {
  it("rises from the bottom with swipeDirection down", () => {
    render(
      <Drawer.Root swipeDirection="down" defaultOpen>
        <Drawer.Popup aria-label="Actions">Sheet</Drawer.Popup>
      </Drawer.Root>,
    );
    expect(screen.getByRole("dialog", { name: "Actions" })).toHaveAttribute(
      "data-swipe-direction",
      "down",
    );
  });
});

describe("Toast position", () => {
  it("marks the viewport with its position", async () => {
    const toastManager = createToastManager();
    render(<ToastProvider toastManager={toastManager} position="top-center" />);
    act(() => {
      toastManager.add({ title: "Saved" });
    });
    expect(await screen.findByText("Saved")).toBeVisible();
    expect(
      screen.getByRole("region", { name: "Notifications" }),
    ).toHaveAttribute("data-position", "top-center");
  });
});

describe("Button iconOnly mobile", () => {
  it("keeps its text as the name, in a label it can hide", () => {
    render(
      <Button iconOnly="mobile">
        <svg aria-hidden />
        New todo
      </Button>,
    );
    const button = screen.getByRole("button", { name: "New todo" });
    expect(button.querySelector("[data-button-label]")).toHaveTextContent(
      "New todo",
    );
  });

  it("leaves other buttons' children alone", () => {
    render(<Button>Save</Button>);
    expect(
      screen.getByRole("button").querySelector("[data-button-label]"),
    ).toBeNull();
  });
});

describe("PasswordInput", () => {
  it("shows and hides what's been typed", async () => {
    render(<PasswordInput aria-label="Password" />);
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("type", "password");
    const toggle = screen.getByRole("button", { name: "Show password" });
    await userEvent.click(toggle);
    expect(input).toHaveAttribute("type", "text");
    expect(toggle).toHaveAttribute("aria-pressed", "true");
  });
});

describe("SearchInput", () => {
  it("shows a clear button once there's text, and clears", async () => {
    render(<SearchInput aria-label="Search" />);
    const input = screen.getByRole("searchbox", { name: "Search" });
    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();
    await userEvent.type(input, "pepe");
    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(input).toHaveValue("");
    expect(input).toHaveFocus();
    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();
  });

  it("clears a controlled value through onValueChange", async () => {
    function Controlled() {
      const [value, setValue] = useState("pepe");
      return (
        <SearchInput
          aria-label="Search"
          value={value}
          onValueChange={setValue}
        />
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByRole("searchbox")).toHaveValue("");
  });
});
