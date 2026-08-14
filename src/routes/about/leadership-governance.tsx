import PageHead from "~/components/PageHead";
import AboutFaculty from "~/components/about/AboutFaculty";
import AboutIntro from "~/components/about/AboutIntro";
import AboutSubnav from "~/components/about/AboutSubnav";
import { aboutPages } from "~/data/about";

export default function AboutLeadershipGovernance() {
  const page = aboutPages["leadership-governance"];
  return (
    <>
      <PageHead title={page.title} subtitle={page.subtitle} crumbs={page.crumbs} />
      <AboutSubnav />
      <AboutIntro paragraphs={page.intro} />
      <AboutFaculty items={page.faculty!} />
    </>
  );
}
