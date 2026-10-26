import { A, useLocation } from "@solidjs/router";
import { academicTabs } from "~/data/academic";

export default function AcademicSubnav() {
  const location = useLocation();
  return (
    <div class="sticky top-[62px] z-40 border-b-[1.5px] border-border bg-white">
      <div class="mx-auto flex w-full max-w-[1180px] items-center gap-1.5 overflow-x-auto px-8 max-sm:px-5">
        {academicTabs.map((tab) => {
          const active = () => location.pathname === tab.url || (
            tab.url === "/academic/faculty-school" &&
            ["/academic/faculties/", "/academic/departments/", "/academic/programs/"].some(prefix => location.pathname.startsWith(prefix))
          );
          return (
            <A
              href={tab.url}
              class={`whitespace-nowrap border-b-[2.5px] px-4 py-4 text-[14px] font-bold transition-colors ${
                active()
                  ? "border-blue text-blue"
                  : "border-transparent text-ink-soft hover:text-blue"
              }`}
            >
              {tab.label}
            </A>
          );
        })}
      </div>
    </div>
  );
}
