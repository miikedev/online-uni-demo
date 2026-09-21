import { Show } from "solid-js";
import Button from "~/components/ui/Button";
import { rejectRemark } from "~/data/admission";

const LockHint = () => (
  <div class="mt-3 flex items-center gap-2 text-[11.5px] text-ink-soft">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-[15px] w-[15px]">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </svg>
    Form locked — view only
  </div>
);

export interface StatusActionPanelProps {
  status: "Pending Approval" | "Approved" | "Rejected";
  onEdit: () => void;
  onCancel: () => void;
  onView: () => void;
  onResubmit: () => void;
}

export default function StatusActionPanel(props: StatusActionPanelProps) {
  return (
    <Show
      when={props.status === "Pending Approval"}
      fallback={
        <Show
          when={props.status === "Approved"}
          fallback={
            <div class="rounded-[10px] border-[1.5px] border-red bg-red-bg p-[22px_24px]">
              <div class="flex items-start gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mt-[2px] h-5 w-5 shrink-0 text-red">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5" />
                  <path d="M12 16h.01" />
                </svg>
                <div>
                  <h3 class="mb-[6px] text-[15.5px] font-extrabold text-ink">Application Rejected</h3>
                  <p class="text-[13px] leading-[1.7] text-ink-soft">
                    Your application was not accepted. Your form is locked and can no longer be edited.
                  </p>
                </div>
              </div>
              <div class="mt-4 rounded-[10px] border-[1.5px] border-border bg-white p-[16px_18px]">
                <div class="mb-[6px] text-[11.5px] font-semibold uppercase tracking-[0.05em] text-ink-soft">
                  Remark from School Admin
                </div>
                <p class="text-[13px] leading-[1.7] text-ink">{rejectRemark}</p>
              </div>
              <div class="mt-4 flex flex-wrap gap-3">
                <Button size="sm" onClick={props.onResubmit}>
                  Resubmit Application
                </Button>
              </div>
              <LockHint />
            </div>
          }
        >
          <div class="rounded-[10px] border-[1.5px] border-green bg-green-bg p-[22px_24px]">
            <div class="flex items-start gap-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mt-[2px] h-5 w-5 shrink-0 text-green">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5l2.5 2.5L16 9.5" />
              </svg>
              <div>
                <h3 class="mb-[6px] text-[15.5px] font-extrabold text-ink">Application Approved</h3>
                <p class="text-[13px] leading-[1.7] text-ink-soft">
                  Congratulations — your application has been approved by the admission office. Your form is now
                  locked and can no longer be edited. Enrollment details will be sent to your registered email.
                </p>
              </div>
            </div>
            <div class="mt-4 flex flex-wrap gap-3">
              <Button variant="outline" size="sm" onClick={props.onView}>
                View Application Form
              </Button>
            </div>
            <LockHint />
          </div>
        </Show>
      }
    >
      <div class="rounded-[10px] border-[1.5px] border-orange bg-orange-bg p-[22px_24px]">
        <div class="flex items-start gap-3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mt-[2px] h-5 w-5 shrink-0 text-orange">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <div>
            <h3 class="mb-[6px] text-[15.5px] font-extrabold text-ink">Pending Approval</h3>
            <p class="text-[13px] leading-[1.7] text-ink-soft">
              Your application has been received and is waiting for review by the admission office. While it is
              pending you may still edit your application form or cancel your submission. Once a decision is made,
              the form will be locked.
            </p>
          </div>
        </div>
        <div class="mt-4 flex flex-wrap gap-3">
          <Button size="sm" onClick={props.onEdit}>
            Edit Application Form
          </Button>
          <Button variant="outline" size="sm" class="!border-red !text-red hover:!bg-red-bg" onClick={props.onCancel}>
            Cancel Submission
          </Button>
        </div>
      </div>
    </Show>
  );
}
