import { For, Show } from "solid-js";
import Button from "~/components/ui/Button";
import type { FileAttachment, FileKey } from "~/data/admission";

function fmtSize(bytes: number): string {
  return bytes < 1048576 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1048576).toFixed(1)} MB`;
}

export interface DocumentGridItem {
  key: FileKey;
  label: string;
  file: FileAttachment | null | undefined;
}

const FileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-[22px] w-[22px] text-blue">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <path d="M14 2v6h6" />
  </svg>
);

export default function DocumentGrid(props: { items: DocumentGridItem[]; onPreview: (key: FileKey) => void }) {
  return (
    <div class="grid grid-cols-2 gap-[14px] max-sm:grid-cols-1">
      <For each={props.items}>
        {(item) => (
          <Show
            when={item.file}
            fallback={
              <div class="flex flex-col overflow-hidden rounded-[10px] border-[1.5px] border-border bg-white">
                <div class="flex h-[150px] items-center justify-center border-b-[1.5px] border-border bg-blue-tint text-[13px] italic text-ink-soft">
                  Not attached
                </div>
                <div class="p-[12px_14px] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-ink-soft">
                  {item.label}
                </div>
              </div>
            }
          >
            {(file) => (
              <div class="flex flex-col overflow-hidden rounded-[10px] border-[1.5px] border-border bg-white">
                <button
                  type="button"
                  onClick={() => props.onPreview(item.key)}
                  title="Click to preview"
                  class="flex h-[150px] cursor-zoom-in items-center justify-center overflow-hidden border-b-[1.5px] border-border bg-blue-tint"
                >
                  <Show
                    when={file().isImage}
                    fallback={
                      <div class="flex flex-col items-center gap-[6px] text-[12px] tracking-[0.06em] text-blue">
                        <FileIcon />
                        <b>PDF</b>
                      </div>
                    }
                  >
                    <img src={file().url} alt={file().name} class="h-full w-full object-cover" />
                  </Show>
                </button>
                <div class="flex items-center justify-between gap-[10px] p-[12px_14px]">
                  <div class="min-w-0">
                    <div class="mb-[3px] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-ink-soft">
                      {item.label}
                    </div>
                    <div class="truncate text-[13.5px] font-bold text-ink">{file().name}</div>
                    <div class="mt-[2px] text-[12px] text-ink-soft">{fmtSize(file().size)}</div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => props.onPreview(item.key)}>
                    Preview
                  </Button>
                </div>
              </div>
            )}
          </Show>
        )}
      </For>
    </div>
  );
}
