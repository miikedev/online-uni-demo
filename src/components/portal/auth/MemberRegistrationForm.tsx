import { useNavigate } from "@solidjs/router";
import { createSignal } from "solid-js";
import Button from "~/components/ui/Button";
import Field, { fieldControlClass, fieldSelectClass } from "~/components/ui/Field";
import { showToast } from "~/components/ui/Toast";
import AuthCard from "./AuthCard";

export default function MemberRegistrationForm() {
  const navigate = useNavigate();
  const [level, setLevel] = createSignal("Bachelor Degree");

  const save = () => {
    showToast("Registration successful — welcome!");
    navigate("/portal");
  };

  return (
    <AuthCard maxWidth={760} title="Member Registration" subtitle="Applicant Information">
      <div class="grid grid-cols-2 gap-x-6 gap-y-5 max-sm:grid-cols-1">
        <Field label="Full Name (Myanmar)" required hint={'ကျေးဇူးပြု၍ "မ" သို့မဟုတ် "မောင်" မပါဘဲ အမည်ကို ထည့်သွင်းပါ။'}>
          <input class={fieldControlClass} placeholder="ရွှေစင်" />
        </Field>
        <Field label="Full Name (English)" required hint={'Please enter your name without "Ma" or "Mg".'}>
          <input class={fieldControlClass} placeholder="eg. Shwe Sin" />
        </Field>
        <Field label="NRC / National ID Number">
          <input class={fieldControlClass} placeholder="Example: 5/KaLaTa(N)123456" />
        </Field>
        <Field label="Birthday" required>
          <input type="date" class={fieldControlClass} />
        </Field>
        <Field label="Password" required hint="Must be at least 8 characters, including uppercase, lowercase letters and numbers.">
          <input type="password" class={fieldControlClass} />
        </Field>
        <Field label="Email Address" required>
          <input type="email" class={fieldControlClass} />
        </Field>
        <Field label="Confirm Password" required>
          <input type="password" class={fieldControlClass} />
        </Field>
        <Field label="Want to apply at the academic level" required>
          <select class={fieldSelectClass} value={level()} onChange={(e) => setLevel(e.currentTarget.value)}>
            <option>Bachelor Degree</option>
            <option>Master Degree</option>
            <option>Doctoral Degree</option>
            <option>Diploma/Certificate</option>
          </select>
        </Field>
      </div>
      <div class="flex justify-between gap-3 border-t-[1.5px] border-blue-tint-2 pt-6">
        <Button variant="outline" onClick={() => navigate("/portal/privacy")}>
          Back
        </Button>
        <Button variant="primary" onClick={save}>
          Save
        </Button>
      </div>
    </AuthCard>
  );
}
