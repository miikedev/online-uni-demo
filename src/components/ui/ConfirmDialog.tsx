import { Show } from "solid-js";
import Button from "./Button";
import Modal from "./Modal";

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  /** Renders the confirm action as a destructive (red) button and icon. */
  danger?: boolean;
}

/** Shared confirm/cancel modal — covers Submit Application, Cancel
 * Submission, and Logout confirmations from the prototype (previously three
 * near-identical modals). */
export default function ConfirmDialog(props: ConfirmDialogProps) {
  return (
    <Modal open={props.open} onClose={props.onClose}>
      <div
        class={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${props.danger ? "bg-red-bg" : "bg-blue-tint"}`}
      >
        <Show
          when={props.danger}
          fallback={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6 text-blue">
              <path d="M9 12l2 2 4-4" />
              <circle cx="12" cy="12" r="9" />
            </svg>
          }
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6 text-red">
            <circle cx="12" cy="12" r="9" />
            <path d="M15 9l-6 6" />
            <path d="M9 9l6 6" />
          </svg>
        </Show>
      </div>
      <h3 class="mb-2 text-[17px] font-extrabold text-ink">{props.title}</h3>
      <p class="mb-[22px] text-[13.5px] leading-[1.6] text-ink-soft">{props.description}</p>
      <div class="flex justify-end gap-3">
        <Button variant="outline" size="sm" onClick={props.onClose}>
          {props.cancelLabel ?? "Cancel"}
        </Button>
        <Button
          variant="primary"
          size="sm"
          class={props.danger ? "!bg-red !border-red hover:!bg-red" : ""}
          onClick={props.onConfirm}
        >
          {props.confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
