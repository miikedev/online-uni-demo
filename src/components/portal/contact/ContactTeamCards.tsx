import { For, Show } from "solid-js";
import { contactTeams } from "~/data/admission";

const mailIcon = '<path d="M2 4h20v16H2z"/><path d="M22 7l-10 5L2 7"/>';
const clockIcon = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';

export default function ContactTeamCards() {
  return (
    <div class="mb-12 grid grid-cols-2 gap-5 max-sm:grid-cols-1">
      <For each={contactTeams}>
        {(team) => (
          <div class="rounded-[10px] border-[1.5px] border-border p-[22px_24px]">
            <h4 class="mb-3 text-[14.5px] font-bold text-blue">{team.title}</h4>
            <p class="mb-4 text-[13px] leading-[1.9] text-ink-soft">{team.description}</p>

            <div class="flex flex-col gap-[10px] text-[13px]">
              <a
                href={`mailto:${team.email}`}
                class="flex items-center gap-2 font-semibold text-blue-mid hover:underline"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="h-[17px] w-[17px] shrink-0"
                  innerHTML={mailIcon}
                />
                {team.email}
              </a>
              <Show when={team.responseTime}>
                <div class="flex items-center gap-2 text-ink-soft">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="h-[17px] w-[17px] shrink-0"
                    innerHTML={clockIcon}
                  />
                  <span>
                    Response Time: <b class="text-ink">{team.responseTime}</b>
                  </span>
                </div>
              </Show>
            </div>
          </div>
        )}
      </For>
    </div>
  );
}