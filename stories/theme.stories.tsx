import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Theme",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const scales = ["neutral", "primary", "accent", "success", "danger"];
const steps = Array.from({ length: 12 }, (_, i) => i + 1);
const semantic = [
  "background",
  "surface",
  "overlay",
  "border",
  "foreground",
  "foreground-muted",
  "foreground-subtle",
];

function Swatch({ name }: { name: string }) {
  return (
    <div
      title={`--color-${name}`}
      className="h-10 rounded-xs inset-ring inset-ring-white-a-2"
      style={{ backgroundColor: `var(--color-${name})` }}
    />
  );
}

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-[6rem_repeat(12,minmax(2.5rem,1fr))] items-center gap-1">
        <div />
        {steps.map((step) => (
          <div
            key={step}
            className="text-center text-body-100 text-foreground-subtle"
          >
            {step}
          </div>
        ))}
        {scales.map((scale) => [
          <div key={scale} className="text-body-200 font-semibold">
            {scale}
          </div>,
          ...steps.map((step) => (
            <Swatch key={`${scale}-${step}`} name={`${scale}-${step}`} />
          )),
        ])}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-4">
        {semantic.map((name) => (
          <div key={name} className="flex flex-col gap-1">
            <Swatch name={name} />
            <code className="font-mono text-body-100 text-foreground-muted">
              {name}
            </code>
          </div>
        ))}
      </div>
    </div>
  ),
};

// Written out in full: Tailwind only generates classes it finds as literal
// strings.
const display = [
  "text-display-600",
  "text-display-500",
  "text-display-400",
  "text-display-300",
  "text-display-200",
  "text-display-100",
];
const body = [
  "text-body-500",
  "text-body-400",
  "text-body-300",
  "text-body-200",
  "text-body-100",
];

export const Typography: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {display.map((size) => (
        <div key={size} className="flex items-baseline gap-6">
          <code className="w-36 shrink-0 font-mono text-body-100 text-foreground-subtle">
            {size}
          </code>
          <span className={`font-display font-semibold ${size}`}>
            Destiny.gg
          </span>
        </div>
      ))}
      {body.map((size) => (
        <div key={size} className="flex items-baseline gap-6">
          <code className="w-36 shrink-0 font-mono text-body-100 text-foreground-subtle">
            {size}
          </code>
          <span className={size}>
            The quick brown fox jumps over the lazy dog.
          </span>
        </div>
      ))}
      <div className="flex items-baseline gap-6">
        <code className="w-36 shrink-0 font-mono text-body-100 text-foreground-subtle">
          text-label
        </code>
        <span className="text-label uppercase">Section label</span>
      </div>
    </div>
  ),
};
