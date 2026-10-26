import { HttpStatusCode } from "@solidjs/start";
import { useParams } from "@solidjs/router";
import { createMemo } from "solid-js";
import AcademicSubnav from "~/components/academic/AcademicSubnav";
import ProgramDetail from "~/components/academic/ProgramDetail";
import ErrorPage from "~/components/ErrorPage";
import PageHead from "~/components/PageHead";
import { getProgramPage } from "~/data/departments";
import { errorPages } from "~/data/pages";

export default function ProgramSlugPage() {
  const params = useParams();
  const page = createMemo(() => getProgramPage(params.slug));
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
          <ProgramDetail page={page()!} />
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