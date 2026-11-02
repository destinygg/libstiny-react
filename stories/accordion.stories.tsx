import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion } from "../src";

const meta = {
  title: "Components/Accordion",
  component: Accordion.Root,
  args: { multiple: false },
  decorators: [(Story) => <div className="w-[32rem]">{Story()}</div>],
} satisfies Meta<typeof Accordion.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const faq = [
  ["How do I subscribe?", "Pick a tier on the subscribe page and pay."],
  ["Can I gift a sub?", "Yes. Choose Gift on the subscribe page."],
  ["How do I change my flair?", "From the Chat section of your account."],
];

export const Default: Story = {
  render: (args) => (
    <Accordion.Root {...args}>
      {faq.map(([question, answer]) => (
        <Accordion.Item key={question} value={question}>
          <Accordion.Trigger>{question}</Accordion.Trigger>
          <Accordion.Panel>{answer}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  ),
};
