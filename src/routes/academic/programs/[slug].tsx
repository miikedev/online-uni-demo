import { HttpStatusCode } from "@solidjs/start";
import { useParams } from "@solidjs/router";
import { createMemo } from "solid-js";
import AcademicSubnav from "~/components/academic/AcademicSubnav";
import ProgramDetail from "~/components/academic/ProgramDetail";
import ErrorPage from "~/components/ErrorPage";
import PageHead from "~/components/PageHead";
import { programPages } from "~/data/academic";
import { errorPages } from "~/data/pages";

export default function ProgramSlugPage() {
  const params = useParams();
  const page = createMemo(() =>
    Object.hasOwn(programPages, params.slug)
      ? programPages[params.slug]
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