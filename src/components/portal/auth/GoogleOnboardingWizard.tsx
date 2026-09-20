import { useNavigate } from "@solidjs/router";
import { createSignal } from "solid-js";
import Button from "~/components/ui/Button";
import FilePreviewModal from "~/components/ui/FilePreviewModal";
import Stepper from "~/components/ui/Stepper";
import { showToast } from "~/components/ui/Toast";
import type { FileAttachment, RegistrationData } from "~/data/admission";
import { GOOGLE_ONBOARDING_STEP_LABELS } from "~/data/admission";
import AcademicBackgroundFields from "~/components/portal/fields/AcademicBackgroundFields";
import GuardianInfoFields from "~/components/portal/fields/GuardianInfoFields";
import PersonalInfoFields from "~/components/portal/fields/PersonalInfoFields";
import AuthCard from "./AuthCard";

const emptyData: RegistrationData = {
  mmName: "",
  enName: "",
  nationality: "",
  nrc: "",
  birthday: "",
  religion: "",
  email: "",
  location: "",
  gMmName: "",
  gEnName: "",
  gNrc: "",
  relationship: "",
  institutionType: "Public",
  lastSchool: "",
  lastYear: "",
  previousDegree: "",
  special: "",
};

/** 3-step profile-completion wizard shown right after "Google Sign In" on
 * the Login screen (mock: there is no real Google auth yet — this always
 * runs so the rest of the portal has a populated mock profile to work
 * with). Completing it lands on the portal Home page. */
export default function GoogleOnboardingWizard() {
  const navigate = useNavigate();
  const [step, setStep] = createSignal(1);
  const [data, setData] = createSignal<RegistrationData>({ ...emptyData });
  const [file, setFile] = createSignal<FileAttachment | null>(null);
  const [previewOpen, setPreviewOpen] = createSignal(false);

  const patch = (p: Partial<RegistrationData>) => setData((d) => ({ ...d, ...p }));

  const back = () => setStep((s) => Math.max(1, s - 1));
  const next = () => {
    if (step() === 3) {
      if (!file()) {
        showToast("Please attach your Academic Records to continue", "error");
        return;
      }
      showToast("Profile completed — welcome!");
      navigate("/portal");
      return;
    }
    setStep((s) => s + 1);
  };

  return (
    <AuthCard maxWidth={760} title="Complete Your Profile" subtitle="Just a few details before you can apply">
      <Stepper labels={GOOGLE_ONBOARDING_STEP_LABELS} current={step()} class="mb-2" />

      {step() === 1 && (
        <>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 1 · Personal Information</div>
          <PersonalInfoFields data={data()} onChange={patch} />
        </>
      )}
      {step() === 2 && (
        <>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 2 · Guardian Information</div>
          <GuardianInfoFields data={data()} onChange={patch} />
        </>
      )}
      {step() === 3 && (
        <>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 3 · Academic Background</div>
          <AcademicBackgroundFields
            data={data()}
            onChange={patch}
            file={file()}
            onFileAttach={setFile}
            onFileRemove={() => setFile(null)}
            onFilePreview={() => setPreviewOpen(true)}
          />
        </>
      )}

      <div class="flex justify-between gap-3 border-t-[1.5px] border-blue-tint-2 pt-6">
        <Button variant="outline" class={step() === 1 ? "invisible" : ""} onClick={back}>
          Back
        </Button>
        <Button variant="primary" onClick={next}>
          {step() === 3 ? "Finish Setup" : "Next"}
        </Button>
      </div>

      <FilePreviewModal
        open={previewOpen()}
        onClose={() => setPreviewOpen(false)}
        title="Academic Records"
        file={file()}
      />
    </AuthCard>
  );
}
