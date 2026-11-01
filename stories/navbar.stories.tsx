import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, Menu, Navbar } from "../src";
import {
  ChevronDownIcon,
  LogOutIcon,
  MenuIcon,
  MessageIcon,
  SettingsIcon,
  TrophyIcon,
} from "./icons";

type NavbarArgs = { signedIn: boolean };

const meta = {
  title: "Components/Navbar",
  parameters: { layout: "fullscreen" },
  args: { signedIn: true },
  decorators: [(Story) => <div className="px-6">{Story()}</div>],
} satisfies Meta<NavbarArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

function Logo() {
  return (
    <span className="font-display text-display-200 font-bold text-foreground">
      DGG
    </span>
  );
}

export const Default: Story = {
  render: ({ signedIn }) => (
    <Navbar.Root>
      <Button intent="tertiary" iconOnly aria-label="Open menu">
        <MenuIcon />
      </Button>
      <Logo />
      <Navbar.Links aria-label="Main">
        <Navbar.Item href="#" active>
          Home
        </Navbar.Item>
        <Navbar.Item href="#">
          Big Screen
          <Badge intent="danger" size="sm">
            Live
          </Badge>
        </Navbar.Item>
        <Navbar.Item href="#">Donate</Navbar.Item>
        <Navbar.Item href="#">Merch</Navbar.Item>
      </Navbar.Links>
      <Navbar.Links aria-label="Elsewhere">
        <Navbar.IconItem href="#" aria-label="Chat">
          <MessageIcon />
        </Navbar.IconItem>
        <Navbar.IconItem href="#" aria-label="Leaderboard">
          <TrophyIcon />
        </Navbar.IconItem>
      </Navbar.Links>
      <Navbar.Actions>
        {signedIn ? (
          <Menu.Root>
            <Menu.Trigger render={<Navbar.User />}>
              Destiny
              <ChevronDownIcon />
            </Menu.Trigger>
            <Menu.Popup align="end">
              <Menu.Item>
                <SettingsIcon />
                Settings
              </Menu.Item>
              <Menu.Separator />
              <Menu.Item intent="danger">
                <LogOutIcon />
                Sign out
              </Menu.Item>
            </Menu.Popup>
          </Menu.Root>
        ) : (
          <Button>Sign in</Button>
        )}
      </Navbar.Actions>
    </Navbar.Root>
  ),
};

export const SignedOut: Story = {
  ...Default,
  args: { signedIn: false },
};

/** A page title beside the logo, in place of the links. */
export const WithTitle: Story = {
  render: () => (
    <Navbar.Root>
      <Logo />
      <Navbar.Title>
        <TrophyIcon />
        Auction
      </Navbar.Title>
      <Navbar.Actions>
        <Navbar.User>Destiny</Navbar.User>
      </Navbar.Actions>
    </Navbar.Root>
  ),
};
