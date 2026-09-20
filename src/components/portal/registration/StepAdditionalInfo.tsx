import { Show } from "solid-js";
import { fieldControlClass } from "~/components/ui/Field";
import FileUpload from "~/components/ui/FileUpload";
import type { FileAttachment } from "~/data/admission";
import { fileDefs } from "~/data/admission";

export interface StepAdditionalInfoProps {
  special: string;
  onSpecialChange: (value: string) => void;
  disabilityYes: boolean;
  onDisabilityChange: (value: boolean) => void;
  disabilityFile: FileAttachment | null | undefined;
  onDisabilityFileAttach: (file: FileAttachment) => void;
  onDisabilityFileRemove: () => void;
  onDisabilityFilePreview: () => void;
  cdmYes: boolean | null;
  onCdmChange: (value: boolean) => void;
  cdmFile: FileAttachment | null | undefined;
  onCdmFileAttach: (file: FileAttachment) => void;
  onCdmFileRemove: () => void;
  onCdmFilePreview: () => void;
  readOnly?: boolean;
}

export default function StepAdditionalInfo(props: StepAdditionalInfoProps) {
  return (
    <div class="flex flex-col gap-[22px]">
      <div>
        <label class="mb-2 block text-[13px] font-semibold text-ink">Do you require disability support?</label>
        <div class="flex gap-[22px] pt-1">
          <label class="flex items-center gap-2 text-[13.5px] text-ink">
            <input
              type="radio"
              name="disability"
              class="h-4 w-4 accent-blue"
              checked={props.disabilityYes}
              disabled={props.readOnly}
              onChange={() => props.onDisabilityChange(true)}
            />
            Yes
          </label>
          <label class="flex items-center gap-2 text-[13.5px] text-ink">
            <input
              type="radio"
              name="disability"
              class="h-4 w-4 accent-blue"
              checked={!props.disabilityYes}
              disabled={props.readOnly}
              onChange={() => props.onDisabilityChange(false)}
            />
            No
          </label>
        </div>
      </div>

      <Show when={props.disabilityYes}>
        <div class="flex flex-col gap-3">
          <div class="flex flex-col gap-[6px]">
            <label class="text-[13px] font-semibold text-ink">Special Requirements</label>
            <textarea
              class={fieldControlClass + " min-h-[90px] resize-y"}
              placeholder="Describe any special requirements"
              value={props.special}
              disabled={props.readOnly}
              onInput={(e) => props.onSpecialChange(e.currentTarget.value)}
            />
          </div>
          <FileUpload
            def={fileDefs.disability}
            value={props.disabilityFile}
            onAttach={props.onDisabilityFileAttach}
            onRemove={props.onDisabilityFileRemove}
            onPreview={props.onDisabilityFilePreview}
            readOnly={props.readOnly}
            title="Upload supporting document"
          />
        </div>
      </Show>

      <div>
        <label class="mb-2 block text-[13px] font-semibold text-ink">
          Are you applying as a CDM student? <span class="text-red">*</span>
        </label>
        <div class="flex gap-[22px] pt-1">
          <label class="flex items-center gap-2 text-[13.5px] text-ink">
            <input
              type="radio"
              name="cdm"
              class="h-4 w-4 accent-blue"
              checked={props.cdmYes === true}
              disabled={props.readOnly}
              onChange={() => props.onCdmChange(true)}
            />
            Yes
          </label>
          <label class="flex items-center gap-2 text-[13.5px] text-ink">
            <input
              type="radio"
              name="cdm"
              class="h-4 w-4 accent-blue"
              checked={props.cdmYes === false}
              disabled={props.readOnly}
              onChange={() => props.onCdmChange(false)}
            />
            No
          </label>
        </div>
      </div>

      <Show when={props.cdmYes === true}>
        <div class="flex flex-col gap-3">
          <p class="text-[12.5px] leading-[1.6] text-ink-soft">
            Please provide a CDM Recognition Letter issued by the relevant CDM authority. If you cannot provide one,
            upload a self-written statement of your CDM status accompanied by a signed Letter of Undertaking.
          </p>
          <FileUpload
            def={fileDefs.cdm}
            value={props.cdmFile}
            onAttach={props.onCdmFileAttach}
            onRemove={props.onCdmFileRemove}
            onPreview={props.onCdmFilePreview}
            readOnly={props.readOnly}
            title="Upload CDM Recognition Letter / Self-Declaration"
          />
        </div>
      </Show>

      <Show when={props.cdmYes === false}>
        <div class="flex items-start gap-[10px] rounded-[8px] border-[1.5px] border-red bg-red-bg p-4">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mt-[2px] h-[18px] w-[18px] shrink-0 text-red">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5" />
            <path d="M12 16h.01" />
          </svg>
          <p class="text-[13px] leading-[1.6] text-red">
            According to our university policy, we only accept applications from CDM students with valid supporting
            documentation. As you have selected 'No,' you cannot proceed to the next page. Please try again later.
          </p>
        </div>
      </Show>
    </div>
  );
}
