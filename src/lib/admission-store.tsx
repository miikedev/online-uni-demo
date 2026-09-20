import type { JSX } from "solid-js";
import { createContext, useContext } from "solid-js";
import { createStore } from "solid-js/store";
import type { ApplicationStatus } from "~/data/admission";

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
  /** Program ids that have an unsubmitted, in-progress draft. */
  drafts: Record<string, boolean>;
}

export interface AdmissionActions {
  hasDraft(programId: string): boolean;
  setDraft(programId: string, hasDraft: boolean): void;
  submitApplication(programId: string): void;
  cancelSubmission(): void;
  setApplicationStatus(status: ApplicationStatus): void;
}

export type AdmissionStore = [AdmissionState, AdmissionActions];

const AdmissionContext = createContext<AdmissionStore>();

export function AdmissionProvider(props: { children: JSX.Element }) {
  const [state, setState] = createStore<AdmissionState>({
    applicationSubmitted: false,
    submittedProgram: "",
    applicationStatus: "Pending Approval",
    drafts: {},
  });

  const actions: AdmissionActions = {
    hasDraft: (programId) => !!state.drafts[programId],
    setDraft: (programId, hasDraft) => setState("drafts", programId, hasDraft),
    submitApplication: (programId) => {
      setState({
        applicationSubmitted: true,
        submittedProgram: programId,
        applicationStatus: "Pending Approval",
      });
      setState("drafts", programId, false);
    },
    cancelSubmission: () => {
      setState({ applicationSubmitted: false, submittedProgram: "", applicationStatus: "Pending Approval" });
    },
    setApplicationStatus: (status) => setState("applicationStatus", status),
  };

  return <AdmissionContext.Provider value={[state, actions]}>{props.children}</AdmissionContext.Provider>;
}

export function useAdmission(): AdmissionStore {
  const ctx = useContext(AdmissionContext);
  if (!ctx) throw new Error("useAdmission must be used within <AdmissionProvider>");
  return ctx;
}
