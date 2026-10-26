import { useNavigate } from "@solidjs/router";
import { Show, createMemo, createSignal, onCleanup } from "solid-js";
import Button from "~/components/ui/Button";
import ConfirmDialog from "~/components/ui/ConfirmDialog";
import FilePreviewModal from "~/components/ui/FilePreviewModal";
import QrPayModal from "~/components/ui/QrPayModal";
import Stepper from "~/components/ui/Stepper";
import { showToast } from "~/components/ui/Toast";
import type { FileAttachment, FileKey, Program, RegSnapshot } from "~/data/admission";
import { REGISTRATION_STEP_LABELS, emptyRegistrationData, fileDefs, qrPaymentMethods, validateRegistrationStep } from "~/data/admission";
import AcademicBackgroundFields from "~/components/portal/fields/AcademicBackgroundFields";
import GuardianInfoFields from "~/components/portal/fields/GuardianInfoFields";
import PersonalInfoFields from "~/components/portal/fields/PersonalInfoFields";
import type { AdmissionState } from "~/lib/admission-store";
import { useAdmission } from "~/lib/admission-store";
import AutoFilledHint from "./AutoFilledHint";
import ReadOnlyBanner from "./ReadOnlyBanner";
import StepAdditionalInfo from "./StepAdditionalInfo";
import StepPayment from "./StepPayment";
import StepPrivacyAgreement from "./StepPrivacyAgreement";
import StepReview from "./StepReview";

export type WizardMode = "new" | "edit" | "resubmit" | "view";

export interface RegistrationWizardProps {
  program: Program;
  mode: WizardMode;
}

function emptySnapshot(): RegSnapshot {
  return { data: { ...emptyRegistrationData }, files: {}, disabilityYes: false, cdmYes: null, step: 1 };
}

/** Documents already on file from Google onboarding / the student's profile,
 * so a returning student doesn't re-upload them for every new application. */
function profileFiles(state: AdmissionState): Partial<Record<FileKey, FileAttachment>> {
  const files: Partial<Record<FileKey, FileAttachment>> = {};
  if (state.profileFile) files.academic = state.profileFile;
  if (state.profileCdmFile) files.cdm = state.profileCdmFile;
  return files;
}

/** The 7-step application form: Personal -> Guardian -> Academic ->
 * Additional -> Payment -> Privacy -> Review. Mirrors the prototype's
 * regStep/regData/regFiles wizard, but backed by Solid signals + the mock
 * admission store instead of manual innerHTML re-renders. */
