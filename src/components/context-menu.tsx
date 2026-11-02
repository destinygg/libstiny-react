import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import { MenuPopup, type MenuPopupProps } from "./menu";

/*
 * A Menu opened by right-clicking, or long-pressing on touch, an area such
 * as a chat message. It shares Menu's parts: fill the Popup with
 * Menu.Item, Menu.Separator and the rest.
 */

export const ContextMenuRoot = BaseContextMenu.Root;
/** The area that opens the menu. Wrap the content it acts on. */
export const ContextMenuTrigger = BaseContextMenu.Trigger;

/** The menu, opened at the pointer. */
export function ContextMenuPopup({ sideOffset = 0, ...props }: MenuPopupProps) {
  return <MenuPopup sideOffset={sideOffset} {...props} />;
}

export const ContextMenu = {
  Root: ContextMenuRoot,
  Trigger: ContextMenuTrigger,
  Popup: ContextMenuPopup,
};
