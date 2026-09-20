import { useNavigate } from "@solidjs/router";
import { Show, createSignal } from "solid-js";
import PortalLayout from "~/components/portal/PortalLayout";
import StatusActionPanel from "~/components/portal/status/StatusActionPanel";
import StatusSummaryCard from "~/components/portal/status/StatusSummaryCard";
import Button from "~/components/ui/Button";
import ConfirmDialog from "~/components/ui/ConfirmDialog";
import { showToast } from "~/components/ui/Toast";
import { useAdmission } from "~/lib/admission-store";

export default function PortalStatusRoute() {
  const navigate = useNavigate();
  const [state, actions] = useAdmission();
  const [cancelOpen, setCancelOpen] = createSignal(false);

  const registerHref = (mode: "edit" | "view" | "resubmit") => `/portal/applications/${state.submittedProgram}/register?mode=${mode}`;

  const confirmCancel = () => {
    setCancelOpen(false);
    actions.cancelSubmission();
    navigate("/portal/applications");
    showToast("Your submission has been cancelled");
  };

  return (
    <PortalLayout title="Your Admission Status">
      <div class="mb-1 text-[22px] font-extrabold text-blue">Admission Status</div>
      <p class="mb-7 text-[14px] leading-[1.6] text-ink-soft">Track the progress of your submitted application in real time.</p>

      <Show
        when={state.applicationSubmitted}
        fallback={
          <div class="rounded-[10px] border-[1.5px] border-dashed border-border bg-blue-tint p-9 text-center">
            <p class="mb-4 text-[13.5px] text-ink-soft">You don't have a submitted application yet.</p>
            <Button href="/portal/applications">Browse Programs</Button>
          </div>
        }
      >
        <StatusSummaryCard />
        <StatusActionPanel
          status={state.applicationStatus}
          onEdit={() => navigate(registerHref("edit"))}
          onCancel={() => setCancelOpen(true)}
          onView={() => navigate(registerHref("view"))}
          onResubmit={() => navigate(registerHref("resubmit"))}
        />

        <div class="mt-7 rounded-[10px] border-[1.5px] border-dashed border-border bg-blue-tint p-[16px_18px]">
          <div class="mb-2 text-[11.5px] font-semibold uppercase tracking-[0.05em] text-ink-soft">
            Prototype preview — simulate admin decision
          </div>
          <div class="flex flex-wrap gap-[10px]">
            <Button variant="outline" size="sm" onClick={() => actions.setApplicationStatus("Pending Approval")}>
              Pending Approval
            </Button>
            <Button variant="outline" size="sm" onClick={() => actions.setApplicationStatus("Approved")}>
              Approved
            </Button>
            <Button variant="outline" size="sm" onClick={() => actions.setApplicationStatus("Rejected")}>
              Rejected
            </Button>
          </div>
        </div>
      </Show>

      <ConfirmDialog
        open={cancelOpen()}
        onClose={() => setCancelOpen(false)}
        onConfirm={confirmCancel}
        title="Cancel your submission?"
        description="Your application will be withdrawn and removed from review. You may apply again while admissions are still open."
        cancelLabel="Keep Application"
        confirmLabel="Cancel Submission"
        danger
      />
    </PortalLayout>
  );
}
