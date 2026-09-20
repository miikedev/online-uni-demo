import { Show } from "solid-js";
import Badge from "~/components/ui/Badge";
import Button from "~/components/ui/Button";
import type { Program } from "~/data/admission";
import { statusBadgeVariant } from "~/data/admission";
import { useAdmission } from "~/lib/admission-store";

/** Renders the program's CTA/status based on the mock admission store: a
 * student may only hold one submitted application across all programs
 * (Bachelor's/Diploma), mirroring the prototype's buildProgramCards(). */
export default function ProgramCard(props: { program: Program }) {
  const [state] = useAdmission();
  const registerHref = () => `/portal/applications/${props.program.id}/register`;

  const isSubmitted = () => state.applicationSubmitted && state.submittedProgram === props.program.id;
  const isOtherSubmitted = () => state.applicationSubmitted && state.submittedProgram !== props.program.id;
  const applyLabel = () => (state.drafts[props.program.id] ? "Click to continue" : props.program.ctaLabel);

  return (
    <div class="flex flex-col gap-[14px] rounded-[10px] border-[1.5px] border-border p-[22px_24px]">
      <h3 class="text-[16px] font-bold text-blue">
        {props.program.name}
        <Show when={isSubmitted()}>
          <Badge variant={statusBadgeVariant[state.applicationStatus]} class="ml-[10px] align-[2px]">
            {state.applicationStatus}
          </Badge>
        </Show>
      </h3>

      <div class="flex gap-7 text-[13px] text-ink-soft">
        <div>
          Opening date
          <span class="mt-[2px] block text-[13.5px] font-bold text-ink">{props.program.openDate}</span>
        </div>
        <div>
          Closed date
          <span class="mt-[2px] block text-[13.5px] font-bold text-ink">{props.program.closeDate}</span>
        </div>
      </div>

      <Show
        when={!isOtherSubmitted()}
        fallback={
          <Show
            when={state.applicationStatus === "Rejected"}
            fallback={<p class="m-0 text-[12.5px] text-ink-soft">Unavailable — you already have a submitted application.</p>}
          >
            <Button href={registerHref()} class="self-start">
              {applyLabel()}
            </Button>
          </Show>
        }
      >
        <Show
          when={!isSubmitted()}
          fallback={
            <Show
              when={state.applicationStatus === "Rejected"}
              fallback={
                <Button href="/portal/status" class="self-start">
                  View Detail
                </Button>
              }
            >
              <div class="flex flex-wrap gap-[10px]">
                <Button href={registerHref()}>Resubmit Application</Button>
                <Button href="/portal/status" variant="outline">
                  View Detail
                </Button>
              </div>
            </Show>
          }
        >
          <Button href={registerHref()} class="self-start">
            {applyLabel()}
          </Button>
        </Show>
      </Show>
    </div>
  );
}
