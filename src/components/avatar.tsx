import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { cva, type VariantProps } from "class-variance-authority";
import { useState } from "react";
import { buddySrc } from "../utils/buddy";
import { withBase } from "../utils/cn";

const avatarVariants = cva(
  "inline-flex shrink-0 overflow-hidden rounded-full bg-neutral-3 align-middle select-none",
  {
    variants: {
      size: {
        sm: "size-6",
        md: "size-8",
        lg: "size-12",
        xl: "size-20",
        // Sized to the text around it, for a photo in a line of text.
        inline: "-mt-[0.15em] size-[1.5em]",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface AvatarProps
  extends
    Omit<BaseAvatar.Root.Props, "children">,
    VariantProps<typeof avatarVariants> {
  /** The photo. Without one, or if it fails to load, shows buddy. */
  src?: string | null;
  /**
   * Describes the photo. Leave it empty when the person's name is shown
   * beside it, as it usually is.
   */
  alt?: string;
}

/** A user's photo in a circle, falling back to destiny.gg's default, buddy. */
export function Avatar({
  src,
  alt = "",
  size,
  className,
  ...props
}: AvatarProps) {
  // Remembers which photo failed, so a new `src` gets its own try.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageClassName = "size-full object-cover";
  return (
    <BaseAvatar.Root
      className={withBase(avatarVariants({ size }), className)}
      {...props}
    >
      {src && src !== failedSrc ? (
        // Until it loads, the circle shows its plain background rather than
        // flashing buddy first.
        <BaseAvatar.Image
          src={src}
          alt={alt}
          className={imageClassName}
          onLoadingStatusChange={(status) => {
            if (status === "error") setFailedSrc(src);
          }}
        />
      ) : (
        <img src={buddySrc} alt={alt} className={imageClassName} />
      )}
    </BaseAvatar.Root>
  );
}

/** The default photo, for use outside an Avatar. */
export const defaultAvatarSrc = buddySrc;
