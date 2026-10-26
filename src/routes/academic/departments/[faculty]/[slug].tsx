import { HttpStatusCode } from "@solidjs/start";
import { useParams } from "@solidjs/router";
import { createMemo, Show } from "solid-js";
import AcademicSubnav from "~/components/academic/AcademicSubnav";
import FacultyDetail from "~/components/academic/FacultyDetail";
import ErrorPage from "~/components/ErrorPage";
import PageHead from "~/components/PageHead";
import { departments, departmentPage } from "~/data/departments";
import { errorPages } from "~/data/pages";

export default function DepartmentRoute() {
  const params = useParams();
  const page = createMemo(() => {
    const department = departments.find(item => item.facultySlug === params.faculty && item.slug === params.slug);
    return department ? departmentPage(department) : undefined;
  });
  return (
    <Show when={page()} fallback={<><HttpStatusCode code={404} /><ErrorPage code={404} {...errorPages[404]} /></>}>
      {current => <>
        <PageHead title={current().title} subtitle={current().subtitle} crumbs={current().crumbs} />
        <AcademicSubnav />
        <FacultyDetail page={current()} />
      </>}
    </Show>
  );
}
