import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Badge, Checkbox, Table } from "../src";

const meta = {
  title: "Components/Table",
  component: Table.Root,
  decorators: [(Story) => <div className="w-[40rem]">{Story()}</div>],
} satisfies Meta<typeof Table.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const donors = [
  { name: "Bob", tier: "Tier IV", amount: "$500" },
  { name: "Alice", tier: "Tier III", amount: "$250" },
  { name: "Carol", tier: "Tier II", amount: "$100" },
];

export const Default: Story = {
  render: () => (
    <Table.Root aria-label="Top donors">
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Tier</Table.Head>
          <Table.Head className="text-right">Amount</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {donors.map((donor) => (
          <Table.Row key={donor.name}>
            <Table.Cell>{donor.name}</Table.Cell>
            <Table.Cell>
              <Badge intent="accent" size="sm">
                {donor.tier}
              </Badge>
            </Table.Cell>
            <Table.Cell className="text-right tabular-nums">
              {donor.amount}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
};

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Too wide for its box, so it scrolls sideways. The side with columns cut off
 * fades, and the scrollbar shows on hover.
 */
export const Wide: Story = {
  render: () => (
    <Table.Root aria-label="Monthly donations">
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          {months.map((month) => (
            <Table.Head key={month} className="text-right">
              {month}
            </Table.Head>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {donors.map((donor, row) => (
          <Table.Row key={donor.name}>
            <Table.Cell>{donor.name}</Table.Cell>
            {months.map((month, column) => (
              <Table.Cell key={month} className="text-right tabular-nums">
                ${((row + 2) * (column + 3) * 7) % 400}
              </Table.Cell>
            ))}
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
};

type Column = "name" | "amount";

/**
 * Sortable columns, compact rows, a sticky header and selectable rows that
 * highlight on hover.
 */
export const Interactive: Story = {
  render: function Render() {
    const [sort, setSort] = useState<{ column: Column; descending: boolean }>({
      column: "amount",
      descending: true,
    });
    const [selected, setSelected] = useState<string[]>([]);
    const rows = Array.from({ length: 12 }, (_, i) => ({
      name: ["Bob", "Alice", "Carol", "Dave"][i % 4]! + ` ${i + 1}`,
      amount: ((i * 37) % 500) + 5,
    })).sort((a, b) => {
      const order =
        sort.column === "name"
          ? a.name.localeCompare(b.name)
          : a.amount - b.amount;
      return sort.descending ? -order : order;
    });
    const sortFor = (column: Column) =>
      sort.column === column
        ? sort.descending
          ? ("descending" as const)
          : ("ascending" as const)
        : ("none" as const);
    const toggleSort = (column: Column) =>
      setSort((current) => ({
        column,
        descending: current.column === column ? !current.descending : true,
      }));
    return (
      <Table.Root
        aria-label="Donations"
        density="compact"
        stickyHeader
        interactive
        containerProps={{ className: "max-h-80" }}
      >
        <Table.Header>
          <Table.Row>
            <Table.Head className="w-10">
              <span className="sr-only">Selected</span>
            </Table.Head>
            <Table.Head
              sort={sortFor("name")}
              onSort={() => toggleSort("name")}
            >
              Name
            </Table.Head>
            <Table.Head
              className="text-right"
              sort={sortFor("amount")}
              onSort={() => toggleSort("amount")}
            >
              Amount
            </Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((row) => {
            const isSelected = selected.includes(row.name);
            const toggle = () =>
              setSelected((current) =>
                isSelected
                  ? current.filter((name) => name !== row.name)
                  : [...current, row.name],
              );
            return (
              <Table.Row key={row.name} selected={isSelected} onClick={toggle}>
                <Table.Cell>
                  <Checkbox
                    aria-label={`Select ${row.name}`}
                    checked={isSelected}
                    onClick={(event) => event.stopPropagation()}
                    onCheckedChange={toggle}
                  />
                </Table.Cell>
                <Table.Cell>{row.name}</Table.Cell>
                <Table.Cell className="text-right tabular-nums">
                  ${row.amount}
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>
    );
  },
};
