import { For, Show } from "solid-js";
import type { RegistrationData } from "~/data/admission";
import { GENDER_OPTIONS, OTHER_LOCATION, regions, townshipsFor } from "~/data/admission";
import Field, { fieldControlClass, fieldSelectClass } from "~/components/ui/Field";

export interface FieldGroupProps {
  data: RegistrationData;
  onChange: (patch: Partial<RegistrationData>) => void;
  readOnly?: boolean;
}

/** Step 1 · Personal Information — shared by the Registration Wizard, the * Google onboarding wizard, and the Profile edit form.
 *
 * Region/State and Township are a dependent pair: picking a region resets the
 * township, "Other" as the region swaps the township select for a free-text
 * input, and "Other" as the township reveals a second free-text field. */
export default function PersonalInfoFields(props: FieldGroupProps) {
  const set = <K extends keyof RegistrationData>(key: K) => (value: string) => props.onChange({ [key]: value } as Partial<RegistrationData>);
  const setAll = (patch: Partial<RegistrationData>) => props.onChange(patch);

  const regionIsOther = () => props.data.region === OTHER_LOCATION;
  const showTownshipOtherField = () => !regionIsOther() && props.data.township === OTHER_LOCATION;

  const onRegionChange = (value: string) => setAll({ region: value, township: "", townshipOther: "", locationOther: "" });
  const onTownshipChange = (value: string) => setAll({ township: value, townshipOther: "" });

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
      <Field label="Gender" required>
        <select
          class={fieldSelectClass}
          value={props.data.gender}
          disabled={props.readOnly}
          onChange={(e) => set("gender")(e.currentTarget.value)}
        >
          <option value="">Select</option>
          <For each={GENDER_OPTIONS}>{(option) => <option value={option}>{option}</option>}</For>
        </select>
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
      <Field label="Telegram Username" required>
        <input
          class={fieldControlClass}
          placeholder="e.g. @shwesin"
          value={props.data.telegram}
          disabled={props.readOnly}
          onInput={(e) => set("telegram")(e.currentTarget.value)}
        />
      </Field>
      <Field label="Region/State" required>
        <select class={fieldSelectClass} value={props.data.region} disabled={props.readOnly} onChange={(e) => onRegionChange(e.currentTarget.value)}>
          <option value="">Select Region/State</option>
          <For each={regions}>{(region) => <option value={region}>{region}</option>}</For>
        </select>
      </Field>
      <Field label="Township" required hint={!props.data.region ? "Select a Region/State first" : undefined}>
        <Show
          when={!regionIsOther()}
          fallback={
            <input
              class={fieldControlClass}
              placeholder="Enter your location"
              value={props.data.locationOther}
              disabled={props.readOnly}
              onInput={(e) => set("locationOther")(e.currentTarget.value)}
            />
          }
        >
          <select
            class={fieldSelectClass}
            value={props.data.township}
            disabled={props.readOnly || !props.data.region}
            onChange={(e) => onTownshipChange(e.currentTarget.value)}
          >
            <option value="">Select Township</option>
            <For each={townshipsFor(props.data.region)}>{(township) => <option value={township}>{township}</option>}</For>
          </select>
        </Show>
      </Field>
      <Show when={showTownshipOtherField()}>
        <Field label="Please specify Township" required full>
          <input
            class={fieldControlClass}
            placeholder="Enter your township"
            value={props.data.townshipOther}
            disabled={props.readOnly}
            onInput={(e) => set("townshipOther")(e.currentTarget.value)}
          />
        </Field>
      </Show>
    </div>
  );
}
