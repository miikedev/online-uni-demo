import { Show } from "solid-js";
import type { FileAttachment, RegistrationData } from "~/data/admission";
import { fileDefs } from "~/data/admission";
import Field, { fieldControlClass, fieldSelectClass } from "~/components/ui/Field";
import FileUpload from "~/components/ui/FileUpload";
import type { FieldGroupProps } from "./PersonalInfoFields";

export interface AcademicBackgroundFieldsProps extends FieldGroupProps {
  file: FileAttachment | null | undefined;
  onFileAttach: (file: FileAttachment) => void;
  onFileRemove: () => void;
  onFilePreview: () => void;
  /** Registration wizard only: shows a locked "Intended Program / Major" field. */
  programName?: string;
}

/** Step 3 · Academic Background (+ Academic Records upload) — shared by the
 * Registration Wizard, the Google onboarding wizard, and the Profile edit
 * form. */
export default function AcademicBackgroundFields(props: AcademicBackgroundFieldsProps) {
  const set = <K extends keyof RegistrationData>(key: K) => (value: string) => props.onChange({ [key]: value } as Partial<RegistrationData>);

  return (
    <div class="flex flex-col gap-[22px]">
      <div class="grid grid-cols-2 gap-x-6 gap-y-5 max-sm:grid-cols-1">
        <Field label="Type of Institution" required>
          <select
            class={fieldSelectClass}
            value={props.data.institutionType}
            disabled={props.readOnly}
            onChange={(e) => set("institutionType")(e.currentTarget.value)}
          >
            <option>Public</option>
            <option>Private</option>
            <option>International</option>
          </select>
        </Field>
        <Field label="Last Attended School / Institution" required>
          <input
            class={fieldControlClass}
            placeholder="e.g. Yangon University"
            value={props.data.lastSchool}
            disabled={props.readOnly}
            onInput={(e) => set("lastSchool")(e.currentTarget.value)}
          />
        </Field>
        <Field label="Last Academic Year Attended" required>
          <input
            class={fieldControlClass}
            placeholder="e.g. 2018–2020"
            value={props.data.lastYear}
            disabled={props.readOnly}
            onInput={(e) => set("lastYear")(e.currentTarget.value)}
          />
        </Field>
        <Field label="Previous Degree">
          <input
            class={fieldControlClass}
            placeholder="e.g. High School Diploma"
            value={props.data.previousDegree}
            disabled={props.readOnly}
            onInput={(e) => set("previousDegree")(e.currentTarget.value)}
          />
        </Field>
        <Show when={props.programName !== undefined}>
          <Field label="Intended Program / Major" required full>
            <input class={fieldControlClass} value={props.programName} readOnly disabled />
          </Field>
        </Show>
      </div>
      <Field label="Academic Records (PDF file only)" required>
        <FileUpload
          def={fileDefs.academic}
          value={props.file}
          onAttach={props.onFileAttach}
          onRemove={props.onFileRemove}
          onPreview={props.onFilePreview}
          readOnly={props.readOnly}
        />
      </Field>
    </div>
  );
}
