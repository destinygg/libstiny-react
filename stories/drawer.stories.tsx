import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Drawer } from "../src";
import { LogOutIcon, MenuIcon, SettingsIcon, UserIcon } from "./icons";

const meta = {
  title: "Components/Drawer",
  component: Drawer.Root,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Drawer.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function Contents() {
  return (
    <>
      <Button fullWidth>Subscribe</Button>
      <Drawer.Nav aria-label="Site">
        <Drawer.Section title="Community">
          <Drawer.Item href="#" active>
            YouTube
          </Drawer.Item>
          <Drawer.Item href="#">Kick</Drawer.Item>
          <Drawer.Item href="#">Reddit</Drawer.Item>
          <Drawer.Item href="#">Discord</Drawer.Item>
        </Drawer.Section>
        <Drawer.Section title="Podcasts">
          <Drawer.Item href="#">Bridges</Drawer.Item>
          <Drawer.Item href="#">Anything Else?</Drawer.Item>
        </Drawer.Section>
        <Drawer.Section title="Account">
          <Drawer.Item href="#">
            <UserIcon /> Profile
          </Drawer.Item>
          <Drawer.Item href="#">
            <SettingsIcon /> Settings
          </Drawer.Item>
        </Drawer.Section>
      </Drawer.Nav>
    </>
  );
}

export const OffCanvas: Story = {
  name: "Off-canvas",
  render: (args) => (
    <div className="p-6">
      <Drawer.Root {...args}>
        <Drawer.Trigger
          render={<Button intent="tertiary" iconOnly aria-label="Menu" />}
        >
          <MenuIcon />
        </Drawer.Trigger>
        <Drawer.Popup aria-label="Menu">
          <div className="flex items-center justify-between">
            <span className="font-display text-display-100 font-semibold">
              destiny.gg
            </span>
            <Drawer.CloseButton />
          </div>
          <Contents />
          <Drawer.Footer>
            <Button intent="tertiary" iconOnly aria-label="Profile">
              <UserIcon />
            </Button>
            <Button intent="tertiary" iconOnly aria-label="Settings">
              <SettingsIcon />
            </Button>
          </Drawer.Footer>
        </Drawer.Popup>
      </Drawer.Root>
    </div>
  ),
};

export const FromTheRight: Story = {
  name: "From the right",
  args: { swipeDirection: "right" },
  render: (args) => (
    <div className="flex justify-end p-6">
      <Drawer.Root {...args}>
        <Drawer.Trigger render={<Button intent="secondary" />}>
          Open
        </Drawer.Trigger>
        <Drawer.Popup aria-label="Menu">
          <div className="flex justify-end">
            <Drawer.CloseButton />
          </div>
          <Contents />
        </Drawer.Popup>
      </Drawer.Root>
    </div>
  ),
};

export const Inline: Story = {
  name: "Inline panel",
  render: () => (
    <div className="flex h-screen">
      <Drawer.Panel className="w-[21.25rem]">
        <span className="font-display text-display-100 font-semibold">
          Dashboard
        </span>
        <Contents />
        <Drawer.ActionFooter>
          <Button intent="secondary">
            <LogOutIcon /> Exit dashboard
          </Button>
        </Drawer.ActionFooter>
      </Drawer.Panel>
      <main className="flex-1 p-8 text-foreground-muted">Page content</main>
    </div>
  ),
};

/** `swipeDirection="down"` makes a sheet that rises from the bottom. */
export const Sheet: Story = {
  render: () => (
    <Drawer.Root swipeDirection="down">
      <Drawer.Trigger render={<Button intent="secondary" />}>
        Message actions
      </Drawer.Trigger>
      <Drawer.Popup aria-label="Message actions">
        <Drawer.Nav aria-label="Message actions">
          <Drawer.Section>
            <Drawer.Item render={<button type="button" />}>
              <UserIcon />
              Mention
            </Drawer.Item>
            <Drawer.Item render={<button type="button" />}>
              <SettingsIcon />
              Ignore user
            </Drawer.Item>
          </Drawer.Section>
        </Drawer.Nav>
        <Drawer.Close render={<Button intent="secondary" fullWidth />}>
          Cancel
        </Drawer.Close>
      </Drawer.Popup>
    </Drawer.Root>
  ),
};
