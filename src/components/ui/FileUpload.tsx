import { Show, createSignal } from "solid-js";
import type { FileAttachment, FileDef } from "~/data/admission";
import Button from "./Button";
import { showToast } from "./Toast";

function fmtSize(bytes: number): string {
  return bytes < 1048576 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1048576).toFixed(1)} MB`;
}

function buildAttachment(file: File): FileAttachment {
  const ext = (file.name.split(".").pop() ?? "").toLowerCase();
  return {
    name: file.name,
    size: file.size,
    isImage: ["jpg", "jpeg", "png"].includes(ext),
    url: URL.createObjectURL(file),
  };
}

/** Frees the blob backing an attachment. Without this, replaced/removed files
 *  stay resident until the tab closes — a 10MB PDF per attach/remove cycle.
 *  Only blob: URLs are revoked, so mock attachments (url: "#") pass through. */
export function releaseAttachment(file: FileAttachment | null | undefined): void {
  if (file?.url?.startsWith("blob:")) URL.revokeObjectURL(file.url);
}

const FileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-[22px] w-[22px] text-blue">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <path d="M14 2v6h6" />
  </svg>
);

const UploadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-8 w-8 text-blue">
    <path d="M12 3v12" />
    <path d="M7 8l5-5 5 5" />
    <path d="M5 21h14" />
  </svg>
);

const RemoveIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 6h18" />
    <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
  </svg>
);

export interface FileUploadProps {
  def: FileDef;
  value: FileAttachment | null | undefined;
  onAttach: (file: FileAttachment) => void;
  onRemove?: () => void;
  onPreview?: () => void;
  readOnly?: boolean;
  /** Overrides the default drop-zone title copy. */
  title?: string;
}

/** Drop-zone (empty) <-> attached file-card, shared by every document
 * upload slot in the portal (Academic Records, Disability Letter, CDM
 * Letter, Payment Slip, Profile academic upload, Google onboarding upload). */
export default function FileUpload(props: FileUploadProps) {
  const [dragOver, setDragOver] = createSignal(false);
  let inputRef: HTMLInputElement | undefined;

  const validateAndAttach = (file: File) => {
    const ext = (file.name.split(".").pop() ?? "").toLowerCase();
    if (!props.def.exts.includes(ext)) {
      showToast(`${props.def.label}: ${props.def.help}`, "error");
      return;
    }
    if (file.size > props.def.maxMb * 1048576) {
      showToast(`File is too large — maximum ${props.def.maxMb}MB`, "error");
      return;
    }
    // Release the outgoing blob before it loses its last reference.
    releaseAttachment(props.value);
    props.onAttach(buildAttachment(file));
    showToast(`${props.def.label} attached`);
  };

  const openPicker = () => {
    if (props.readOnly) return;
    inputRef?.click();
  };

  const handleRemove = () => {
    // Release first, then let the parent drop its reference.
    releaseAttachment(props.value);
    props.onRemove?.();
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={props.def.accept}
        hidden
        onChange={(e) => {
          const file = e.currentTarget.files?.[0];
          if (file) validateAndAttach(file);
          e.currentTarget.value = "";
        }}
      />
      <Show
        when={props.value}
        fallback={
          <Show
            when={!props.readOnly}
            fallback={
              <div class="flex items-center gap-[14px] rounded-[10px] border-[1.5px] border-dashed border-border bg-blue-tint px-[14px] py-3">
                <div class="text-[12px] text-ink-soft">No file attached</div>
              </div>
            }
          >
            <div
              role="button"
              tabindex="0"
              onClick={openPicker}
              onKeyDown={(e) => e.key === "Enter" && openPicker()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const file = e.dataTransfer?.files?.[0];
                if (file) validateAndAttach(file);
              }}
              class={`flex cursor-pointer flex-col items-center gap-[10px] rounded-[10px] border-[1.5px] border-dashed border-blue px-5 py-[30px] text-center transition-colors duration-150 ${
                dragOver() ? "bg-blue-tint-2" : "bg-blue-tint"
              }`}
            >
              <UploadIcon />
              <div class="text-[13.5px] font-bold text-blue">{props.title ?? "Click to upload or drag and drop"}</div>
              <div class="text-[11.5px] text-ink-soft">{props.def.help}</div>
            </div>
          </Show>
        }
      >
        {(file) => (
          <div class="flex flex-wrap items-center gap-[14px] rounded-[10px] border-[1.5px] border-border bg-white p-[12px_14px]">
            <div class="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[8px] border border-border bg-blue-tint">
              <Show when={file().isImage} fallback={<FileIcon />}>
                <img src={file().url} alt="" class="h-full w-full object-cover" />
              </Show>
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[13.5px] font-bold text-ink">{file().name}</div>
              <div class="mt-[2px] text-[12px] text-ink-soft">
                {fmtSize(file().size)} · <span class="font-semibold text-green">Attached</span>
              </div>
            </div>
            <div class="flex shrink-0 gap-2">
              <Button variant="outline" size="sm" onClick={() => props.onPreview?.()}>
                Preview
              </Button>
              <Show when={!props.readOnly}>
                <Button variant="outline" size="sm" onClick={openPicker}>
                  Replace
                </Button>
              </Show>
            </div>
            <Show when={!props.readOnly}>
              <button
                type="button"
                aria-label="Remove file"
                title="Remove file"
                onClick={handleRemove}
                class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-transparent text-ink-soft transition-colors duration-150 hover:border-red hover:bg-red-bg hover:text-red"
              >
                <RemoveIcon />
              </button>
            </Show>
          </div>
        )}
      </Show>
    </div>
  );
}
