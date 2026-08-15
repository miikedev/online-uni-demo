import AcademicSubnav from "~/components/academic/AcademicSubnav";
import ProgramDetail from "~/components/academic/ProgramDetail";
import PageHead from "~/components/PageHead";
import { programPages } from "~/data/academic";

export default function AcademicProgramDetail() {
  const page = programPages["bba-human-resources-management"];
  return (
    <>
      <PageHead title={page.title} subtitle={page.subtitle} crumbs={page.crumbs} />
      <AcademicSubnav />
      <ProgramDetail page={page} slug="business-and-management-sciences" />
    </>
  );
}
