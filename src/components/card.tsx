import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

export interface CardRootProps extends ComponentProps<"div"> {
  /** Highlights the card with a primary border, background and glow. */
  prominent?: boolean;
}

export function CardRoot({ prominent, className, ...props }: CardRootProps) {
  return (
    <div
      data-prominent={prominent ? "" : undefined}
      className={cn(
        "group/card flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 text-body-200 text-foreground",
        "data-prominent:border-primary-7 data-prominent:bg-primary-2 data-prominent:shadow-glow-primary",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "m-0 font-display text-display-100 font-semibold text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "m-0 text-body-200 font-semibold break-words text-foreground-subtle group-data-prominent/card:text-primary-11",
        className,
      )}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex-1 text-body-200", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}
      {...props}
    />
  );
}

export const Card = {
  Root: CardRoot,
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
};
