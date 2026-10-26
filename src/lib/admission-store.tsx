import type { JSX } from "solid-js";
import { createContext, useContext } from "solid-js";
import { createStore, produce } from "solid-js/store";
import type { ApplicationStatus, FileAttachment, FileKey, RegSnapshot, RegistrationData } from "~/data/admission";
import { mockProfile, mockProfileFile } from "~/data/admission";

// Mock, client-only "session" for the admission portal. There is no backend
// yet (see project notes) — this store exists purely so the UI can behave
// correctly across navigations within a single browser session. State
// resets on full page reload, same as the original prototype. It is scoped
// to /portal/* via src/routes/portal.tsx (a persistent layout route), so it
// survives navigation between portal screens without losing progress.

export interface AdmissionState {
  applicationSubmitted: boolean;
  /** Program id (see ~/data/admission Program.id) of the submitted/active application. */
  submittedProgram: string;
  applicationStatus: ApplicationStatus;
  /** Unsubmitted, in-progress drafts keyed by program id. */
  drafts: Record<string, RegSnapshot>;
  /** Snapshot taken at submit time — drives the read-only copy and "Edit". */
  submittedData: RegSnapshot | null;
  /** True once the Google-onboarding wizard has been finished, which unlocks
   * the "Auto-filled from your profile" hints on the registration wizard. */
  profileCompleted: boolean;
  /** "My Profile" — independent of any submitted application. */
  profile: RegistrationData;
  profileFile: FileAttachment | null;
  /** CDM Recognition Letter / Self-Declaration captured during onboarding, so a
   * later application can reuse it instead of asking the student to re-upload. */
  profileCdmFile: FileAttachment | null;
}

export interface AdmissionActions {
  getDraft(programId: string): RegSnapshot | undefined;
  saveDraft(programId: string, snapshot: RegSnapshot): void;
  clearDraft(programId: string): void;
  submitApplication(programId: string, snapshot: RegSnapshot): void;
  cancelSubmission(): void;
  setApplicationStatus(status: ApplicationStatus): void;
  updateProfile(patch: Partial<RegistrationData>): void;
  setProfileFile(file: FileAttachment): void;
  removeProfileFile(): void;
  setProfileCdmFile(file: FileAttachment): void;
  removeProfileCdmFile(): void;
  /** Called when the Google-onboarding wizard finishes: stores the collected
   * profile + documents and marks the profile as complete. */
  completeOnboarding(data: RegistrationData, files: Partial<Record<FileKey, FileAttachment>>): void;
}

export type AdmissionStore = [AdmissionState, AdmissionActions];

const AdmissionContext = createContext<AdmissionStore>();

export function AdmissionProvider(props: { children: JSX.Element }) {
  const [state, setState] = createStore<AdmissionState>({
    applicationSubmitted: false,
    submittedProgram: "",
    applicationStatus: "Pending Approval",
    drafts: {},
    submittedData: null,
    profileCompleted: false,
    profile: { ...mockProfile },
    profileFile: { ...mockProfileFile },
    profileCdmFile: null,
  });

  const actions: AdmissionActions = {
    getDraft: (programId) => state.drafts[programId],
    saveDraft: (programId, snapshot) => setState("drafts", programId, snapshot),
    clearDraft: (programId) =>
      setState(
        "drafts",
        produce((drafts) => {
          delete drafts[programId];
        }),
      ),
    submitApplication: (programId, snapshot) => {
      setState({
        applicationSubmitted: true,
        submittedProgram: programId,
        applicationStatus: "Pending Approval",
        submittedData: snapshot,
      });
      actions.clearDraft(programId);
    },
    cancelSubmission: () => {
      setState({
        applicationSubmitted: false,
        submittedProgram: "",
        applicationStatus: "Pending Approval",
        submittedData: null,
      });
    },
    setApplicationStatus: (status) => setState("applicationStatus", status),
    updateProfile: (patch) => setState("profile", (p) => ({ ...p, ...patch })),
    setProfileFile: (file) => setState("profileFile", file),
    removeProfileFile: () => setState("profileFile", null),
    setProfileCdmFile: (file) => setState("profileCdmFile", file),
    removeProfileCdmFile: () => setState("profileCdmFile", null),
    completeOnboarding: (data, files) => {
      setState("profile", { ...data });
      setState("profileCompleted", true);
      if (files.academic) setState("profileFile", files.academic);
      if (files.cdm) setState("profileCdmFile", files.cdm);
    },
  };

  return <AdmissionContext.Provider value={[state, actions]}>{props.children}</AdmissionContext.Provider>;
}

export function useAdmission(): AdmissionStore {
  const ctx = useContext(AdmissionContext);
  if (!ctx) throw new Error("useAdmission must be used within <AdmissionProvider>");
  return ctx;
}
