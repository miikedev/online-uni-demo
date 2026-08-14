import { HttpStatusCode } from "@solidjs/start";
import ErrorPage from "~/components/ErrorPage";
import { errorPages } from "~/data/pages";

export default function NotFound() {
  const page = errorPages[404];
  return (
    <>
      <HttpStatusCode code={404} />
      <ErrorPage code={404} {...page} />
    </>
  );
}
