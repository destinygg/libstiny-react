import { Input as BaseInput } from "@base-ui/react/input";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type PointerEvent,
  type Ref,
} from "react";
import { cn, withBase } from "../utils/cn";
import { EyeIcon, EyeOffIcon, SearchIcon, XIcon } from "../utils/icons";

type InputSize = "sm" | "md" | "lg";

// Lets an Input inside an InputGroup drop its own box and take the group's
// size.
const InputGroupContext = createContext<InputSize | null>(null);

const box = [
  "rounded-md border border-neutral-7 bg-surface transition-colors duration-150",
  "data-invalid:border-danger-9",
  "data-disabled:cursor-not-allowed data-disabled:bg-neutral-4 data-disabled:opacity-70",
];

const field = [
  "w-full min-w-0 text-foreground placeholder:text-foreground-subtle outline-none",
  // Stop Chrome's autofill from painting its own light background.
  "autofill:shadow-[inset_0_0_0_2rem_var(--color-surface)] autofill:[-webkit-text-fill-color:var(--color-foreground)]",
];

const sizeText: Record<InputSize, string> = {
  sm: "text-body-200",
  md: "text-body-300",
  lg: "text-body-300",
};

export const inputVariants = cva(
  [
    ...box,
    ...field,
    "hover:not-data-disabled:not-data-invalid:border-neutral-8 focus:not-data-invalid:border-primary-9",
  ],
  {
    variants: {
      size: {
        sm: `h-8 px-2.5 ${sizeText.sm}`,
        md: `h-10 px-3 ${sizeText.md}`,
        lg: `h-12 px-4 ${sizeText.lg}`,
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface InputProps
  extends Omit<BaseInput.Props, "size">, VariantProps<typeof inputVariants> {}

export function Input({ size, className, ...props }: InputProps) {
  const groupSize = useContext(InputGroupContext);
  const base = groupSize
    ? cn(
        field,
        "h-full flex-1 bg-transparent data-disabled:cursor-not-allowed",
        sizeText[size ?? groupSize],
      )
    : inputVariants({ size });
  return <BaseInput className={withBase(base, className)} {...props} />;
}

export interface TextareaProps extends Omit<
  BaseInput.Props,
  "ref" | "render" | "type"
> {
  ref?: Ref<HTMLTextAreaElement>;
  rows?: number;
}

/**
 * A multi-line Input. Resizes vertically by dragging; add
 * `field-sizing-content` to grow with its text instead.
 */
export function Textarea({
  rows = 3,
  className,
  ref,
  ...props
}: TextareaProps) {
  return (
    <BaseInput
      // Base UI types the ref for an <input>, but forwards it to whatever
      // element `render` produces.
      ref={ref as Ref<HTMLInputElement>}
      render={<textarea rows={rows} />}
      className={withBase(
        cn(
          box,
          field,
          "hover:not-data-disabled:not-data-invalid:border-neutral-8 focus:not-data-invalid:border-primary-9",
          "block min-h-20 resize-y px-3 py-2 text-body-300",
        ),
        className,
      )}
      {...props}
    />
  );
}

const inputGroupVariants = cva(
  [
    "flex w-full min-w-0 cursor-text items-center rounded-md border border-neutral-7 bg-surface",
    "text-foreground-subtle transition-colors duration-150",
    "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
    // The group draws the box, so it takes the states of the input inside.
    // Matching on the input keeps a disabled button in the group from
    // greying out the whole field.
    "hover:not-has-[input:focus]:not-has-[input[data-disabled]]:not-has-[input[data-invalid]]:border-neutral-8",
    "has-[input:focus]:not-has-[input[data-invalid]]:border-primary-9",
    "has-[input[data-invalid]]:border-danger-9",
    "has-[input[data-disabled]]:cursor-not-allowed has-[input[data-disabled]]:bg-neutral-4 has-[input[data-disabled]]:opacity-70",
  ],
  {
    variants: {
      size: {
        sm: "h-8 gap-2 px-2.5 text-body-200 [&_svg:not([class*='size-'])]:size-4",
        md: "h-10 gap-2 px-3 text-body-300",
        lg: "h-12 gap-3 px-4 text-body-300",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface InputGroupProps
  extends
    useRender.ComponentProps<"div">,
    VariantProps<typeof inputGroupVariants> {}

/**
 * Puts icons, text or buttons inside an Input's box, before or after it:
 * `<InputGroup><SearchIcon /><Input /></InputGroup>`. Clicking the group
 * outside a button focuses the input.
 */
export function InputGroup({
  size,
  render,
  ref,
  className,
  onPointerDown,
  ...props
}: InputGroupProps) {
  const element = useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      ...props,
      className: cn(inputGroupVariants({ size }), className),
      onPointerDown(event: PointerEvent<HTMLDivElement>) {
        onPointerDown?.(event);
        const target = event.target as HTMLElement;
        if (
          event.defaultPrevented ||
          target.closest("input, textarea, button, a, [role=button]")
        ) {
          return;
        }
        const input = event.currentTarget.querySelector("input");
        if (input && !input.disabled) {
          // Keep the click from moving focus to the group after we focus the
          // input.
          event.preventDefault();
          input.focus();
        }
      },
    },
  });
  return <InputGroupContext value={size ?? "md"}>{element}</InputGroupContext>;
}

// A small icon button at the end of an InputGroup.
const groupButtonClassName = [
  "-mr-1 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-sm text-foreground-subtle",
  "transition-colors duration-150 hover:text-foreground",
  "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
  "[&_svg]:size-4",
].join(" ");

export interface PasswordInputProps extends Omit<InputProps, "type"> {
  /** Props for the box around it, such as `className`. */
  groupProps?: InputGroupProps;
}

/** A password Input with a button to show what's been typed. */
export function PasswordInput({
  size,
  groupProps,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <InputGroup size={size} {...groupProps}>
      <Input type={visible ? "text" : "password"} {...props} />
      <button
        type="button"
        aria-label="Show password"
        aria-pressed={visible}
        className={groupButtonClassName}
        onClick={() => setVisible((current) => !current)}
      >
        {visible ? <EyeOffIcon /> : <EyeIcon />}
      </button>
    </InputGroup>
  );
}

export interface SearchInputProps extends Omit<InputProps, "type"> {
  /** Props for the box around it, such as `className`. */
  groupProps?: InputGroupProps;
}

/**
 * A search Input with a magnifier, and a button to clear it once there's
 * text. Name it with an `aria-label` or a Field.Label.
 */
export function SearchInput({
  size,
  groupProps,
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState(String(defaultValue ?? ""));
  const empty = String(value ?? typed) === "";

  function clear() {
    const input = inputRef.current;
    if (!input) return;
    // Sets the value the way typing does, so onChange and onValueChange fire
    // and a controlled value updates too.
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!.call(input, "");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
  }

  return (
    <InputGroup size={size} {...groupProps}>
      <SearchIcon />
      <Input
        ref={inputRef}
        type="search"
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next, details) => {
          setTyped(next);
          onValueChange?.(next, details);
        }}
        // The browser's own clear button would double up with ours.
        className={withBase(
          "[&::-webkit-search-cancel-button]:appearance-none",
          className,
        )}
        {...props}
      />
      {!empty && (
        <button
          type="button"
          aria-label="Clear search"
          className={groupButtonClassName}
          onClick={clear}
        >
          <XIcon />
        </button>
      )}
    </InputGroup>
  );
}
