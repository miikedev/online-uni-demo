import { Show } from "solid-js";
import type { FileAttachment } from "~/data/admission";
import Button from "./Button";
import Modal from "./Modal";

function fmtSize(bytes: number): string {
  return bytes < 1048576 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1048576).toFixed(1)} MB`;
}

export interface FilePreviewModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  file: FileAttachment | null | undefined;
}

export default function FilePreviewModal(props: FilePreviewModalProps) {
  return (
    <Modal open={props.open} onClose={props.onClose} wide>
      <Show when={props.file}>
        {(file) => (
          <>
            <div class="mb-[14px] flex items-start justify-between gap-[14px]">
              <div class="min-w-0">
                <h3 class="mb-[2px] text-body-lg font-extrabold text-ink">{props.title}</h3>
                <div class="truncate text-caption text-ink-soft">
                  {file().name} · {fmtSize(file().size)}
                </div>
              </div>
              <Button href={file().url} target="_blank" rel="noopener" variant="outline" size="sm">
                Open in new tab
              </Button>
            </div>
            <div class="flex h-[min(66vh,600px)] items-center justify-center overflow-hidden rounded-[8px] border-[1.5px] border-border bg-blue-tint">
              <Show
                when={file().isImage}
                fallback={
                  // blob: URLs inherit the page origin, so an unsandboxed frame
                  // would let an HTML/SVG upload run script against the app.
                  // Empty sandbox = unique opaque origin, no scripts, no
                  // same-origin access. PDFs render fine under it.
                  <iframe src={file().url} title={file().name} sandbox="" class="h-full w-full border-0 bg-white" />
                }
              >
                <img src={file().url} alt={file().name} class="max-h-full max-w-full object-contain" />
              </Show>
            </div>
            <div class="mt-4 flex justify-end">
              <Button variant="primary" size="sm" onClick={props.onClose}>
                Close
              </Button>
            </div>
          </>
        )}
      </Show>
    </Modal>
  );
}
