import Badge from "~/components/ui/Badge";
import { admissionCycle, mockApplicant, programs, statusBadgeVariant } from "~/data/admission";
import { useAdmission } from "~/lib/admission-store";

export default function StatusSummaryCard() {
  const [state] = useAdmission();
  const programName = () => programs.find((p) => p.id === state.submittedProgram)?.name ?? state.submittedProgram;

  return (
    <div class="mb-7 grid grid-cols-2 gap-5 max-sm:grid-cols-1">
      <div class="rounded-[10px] border-[1.5px] border-border p-[20px_22px]">
        <div class="mb-[10px] text-[11.5px] font-semibold uppercase tracking-[0.05em] text-ink-soft">{programName()}</div>
        <div class="grid grid-cols-2 gap-[8px_18px] text-[13px] max-sm:grid-cols-1">
          <div>
            <span class="text-ink-soft">Applicant ID</span>
            <br />
            <b>{mockApplicant.id}</b>
          </div>
          <div>
            <span class="text-ink-soft">Applicant Name</span>
            <br />
            <b>{mockApplicant.displayName}</b>
          </div>
          <div>
            <span class="text-ink-soft">Field of Study</span>
            <br />
            <b>{mockApplicant.fieldOfStudy}</b>
          </div>
          <div>
            <span class="text-ink-soft">Batch / Academic Year</span>
            <br />
            <b>{mockApplicant.batch}</b>
          </div>
          <div>
            <span class="text-ink-soft">Application Status</span>
            <br />
            <Badge variant={statusBadgeVariant[state.applicationStatus]} class="mt-2 inline-block">
              {state.applicationStatus}
            </Badge>
          </div>
        </div>
      </div>

      <div class="rounded-[10px] border-[1.5px] border-border p-[20px_22px]">
        <div class="mb-[10px] text-[11.5px] font-semibold uppercase tracking-[0.05em] text-ink-soft">Information Centre</div>
        <div class="grid grid-cols-2 gap-[8px_18px] text-[13px] max-sm:grid-cols-1">
          <div>
            <span class="text-ink-soft">Opening Date</span>
            <br />
            <b>{admissionCycle.openingDate}</b>
          </div>
          <div>
            <span class="text-ink-soft">Closing Date</span>
            <br />
            <b class="text-red">{admissionCycle.closingDate}</b>
          </div>
        </div>
      </div>
    </div>
  );
}
