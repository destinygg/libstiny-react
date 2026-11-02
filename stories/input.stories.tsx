import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  Button,
  Field,
  Input,
  InputGroup,
  PasswordInput,
  SearchInput,
  Textarea,
} from "../src";
import { SearchIcon } from "./icons";

const meta = {
  title: "Components/Input",
  component: Input,
  args: { placeholder: "Type here" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Input size="sm" placeholder="Small" />
        <Button size="sm">Go</Button>
      </div>
      <div className="flex gap-2">
        <Input placeholder="Default" />
        <Button>Go</Button>
      </div>
      <div className="flex gap-2">
        <Input size="lg" placeholder="Large" />
        <Button size="lg">Go</Button>
      </div>
    </div>
  ),
};

export const TextareaStory: Story = {
  name: "Textarea",
  render: () => (
    <div className="flex flex-col gap-6">
      <Field.Root>
        <Field.Label>Bio</Field.Label>
        <Textarea placeholder="Tell chat about yourself" />
        <Field.Description>Drag the corner to resize.</Field.Description>
      </Field.Root>
      <Field.Root>
        <Field.Label>Grows with its text</Field.Label>
        <Textarea
          rows={2}
          className="field-sizing-content"
          placeholder="Keep typing"
        />
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>Ban reason</Field.Label>
        <Textarea defaultValue="spam" />
        <Field.Error match>Give at least 10 characters.</Field.Error>
      </Field.Root>
    </div>
  ),
};

function SearchWithClear() {
  const [value, setValue] = useState("destiny");
  return (
    <InputGroup>
      <SearchIcon />
      <Input
        aria-label="Search"
        placeholder="Search users"
        value={value}
        onValueChange={setValue}
      />
      {value && (
        <Button
          intent="tertiary"
          size="sm"
          className="-mr-2 h-7 px-2 text-body-100"
          onClick={() => setValue("")}
        >
          Clear
        </Button>
      )}
    </InputGroup>
  );
}

export const Group: Story = {
  name: "Input group",
  render: () => (
    <div className="flex flex-col gap-6">
      <InputGroup size="sm">
        <SearchIcon />
        <Input aria-label="Search" placeholder="Small search" />
      </InputGroup>
      <SearchWithClear />
      <Field.Root>
        <Field.Label>Bet amount</Field.Label>
        <InputGroup size="lg">
          <Input type="number" defaultValue={500} />
          <span>coins</span>
        </InputGroup>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>Website</Field.Label>
        <InputGroup>
          <span>https://</span>
          <Input defaultValue="not a url" />
        </InputGroup>
        <Field.Error match>Enter a valid address.</Field.Error>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>Disabled</Field.Label>
        <InputGroup>
          <SearchIcon />
          <Input placeholder="Can't search" />
        </InputGroup>
      </Field.Root>
    </div>
  ),
};

export const Password: Story = {
  render: () => (
    <Field.Root className="w-72">
      <Field.Label>Password</Field.Label>
      <PasswordInput />
    </Field.Root>
  ),
};

/** The × shows once there's text, and clears it. */
export const Search: Story = {
  render: () => (
    <SearchInput
      aria-label="Search emotes"
      placeholder="Search emotes"
      defaultValue="pepe"
      groupProps={{ className: "w-72" }}
    />
  ),
};
