import { For, Show } from "solid-js";
import type { FileAttachment, RegistrationData } from "~/data/admission";
import { DISABILITY_TYPE_OPTIONS, YES_NO_OPTIONS, fileDefs } from "~/data/admission";
import Field, { fieldSelectClass } from "~/components/ui/Field";
import FileUpload from "~/components/ui/FileUpload";

export interface AdditionalInfoFieldsProps {
  data: RegistrationData;
  onChange: (patch: Partial<RegistrationData>) => void;
  disabilityYes: boolean;
  onDisabilityChange: (value: boolean) => void;
  cdmFile: FileAttachment | null | undefined;
  onCdmFileAttach: (file: FileAttachment) => void;
  onCdmFileRemove: () => void;
  onCdmFilePreview: () => void;
  /** Drop-zone copy; the registration wizard overrides it, onboarding keeps the default. */
  cdmUploadTitle?: string;
  readOnly?: boolean;
}

function YesNoSelect(props: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <select class={fieldSelectClass} value={props.value} disabled={props.disabled} onChange={(e) => props.onChange(e.currentTarget.value)}>
      <option value="">Select</option>
      <For each={YES_NO_OPTIONS}>{(option) => <option value={option}>{option}</option>}</For>
    </select>
  );
}

/** Step 4 · Additional Information — disability support questions plus the
 * mandatory CDM Recognition Letter / Self-Declaration upload.
 *
 * Shared by the Google onboarding wizard and the Registration Wizard. The
 * three disability follow-ups only appear once support is requested, and the
 * CDM letter is required either way. */
export default function AdditionalInfoFields(props: AdditionalInfoFieldsProps) {
  const set = <K extends keyof RegistrationData>(key: K) => (value: string) => props.onChange({ [key]: value } as Partial<RegistrationData>);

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
        <div class="flex flex-col gap-[22px]">
          <Field label="Type of Disability" required>
            <select
              class={fieldSelectClass}
              value={props.data.disabilityType}
              disabled={props.readOnly}
              onChange={(e) => set("disabilityType")(e.currentTarget.value)}
            >
              <option value="">Select</option>
              <For each={DISABILITY_TYPE_OPTIONS}>{(option) => <option value={option}>{option}</option>}</For>
            </select>
          </Field>
          <Field label="Are you able to enter the exam independently?" required>
            <YesNoSelect value={props.data.canSelfAnswer} onChange={set("canSelfAnswer")} disabled={props.readOnly} />
          </Field>
          <Field label="Do you need assistance in selecting your answers?" required>
            <YesNoSelect value={props.data.needsAnswerAssistance} onChange={set("needsAnswerAssistance")} disabled={props.readOnly} />
          </Field>
        </div>
      </Show>

      <Field label="CDM Recognition Letter / Self-Declaration" required>
        <FileUpload
          def={fileDefs.cdm}
          value={props.cdmFile}
          onAttach={props.onCdmFileAttach}
          onRemove={props.onCdmFileRemove}
          onPreview={props.onCdmFilePreview}
          readOnly={props.readOnly}
          title={props.cdmUploadTitle}
        />
      </Field>
    </div>
  );
}
