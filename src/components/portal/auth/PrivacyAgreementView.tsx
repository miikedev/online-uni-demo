import { useNavigate } from "@solidjs/router";
import { createSignal } from "solid-js";
import Button from "~/components/ui/Button";
import { showToast } from "~/components/ui/Toast";
import AuthCard from "./AuthCard";

export default function PrivacyAgreementView() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = createSignal(false);

  const next = () => {
    if (!agreed()) {
      showToast("Please agree to the personal data policy to continue", "error");
      return;
    }
    navigate("/portal/signup");
  };

  return (
    <AuthCard maxWidth={640} title="Agreement on the Processing of Personal Data">
      <p class="-mt-[6px] text-[13px] leading-[1.7] text-ink-soft">
        By submitting this application, the applicant agrees that MNOU University may collect, use, store, and
        process personal data for purposes related to student admissions, including application review, academic
        record creation, communication, identity verification, and coordination with relevant institutions or
        authorities.
      </p>
      <p class="text-[13px] leading-[1.7] text-ink-soft">
        All personal data will be handled confidentially and securely in accordance with applicable data protection
        laws and university policies. The information provided will be used solely for admission and enrollment
        purposes and retained only for the required period.
      </p>
      <p class="text-[13px] leading-[1.7] text-ink-soft">
        Applicants have the right to request access to, correction of, or deletion of their personal data, subject to
        legal and institutional requirements.
      </p>
      <label class="flex items-start gap-[10px] rounded-[8px] border-[1.5px] border-border bg-blue-tint p-4">
        <input
          type="checkbox"
          checked={agreed()}
          onChange={(e) => setAgreed(e.currentTarget.checked)}
          class="mt-[2px] h-4 w-4 shrink-0 accent-blue"
        />
        <span class="text-[13px] leading-[1.6] text-ink">
          I have read and agree to the processing of my personal data for admission purposes.
        </span>
      </label>
      <div class="flex justify-between gap-3">
        <Button variant="outline" onClick={() => navigate("/portal/login")}>
          Back
        </Button>
        <Button variant="primary" onClick={next}>
          Next
        </Button>
      </div>
    </AuthCard>
  );
}
