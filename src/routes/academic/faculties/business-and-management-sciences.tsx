import AcademicSubnav from "~/components/academic/AcademicSubnav";
import FacultyDetail from "~/components/academic/FacultyDetail";
import PageHead from "~/components/PageHead";
import { facultyPages } from "~/data/academic";

export default function AcademicFacultyDetail() {
  const page = facultyPages["business-and-management-sciences"];
  return (
    <>
      <PageHead title={page.title} subtitle={page.subtitle} crumbs={page.crumbs} />
      <AcademicSubnav />
      <FacultyDetail page={page} />
    </>
  );
}
