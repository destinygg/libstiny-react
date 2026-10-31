import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import {
  DialogActions,
  DialogDescription,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  type DialogPopupProps,
} from "./dialog";

// Base UI's AlertDialog shares every part but Root and Trigger with Dialog, so
// the styled Dialog parts work here unchanged.
export const AlertDialogRoot = BaseAlertDialog.Root;
export const AlertDialogTrigger = BaseAlertDialog.Trigger;
export const AlertDialogClose = BaseAlertDialog.Close;

/**
 * Like Dialog.Popup, but small by default: an alert dialog asks one question.
 * It can't be dismissed by clicking outside, only by its actions or Escape.
 */
export function AlertDialogPopup({ size = "sm", ...props }: DialogPopupProps) {
  return <DialogPopup size={size} {...props} />;
}

export const AlertDialog = {
  Root: AlertDialogRoot,
  Trigger: AlertDialogTrigger,
  Popup: AlertDialogPopup,
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Actions: DialogActions,
  Close: AlertDialogClose,
};