export default function RegistrationWizard(props: RegistrationWizardProps) {
  const navigate = useNavigate();
  const [state, actions] = useAdmission();

  const readOnly = () => props.mode === "view";
  const editing = () => props.mode === "edit" || props.mode === "resubmit";

  const initial = (): RegSnapshot => {
    if (props.mode !== "new") return state.submittedData ?? emptySnapshot();
    const draft = actions.getDraft(props.program.id);
    if (draft) return draft;
    // A brand-new application only inherits the profile once the student has
    // actually been through Google onboarding.
    if (!state.profileCompleted) return emptySnapshot();
    return { ...emptySnapshot(), data: { ...emptyRegistrationData, ...state.profile }, files: profileFiles(state) };
  };

  const seed = initial();
  const [step, setStep] = createSignal(props.mode === "new" ? seed.step : 1);
  const [data, setData] = createSignal({ ...seed.data });
  const [files, setFiles] = createSignal<Partial<Record<FileKey, FileAttachment>>>({ ...seed.files });
  const [disabilityYes, setDisabilityYes] = createSignal(seed.disabilityYes);
  const [cdmYes, setCdmYes] = createSignal(seed.cdmYes);
  const [agreeChecked, setAgreeChecked] = createSignal(readOnly() || editing());
  const [certifyChecked, setCertifyChecked] = createSignal(readOnly() || editing());

  const [previewKey, setPreviewKey] = createSignal<FileKey | null>(null);
  const [qrMethod, setQrMethod] = createSignal<"nugpay" | "sdb" | null>(null);
  const [confirmOpen, setConfirmOpen] = createSignal(false);

  const lastStep = () => (readOnly() ? 5 : 7);

  const patchData = (p: Partial<typeof emptyRegistrationData>) => setData((d) => ({ ...d, ...p }));
  const setFile = (key: FileKey) => (file: FileAttachment) => setFiles((f) => ({ ...f, [key]: file }));
  const removeFile = (key: FileKey) => () =>
    setFiles((f) => {
      const next = { ...f };
      delete next[key];
      return next;
    });

  const snapshot = (): RegSnapshot => ({
    data: data(),
    files: files(),
    disabilityYes: disabilityYes(),
    cdmYes: cdmYes(),
    step: step(),
  });

  const hasProgress = createMemo(() => {
    const d = data();
    const fieldsChanged = (Object.keys(emptyRegistrationData) as (keyof typeof emptyRegistrationData)[]).some(
      (key) => d[key] !== emptyRegistrationData[key],
    );
    return step() > 1 || disabilityYes() || cdmYes() !== null || Object.keys(files()).length > 0 || fieldsChanged;
  });

  // Save/clear the draft when leaving a brand-new (not yet submitted) form.
  onCleanup(() => {
    if (props.mode !== "new") return;
    if (hasProgress()) actions.saveDraft(props.program.id, snapshot());
    else actions.clearDraft(props.program.id);
  });

  const back = () => {
    if (step() > 1) {
      setStep((s) => s - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const backNav = () => {
    if (state.applicationSubmitted && (readOnly() || editing())) navigate("/portal/status");
    else navigate("/portal/applications");
  };

  const goTo = (n: number) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const next = () => {
    if (readOnly()) {
      if (step() < 5) return goTo(step() + 1);
      navigate("/portal/status");
      return;
    }
    if (step() === 4 && cdmYes() === false) {
      showToast("You cannot proceed — CDM student status is required", "error");
      return;
    }
    // Validate required fields for the current step.
    const missing = validateRegistrationStep(step(), data(), disabilityYes());
    if (missing.length) {
      showToast(`Please fill in: ${missing.join(", ")}`, "error");
      return;
    }
    if (step() === 5 && !files().payment) {
      showToast("Please attach your payment slip to continue", "error");
      return;
    }
    if (step() === 6 && !agreeChecked()) {
      showToast("Please agree to the terms to continue", "error");
      return;
    }
    if (step() === 7 && !certifyChecked()) {
      showToast("Please certify that your information is correct", "error");
      return;
    }
    if (step() < 7) return goTo(step() + 1);
    setConfirmOpen(true);
  };

  const confirmSubmit = () => {
    setConfirmOpen(false);
    const wasResubmit = props.mode === "resubmit";
    const wasEditing = editing();
    actions.submitApplication(props.program.id, snapshot());
    navigate("/portal/status");
    showToast(
      wasResubmit
        ? "Application resubmitted — pending approval"
        : wasEditing
          ? "Your changes have been saved"
          : "Application submitted — pending approval",
    );
  };

  const modalTitle = () => {
    if (props.mode === "resubmit") return "Resubmit your application?";
    if (editing()) return "Save changes to your application?";
    return "Submit your application?";
  };
  const modalDescription = () => {
    if (props.mode === "resubmit")
      return "Your application will be sent back to the admission office as Pending Approval for a fresh review.";
    if (editing())
      return "Your updated application will be re-submitted and will remain Pending Approval until the admission office reviews it.";
    return "Once submitted, your application status will be Pending Approval. You can still edit or cancel it while it is pending.";
  };

  const pageTitle = () => {
    if (readOnly()) return "Your Application Form";
    if (editing()) return "Edit Application Form";
    return "Application Form";
  };
  const pageSub = () => {
    if (readOnly()) return "A read-only copy of the application you submitted. Use Next and Back to review each step.";
    if (editing())
      return "Update any step and save your changes. Your application stays Pending Approval until the admission office reviews it.";
    return "Complete all seven steps to submit your application. Your progress is saved as you move between steps.";
  };
  const nextLabel = () => {
    if (readOnly()) return step() === lastStep() ? "Back to Status" : "Next";
    if (step() === 7) {
      if (editing()) return props.mode === "resubmit" ? "Resubmit Application" : "Save Changes";
      return "Submit Application";
    }
    return "Next";
  };

  const previewFile = () => (previewKey() ? files()[previewKey() as FileKey] : null);
  const previewLabel = () => (previewKey() ? fileDefs[previewKey() as FileKey].label : "");

  return (
    <div>
      <div class="mb-1 flex items-center gap-3">
        <button
          type="button"
          onClick={backNav}
          aria-label="Go back"
          class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-border bg-white transition-colors duration-150 hover:border-blue hover:bg-blue-tint"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-[18px] w-[18px] text-blue">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div class="text-[22px] font-extrabold text-blue">{pageTitle()}</div>
      </div>
      <p class="mb-7 text-[14px] leading-[1.6] text-ink-soft">{pageSub()}</p>

      <Show when={readOnly()}>
        <ReadOnlyBanner />
      </Show>

      <Stepper labels={readOnly() ? REGISTRATION_STEP_LABELS.slice(0, 5) : REGISTRATION_STEP_LABELS} current={step()} />

      <div class="mx-auto max-w-[920px] rounded-[10px] border-[1.5px] border-border p-9 max-sm:p-[22px_18px]">
        <Show when={step() === 1}>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 1 · Personal Information</div>
          <AutoFilledHint visible={state.profileCompleted && !readOnly()} />
          <PersonalInfoFields data={data()} onChange={patchData} readOnly={readOnly()} />
        </Show>
        <Show when={step() === 2}>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 2 · Guardian Information</div>
          <GuardianInfoFields data={data()} onChange={patchData} readOnly={readOnly()} />
        </Show>
        <Show when={step() === 3}>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 3 · Academic Background</div>
          <AcademicBackgroundFields
            data={data()}
            onChange={patchData}
            readOnly={readOnly()}
            programName={props.program.name}
            file={files().academic}
            onFileAttach={setFile("academic")}
            onFileRemove={removeFile("academic")}
            onFilePreview={() => setPreviewKey("academic")}
          />
        </Show>
        <Show when={step() === 4}>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 4 · Additional Information</div>
          <AutoFilledHint visible={state.profileCompleted && !readOnly()} />
          <StepAdditionalInfo
            special={data().special}
            onSpecialChange={(v) => patchData({ special: v })}
            disabilityYes={disabilityYes()}
            onDisabilityChange={setDisabilityYes}
            disabilityFile={files().disability}
            onDisabilityFileAttach={setFile("disability")}
            onDisabilityFileRemove={removeFile("disability")}
            onDisabilityFilePreview={() => setPreviewKey("disability")}
            cdmYes={cdmYes()}
            onCdmChange={setCdmYes}
            cdmFile={files().cdm}
            onCdmFileAttach={setFile("cdm")}
            onCdmFileRemove={removeFile("cdm")}
            onCdmFilePreview={() => setPreviewKey("cdm")}
            readOnly={readOnly()}
          />
        </Show>
        <Show when={step() === 5}>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 5 · Payment Attachment</div>
          <StepPayment
            file={files().payment}
            onFileAttach={setFile("payment")}
            onFileRemove={removeFile("payment")}
            onFilePreview={() => setPreviewKey("payment")}
            onShowQr={setQrMethod}
            readOnly={readOnly()}
          />
        </Show>
        <Show when={step() === 6 && !readOnly()}>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 6 · Privacy Agreement</div>
          <StepPrivacyAgreement checked={agreeChecked()} onChange={setAgreeChecked} />
        </Show>
        <Show when={step() === 7 && !readOnly()}>
          <div class="mb-4 text-[15px] font-bold text-blue">Step 7 · Review &amp; Submit</div>
          <StepReview
            data={data()}
            programName={props.program.name}
            disabilityYes={disabilityYes()}
            cdmYes={cdmYes()}
            files={files()}
            certifyChecked={certifyChecked()}
            onCertifyChange={setCertifyChecked}
            onEditStep={goTo}
            onPreview={setPreviewKey}
          />
        </Show>

        <div class="mt-8 flex justify-between border-t-[1.5px] border-blue-tint-2 pt-6">
          <Button variant="outline" class={step() === 1 ? "invisible" : ""} onClick={back}>
            Back
          </Button>
          <Button variant="primary" onClick={next}>
            {nextLabel()}
          </Button>
        </div>
      </div>

      <FilePreviewModal open={previewKey() !== null} onClose={() => setPreviewKey(null)} title={previewLabel()} file={previewFile()} />
      <QrPayModal open={qrMethod() !== null} onClose={() => setQrMethod(null)} method={qrMethod() ? qrPaymentMethods[qrMethod() as string] : undefined} />
      <ConfirmDialog
        open={confirmOpen()}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmSubmit}
        title={modalTitle()}
        description={modalDescription()}
        cancelLabel="Review again"
        confirmLabel="Confirm & Submit"
      />
    </div>
  );
}
