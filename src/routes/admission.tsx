import ComingSoon from "~/components/ComingSoon";
import PageHead from "~/components/PageHead";
import { comingSoonPages } from "~/data/pages";

export default function Admission() {
  const page = comingSoonPages.admission;
  return (
    <>
      <PageHead title={page.label} subtitle={page.subtitle} />
      <ComingSoon eyebrow={page.label} title="Coming soon" description={page.description} />
    </>
  );
}
