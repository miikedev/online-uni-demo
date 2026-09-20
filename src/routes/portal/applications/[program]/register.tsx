import { HttpStatusCode } from "@solidjs/start";
import { useNavigate, useParams, useSearchParams } from "@solidjs/router";
import { Show, createEffect, createMemo } from "solid-js";
import ErrorPage from "~/components/ErrorPage";
import PortalLayout from "~/components/portal/PortalLayout";
import RegistrationWizard, { type WizardMode } from "~/components/portal/registration/RegistrationWizard";
import { programs } from "~/data/admission";
import { errorPages } from "~/data/pages";
import { useAdmission } from "~/lib/admission-store";

const VALID_MODES: WizardMode[] = ["edit", "resubmit", "view"];

export default function PortalRegisterRoute() {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [state] = useAdmission();

  const program = createMemo(() => programs.find((p) => p.id === params.program));
  const mode = createMemo<WizardMode>(() => {
    const m = searchParams.mode;
    return VALID_MODES.includes(m as WizardMode) ? (m as WizardMode) : "new";
  });

  // A student may only hold one submitted (non-rejected) application at a
  // time — mirrors the prototype's startRegistration() guard for anyone who
  // navigates here directly instead of through a ProgramCard button.
  createEffect(() => {
    if (!program()) return;
    if (mode() === "new" && state.applicationSubmitted && state.applicationStatus !== "Rejected") {
      navigate("/portal/status", { replace: true });
    }
  });

  return (
    <Show
      when={program()}
      fallback={
        <>
          <HttpStatusCode code={404} />
          <ErrorPage code={404} {...errorPages[404]} />
        </>
      }
    >
      {(p) => (
        <PortalLayout title="Begin Your Academic Journey">
          <RegistrationWizard program={p()} mode={mode()} />
        </PortalLayout>
      )}
    </Show>
  );
}
