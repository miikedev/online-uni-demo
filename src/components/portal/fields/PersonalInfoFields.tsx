import type { RegistrationData } from "~/data/admission";
import Field, { fieldControlClass } from "~/components/ui/Field";

export interface FieldGroupProps {
  data: RegistrationData;
  onChange: (patch: Partial<RegistrationData>) => void;
  readOnly?: boolean;
}

/** Step 1 · Personal Information — shared by the Registration Wizard, the
 * Google onboarding wizard, and the Profile edit form. */
export default function PersonalInfoFields(props: FieldGroupProps) {
  const set = <K extends keyof RegistrationData>(key: K) => (value: string) => props.onChange({ [key]: value } as Partial<RegistrationData>);

  return (
    <div class="grid grid-cols-2 gap-x-6 gap-y-5 max-sm:grid-cols-1">
      <Field label="Full Name (Myanmar)" required hint={'ကျေးဇူးပြု၍ "မ" သို့မဟုတ် "မောင်" မပါဘဲ အမည်ကို ထည့်သွင်းပါ။'}>
        <input
          class={fieldControlClass}
          placeholder="ရွှေစင်"
          value={props.data.mmName}
          disabled={props.readOnly}
          onInput={(e) => set("mmName")(e.currentTarget.value)}
        />
      </Field>
      <Field label="Full Name (English)" required hint={'Please enter your name without "Ma" or "Mg".'}>
        <input
          class={fieldControlClass}
          placeholder="eg. Shwe Sin"
          value={props.data.enName}
          disabled={props.readOnly}
          onInput={(e) => set("enName")(e.currentTarget.value)}
        />
      </Field>
      <Field label="Nationality" required>
        <input
          class={fieldControlClass}
          placeholder="e.g. Myanmar"
          value={props.data.nationality}
          disabled={props.readOnly}
          onInput={(e) => set("nationality")(e.currentTarget.value)}
        />
      </Field>
      <Field label="NRC / National ID Number">
        <input
          class={fieldControlClass}
          placeholder="Example: 5/KaLaTa(N)123456"
          value={props.data.nrc}
          disabled={props.readOnly}
          onInput={(e) => set("nrc")(e.currentTarget.value)}
        />
      </Field>
      <Field label="Birthday" required>
        <input
          type="date"
          class={fieldControlClass}
          value={props.data.birthday}
          disabled={props.readOnly}
          onInput={(e) => set("birthday")(e.currentTarget.value)}
        />
      </Field>
      <Field label="Religion" required>
        <input
          class={fieldControlClass}
          placeholder="e.g. Buddhist"
          value={props.data.religion}
          disabled={props.readOnly}
          onInput={(e) => set("religion")(e.currentTarget.value)}
        />
      </Field>
      <Field label="Email" required>
        <input
          type="email"
          class={fieldControlClass}
          placeholder="you@example.com"
          value={props.data.email}
          disabled={props.readOnly}
          onInput={(e) => set("email")(e.currentTarget.value)}
        />
      </Field>
      <Field label="Current Location" required>
        <input
          class={fieldControlClass}
          placeholder="City, Country"
          value={props.data.location}
          disabled={props.readOnly}
          onInput={(e) => set("location")(e.currentTarget.value)}
        />
      </Field>
    </div>
  );
}
