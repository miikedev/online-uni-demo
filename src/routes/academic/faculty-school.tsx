import AcademicSubnav from "~/components/academic/AcademicSubnav";
import FacultySchoolGrid from "~/components/academic/FacultySchoolGrid";
import PageHead from "~/components/PageHead";
import { faculties, facultyIndexPage } from "~/data/academic";

export default function AcademicFacultySchool() {
  return (
    <>
      <PageHead
        title={facultyIndexPage.title}
        subtitle={facultyIndexPage.subtitle}
        crumbs={facultyIndexPage.crumbs}
      />
      <AcademicSubnav />
      <FacultySchoolGrid faculties={faculties} />
    </>
  );
}
