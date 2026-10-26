import { A } from "@solidjs/router";
import { For, Show } from "solid-js";
import type { FacultyPage } from "~/data/academic";
import { departmentHref, type Department } from "~/data/departments";

export default function DepartmentGrid(props: { faculty: FacultyPage; departments: Department[] }) {
  return (
    <section class="bg-white pb-24 pt-11">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="flex flex-wrap items-end justify-between gap-5 pb-7">
          <div>
            <h2 class="text-[clamp(20px,2.6vw,26px)] font-extrabold text-blue">Departments</h2>
            <p class="mt-2 max-w-[520px] text-[13.5px] leading-[1.6] text-ink-soft">
              Explore the departments and programs within the {props.faculty.title}.
            </p>
          </div>
          <span class="rounded-[20px] border-[1.5px] border-border px-3 py-[5px] text-xs font-bold text-blue-mid">
            {props.departments.length} departments
          </span>
        </div>
        <Show when={props.departments.some(item => item.provisional)}>
          <p class="mb-5 rounded-lg border border-border p-4 text-sm text-ink-soft">These subject-based department groupings are provisional. Official department names and program membership are awaiting confirmation.</p>
        </Show>
        <div class="grid grid-cols-2 gap-[14px] max-[760px]:grid-cols-1">
          <For each={props.departments}>{department => (
            <A href={departmentHref(department)} class="group flex items-center gap-[14px] rounded-xl border-[1.5px] border-border bg-white px-5 py-[18px] shadow-1 transition hover:-translate-y-0.5 hover:border-blue-mid hover:shadow-2 focus-visible:outline-2 focus-visible:outline-blue">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-6 w-6 shrink-0 text-blue">
                <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 10h.01M15 10h.01" />
              </svg>
              <span class="min-w-0 flex-1">
                <span class="block text-[11px] font-bold uppercase tracking-[0.05em] text-blue-mid">{department.programs.length} {department.programs.length === 1 ? "program" : "programs"}</span>
                <span class="mt-0.5 block text-sm font-semibold leading-[1.5] text-ink">{department.name}</span>
              </span>
              <span aria-hidden="true" class="text-blue-mid">→</span>
            </A>
          )}</For>
        </div>
      </div>
    </section>
  );
}
