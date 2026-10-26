import { HttpStatusCode } from "@solidjs/start";
import { useParams } from "@solidjs/router";
import { createMemo } from "solid-js";
import AcademicSubnav from "~/components/academic/AcademicSubnav";
import FacultyDetail from "~/components/academic/FacultyDetail";
import DepartmentGrid from "~/components/academic/DepartmentGrid";
import { departments } from "~/data/departments";
import ErrorPage from "~/components/ErrorPage";
import PageHead from "~/components/PageHead";
import { facultyPages } from "~/data/academic";
import { errorPages } from "~/data/pages";

export default function FacultySlugPage() {
  const params = useParams();
  const facultyDepartments = createMemo(() => departments.filter(item => item.facultySlug === params.slug));
  const page = createMemo(() =>
    Object.hasOwn(facultyPages, params.slug)
      ? facultyPages[params.slug]
      : undefined,
  );
  return (
    <>
      {page() ? (
        <>
          <PageHead
            title={page()!.title}
            subtitle={page()!.subtitle}
            crumbs={page()!.crumbs}
          />
          <AcademicSubnav />
          {facultyDepartments().length ? (
            <DepartmentGrid faculty={page()!} departments={facultyDepartments()} />
          ) : <FacultyDetail page={page()!} />}
        </>
      ) : (
        <>
          <HttpStatusCode code={404} />
          <ErrorPage code={404} {...errorPages[404]} />
        </>
      )}
    </>
  );
}
