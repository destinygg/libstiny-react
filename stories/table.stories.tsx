import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Table } from "../src";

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
