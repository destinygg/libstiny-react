import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field, Select } from "../src";

const periods = [
  { value: "day", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "year", label: "This year" },
];

const meta = {
  title: "Components/Select",
  component: Select.Trigger,
  args: { size: "md", placeholder: "Choose a period", disabled: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  decorators: [(Story) => <div className="w-64">{Story()}</div>],
  render: (args) => (
    <Field.Root className="w-64">
      <Select.Root items={periods}>
        <Select.Label>Period</Select.Label>
        <Select.Trigger {...args} />
        <Select.Popup>
          {periods.map((period) => (
            <Select.Item key={period.value} value={period.value}>
              {period.label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
    </Field.Root>
  ),
} satisfies Meta<typeof Select.Trigger>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The list opens over the trigger, with the chosen item lined up on it. */
export const Default: Story = {};

const regions = {
  "North America": ["New York", "Toronto", "Los Angeles"],
  Europe: ["Stockholm", "Berlin", "London"],
};

export const Grouped: Story = {
  render: (args) => (
    <Select.Root defaultValue="Stockholm">
      <Select.Trigger {...args} aria-label="Server" />
      <Select.Popup>
        {Object.entries(regions).map(([region, cities], index) => (
          <Select.Group key={region}>
            {index > 0 && <Select.Separator />}
            <Select.GroupLabel>{region}</Select.GroupLabel>
            {cities.map((city) => (
              <Select.Item key={city} value={city}>
                {city}
              </Select.Item>
            ))}
          </Select.Group>
        ))}
      </Select.Popup>
    </Select.Root>
  ),
};

export const Invalid: Story = {
  render: (args) => (
    <Field.Root invalid className="w-64">
      <Select.Root items={periods}>
        <Select.Label>Period</Select.Label>
        <Select.Trigger {...args} />
        <Select.Popup>
          {periods.map((period) => (
            <Select.Item key={period.value} value={period.value}>
              {period.label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
      <Field.Error match>Choose a period.</Field.Error>
    </Field.Root>
  ),
};
