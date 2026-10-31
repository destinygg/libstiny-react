import type { Preview } from "@storybook/react-vite";
import { themes } from "storybook/theming";
import "../stories/storybook.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    backgrounds: { disable: true },
    docs: { theme: themes.dark },
    controls: { expanded: true },
  },
  tags: ["autodocs"],
};

export default preview;
