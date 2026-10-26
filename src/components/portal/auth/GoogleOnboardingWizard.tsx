import { useNavigate } from "@solidjs/router";
import { createSignal } from "solid-js";
import Button from "~/components/ui/Button";
import FilePreviewModal from "~/components/ui/FilePreviewModal";
import Stepper from "~/components/ui/Stepper";
import { showToast } from "~/components/ui/Toast";
import type { FileAttachment, FileKey, RegistrationData } from "~/data/admission";
import {
  GOOGLE_ONBOARDING_STEP_COUNT,
  GOOGLE_ONBOARDING_STEP_LABELS,
  GOOGLE_ONBOARDING_STEP_TITLES,
  emptyRegistrationData,
  fileDefs,
  validateOnboardingStep,
} from "~/data/admission";
import AcademicBackgroundFields from "~/components/portal/fields/AcademicBackgroundFields";
import AdditionalInfoFields from "~/components/portal/fields/AdditionalInfoFields";
import GuardianInfoFields from "~/components/portal/fields/GuardianInfoFields";
import PersonalInfoFields from "~/components/portal/fields/PersonalInfoFields";
import { useAdmission } from "~/lib/admission-store";
import AuthCard from "./AuthCard";

/** 4-step profile-completion wizard shown right after "Google Sign In" on the
 * Login screen (mock: there is no real Google auth yet — this always runs so
 * the rest of the portal has a populated mock profile to work with).
 * Completing it stores the profile + uploaded documents in the admission
 * store and lands on the portal Home page. */
export default function GoogleOnboardingWizard() {
  const navigate = useNavigate();
  const [, actions] = useAdmission();

  const [step, setStep] = createSignal(1);
  const [data, setData] = createSignal<RegistrationData>({ ...emptyRegistrationData });
  const [disabilityYes, setDisabilityYes] = createSignal(false);
  const [files, setFiles] = createSignal<Partial<Record<FileKey, FileAttachment>>>({});
  const [previewKey, setPreviewKey] = createSignal<FileKey | null>(null);

  const patch = (p: Partial<RegistrationData>) => setData((d) => ({ ...d, ...p }));
  const setFile = (key: FileKey) => (file: FileAttachment) => setFiles((f) => ({ ...f, [key]: file }));
  const removeFile = (key: FileKey) => () =>
    setFiles((f) => {
      const next = { ...f };
      delete next[key];
      return next;
    });

  const goTo = (n: number) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const next = () => {
    const n = step();
    const missing = validateOnboardingStep(n, data(), disabilityYes());
    if (missing.length) {
      showToast(`Please fill in: ${missing.join(", ")}`, "error");
      return;
    }
    if (n === 3 && !files().academic) {
      showToast("Please attach your Academic Records to continue", "error");
      return;
    }
    if (n === 4 && !files().cdm) {
      showToast("Please attach your CDM Recognition Letter / Self-Declaration to continue", "error");
      return;
    }
    if (n < GOOGLE_ONBOARDING_STEP_COUNT) return goTo(n + 1);

    actions.completeOnboarding(data(), files());
    navigate("/portal");
    showToast("Profile completed — welcome!");
  };

  const back = () => {
    if (step() > 1) goTo(step() - 1);
  };

  const previewFile = () => (previewKey() ? files()[previewKey() as FileKey] : null);
  const previewLabel = () => (previewKey() ? fileDefs[previewKey() as FileKey].label : "");

  return (
    <AuthCard maxWidth={760} title="Complete Your Profile" subtitle="Just a few details before you can apply">
      <Stepper labels={GOOGLE_ONBOARDING_STEP_LABELS} current={step()} class="mb-2" />

      <div class="mb-4 text-[15px] font-bold text-blue">{GOOGLE_ONBOARDING_STEP_TITLES[step() - 1]}</div>

      {step() === 1 && <PersonalInfoFields data={data()} onChange={patch} />}
      {step() === 2 && <GuardianInfoFields data={data()} onChange={patch} />}
      {step() === 3 && (
        <AcademicBackgroundFields
          data={data()}
          onChange={patch}
          file={files().academic}
          onFileAttach={setFile("academic")}
          onFileRemove={removeFile("academic")}
          onFilePreview={() => setPreviewKey("academic")}
        />
      )}
      {step() === 4 && (
        <AdditionalInfoFields
          data={data()}
          onChange={patch}
          disabilityYes={disabilityYes()}
          onDisabilityChange={setDisabilityYes}
          cdmFile={files().cdm}
          onCdmFileAttach={setFile("cdm")}
          onCdmFileRemove={removeFile("cdm")}
          onCdmFilePreview={() => setPreviewKey("cdm")}
        />
      )}

      <div class="flex justify-between gap-3 border-t-[1.5px] border-blue-tint-2 pt-6">
        <Button variant="outline" class={step() === 1 ? "invisible" : ""} onClick={back}>
          Back
        </Button>
        <Button variant="primary" onClick={next}>
          {step() === GOOGLE_ONBOARDING_STEP_COUNT ? "Finish Setup" : "Next"}
        </Button>
      </div>

      <FilePreviewModal open={previewKey() !== null} onClose={() => setPreviewKey(null)} title={previewLabel()} file={previewFile()} />
    </AuthCard>
  );
}
