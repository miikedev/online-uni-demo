import type { Faculty } from "~/data/academic";
import { departments } from "~/data/departments";

export default function FacultyCard(props: { faculty: Faculty }) {
  return (
    <a
      href={
        props.faculty.slug
          ? `/academic/faculties/${props.faculty.slug}`
          : undefined
      }
      class="group flex flex-col rounded-[12px] border-[1.5px] border-border bg-white p-6 shadow-1 transition-all duration-[180ms] hover:-translate-y-[3px] hover:border-blue-tint-2 hover:shadow-2"
    >
      <div class="mb-[18px] flex items-start justify-between gap-3">
        <div class="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-white">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            class="h-[22px] w-[22px] text-blue"
            innerHTML={props.faculty.icon}
          />
        </div>
        <span class="text-[11px] font-bold tabular-nums text-border">
          {props.faculty.idx}
        </span>
      </div>
      <h4 class="mb-1.5 text-[16px] font-bold leading-[1.4] text-blue">
        {props.faculty.name}
      </h4>
      <p class="font-burmese text-[14px] font-semibold leading-[1.6] text-ink-soft">
        {props.faculty.burmese}
      </p>
      <span class="mt-4 inline-flex -translate-x-1 items-center gap-1.5 text-[12px] font-bold text-blue-mid opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 max-sm:hidden">
        {departments.some(item => item.facultySlug === props.faculty.slug) ? "View departments" : "View programs"}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          class="h-[13px] w-[13px]"
        >
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      </span>
    </a>
  );
}
