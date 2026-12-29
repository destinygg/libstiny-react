import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { withBase } from "../utils/cn";
import { ChevronDownIcon } from "../utils/icons";

/*
 * A list of sections that each open to show more, such as an FAQ. One is
 * open at a time unless `multiple`.
 */

export function AccordionRoot({
  className,
  ...props
}: BaseAccordion.Root.Props) {
  return (
    <BaseAccordion.Root
      className={withBase("flex flex-col", className)}
      {...props}
    />
  );
}

/** One section, ruled off from the next. */
export function AccordionItem({
  className,
  ...props
}: BaseAccordion.Item.Props) {
  return (
    <BaseAccordion.Item
      className={withBase("border-b border-border", className)}
      {...props}
    />
  );
}

/**
 * The section's heading, which opens and closes it. An `<h3>` by default;
 * set `headingProps={{ render: <h2 /> }}` to suit the page outline.
 */
export function AccordionTrigger({
  headingProps,
  className,
  children,
  ...props
}: BaseAccordion.Trigger.Props & {
  headingProps?: BaseAccordion.Header.Props;
}) {
  return (
    <BaseAccordion.Header
      {...headingProps}
      className={withBase("m-0", headingProps?.className)}
    >
      <BaseAccordion.Trigger
        className={withBase(
          [
            "group/trigger flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left",
            "text-body-300 font-semibold text-foreground transition-colors duration-150 hover:text-primary-11",
            "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
            "data-disabled:cursor-not-allowed data-disabled:text-foreground-subtle",
          ].join(" "),
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon className="size-5 shrink-0 text-foreground-subtle transition-transform duration-200 group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none" />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

/** The section's content. Found by the browser's page search while closed. */
export function AccordionPanel({
  hiddenUntilFound = true,
  className,
  children,
  ...props
}: BaseAccordion.Panel.Props) {
  return (
    <BaseAccordion.Panel
      hiddenUntilFound={hiddenUntilFound}
      className={withBase(
        [
          "h-(--accordion-panel-height) overflow-hidden text-body-200 text-foreground-muted",
          "transition-[height] duration-200 ease-out-quart motion-reduce:transition-none",
          "data-starting-style:h-0 data-ending-style:h-0",
        ].join(" "),
        className,
      )}
      {...props}
    >
      {/* The padding lives inside, so the height animation reaches zero. */}
      <div className="pb-4">{children}</div>
    </BaseAccordion.Panel>
  );
}

export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
};
