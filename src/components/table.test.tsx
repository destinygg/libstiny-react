import { render, screen } from "@testing-library/react";
import { Table } from "./table";

describe("Table", () => {
  it("renders a named table with column headers", () => {
    render(
      <Table.Root aria-label="Top donors" containerProps={{ id: "box" }}>
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
            <Table.Head className="text-right">Amount</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Bob</Table.Cell>
            <Table.Cell className="text-right">$50</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    const table = screen.getByRole("table", { name: "Top donors" });
    expect(table.parentElement!.parentElement).toHaveAttribute("id", "box");
    expect(
      screen.getByRole("columnheader", { name: "Amount" }),
    ).toHaveAttribute("scope", "col");
    expect(screen.getByRole("cell", { name: "Bob" })).toBeVisible();
  });
});
