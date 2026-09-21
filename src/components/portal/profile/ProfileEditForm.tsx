import { Show, createSignal } from "solid-js";
import AcademicBackgroundFields from "~/components/portal/fields/AcademicBackgroundFields";
import GuardianInfoFields from "~/components/portal/fields/GuardianInfoFields";
import PersonalInfoFields from "~/components/portal/fields/PersonalInfoFields";
import Button from "~/components/ui/Button";
import type { FileAttachment, RegistrationData } from "~/data/admission";

export interface ProfileEditFormProps {
  profile: RegistrationData;
  file: FileAttachment | null;
  onChange: (patch: Partial<RegistrationData>) => void;
  onFileAttach: (file: FileAttachment) => void;
  onFileRemove: () => void;
  onFilePreview: () => void;
  onCancel: () => void;
  onSave: () => void;
}

export default function ProfileEditForm(props: ProfileEditFormProps) {
  const [panel, setPanel] = createSignal<1 | 2>(1);

  return (
    <div>
      <Show when={panel() === 1}>
        <div class="mb-4 text-[15px] font-bold text-blue">Personal Information</div>
        <div class="mb-8">
          <PersonalInfoFields data={props.profile} onChange={props.onChange} />
        </div>
        <div class="mb-4 text-[15px] font-bold text-blue">Academic Background</div>
        <AcademicBackgroundFields
          data={props.profile}
          onChange={props.onChange}
          file={props.file}
          onFileAttach={props.onFileAttach}
          onFileRemove={props.onFileRemove}
          onFilePreview={props.onFilePreview}
        />
        <div class="mt-7 flex justify-end border-t-[1.5px] border-blue-tint-2 pt-6">
          <Button onClick={() => setPanel(2)}>Next</Button>
        </div>
      </Show>

      <Show when={panel() === 2}>
        <div class="mb-4 text-[15px] font-bold text-blue">Guardian Information</div>
        <GuardianInfoFields data={props.profile} onChange={props.onChange} />
        <div class="mt-7 flex justify-between border-t-[1.5px] border-blue-tint-2 pt-6">
          <Button variant="outline" onClick={() => setPanel(1)}>
            Back
          </Button>
          <div class="flex gap-3">
            <Button variant="outline" onClick={props.onCancel}>
              Cancel
            </Button>
            <Button onClick={props.onSave}>Save Changes</Button>
          </div>
        </div>
      </Show>
    </div>
  );
}
