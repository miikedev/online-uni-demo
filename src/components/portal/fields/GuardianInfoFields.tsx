import type { RegistrationData } from "~/data/admission";
import Field, { fieldControlClass } from "~/components/ui/Field";
import type { FieldGroupProps } from "./PersonalInfoFields";

/** Step 2 · Guardian Information — shared by the Registration Wizard, the
 * Google onboarding wizard, and the Profile edit form. */
export default function GuardianInfoFields(props: FieldGroupProps) {
  const set = <K extends keyof RegistrationData>(key: K) => (value: string) => props.onChange({ [key]: value } as Partial<RegistrationData>);

  return (
    <div class="flex max-w-[520px] flex-col gap-[14px]">
      <Field label="Guardian Name (Myanmar)" required hint={"ကျေးဇူးပြု၍ ဦး/ဒေါ် / မောင် /မ /ကို  မပါဘဲ အမည်ကို ထည့်သွင်းပါ။"}>
        <input
          class={fieldControlClass}
          placeholder="သူဇာ"
          value={props.data.gMmName}
          disabled={props.readOnly}
          onInput={(e) => set("gMmName")(e.currentTarget.value)}
        />
      </Field>
      <Field label="Guardian Name (English)" required hint="Please enter name without U, Daw, Ko, Mg, Ma.">
        <input
          class={fieldControlClass}
          placeholder="eg. Thuzar"
          value={props.data.gEnName}
          disabled={props.readOnly}
          onInput={(e) => set("gEnName")(e.currentTarget.value)}
        />
      </Field>
      <Field label="NRC / National ID Number">
        <input
          class={fieldControlClass}
          placeholder="Example: 5/KaLaTa(N)123456"
          value={props.data.gNrc}
          disabled={props.readOnly}
          onInput={(e) => set("gNrc")(e.currentTarget.value)}
        />
      </Field>
      <Field label="Relationship" required>
        <input
          class={fieldControlClass}
          placeholder="e.g. Mother / Father / Guardian"
          value={props.data.relationship}
          disabled={props.readOnly}
          onInput={(e) => set("relationship")(e.currentTarget.value)}
        />
      </Field>
    </div>
  );
}
