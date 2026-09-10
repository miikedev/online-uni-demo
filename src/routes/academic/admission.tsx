import AcademicSubnav from "~/components/academic/AcademicSubnav";
import ComingSoon from "~/components/ComingSoon";
import PageHead from "~/components/PageHead";
import { academicCrumb } from "~/data/academic";
import { comingSoonPages } from "~/data/pages";

export default function AcademicAdmission() {
  const page = comingSoonPages.admission;
  return (
    <>
      <PageHead title={page.label} subtitle={page.subtitle} crumbs={academicCrumb("Admission")} />
      <AcademicSubnav />
      <ComingSoon
        eyebrow={page.label}
        title="Coming soon"
        description={page.description}
        ctaLabel="Back to Academic"
        ctaHref="/academic/faculty-school"
      />
    </>
  );
}