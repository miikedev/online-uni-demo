import AcademicSubnav from "~/components/academic/AcademicSubnav";
import DegreeProgramTabs from "~/components/academic/DegreeProgramTabs";
import PageHead from "~/components/PageHead";
import { degreePages, degreePrograms } from "~/data/academic";

export default function AcademicDegreeProgram() {
  const page = degreePages["degree-program"];
  return (
    <>
      <PageHead title={page.title} subtitle={page.subtitle} crumbs={page.crumbs} />
      <AcademicSubnav />
      <DegreeProgramTabs categories={degreePrograms} />
    </>
  );
}
