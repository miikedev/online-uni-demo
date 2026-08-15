import AcademicSubnav from "~/components/academic/AcademicSubnav";
import ComingSoon from "~/components/ComingSoon";
import PageHead from "~/components/PageHead";
import { degreePages } from "~/data/academic";

export default function AcademicQualityAssurance() {
  const page = degreePages["quality-assurance"];
  return (
    <>
      <PageHead title={page.title} subtitle={page.subtitle} crumbs={page.crumbs} />
      <AcademicSubnav />
      <ComingSoon
        eyebrow="Quality Assurance"
        title="Coming soon"
        description="Information on MNOU's quality assurance framework and processes is being prepared and will be published here soon."
      />
    </>
  );
}
