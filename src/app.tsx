import { Router, useLocation } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { HttpStatusCode } from "@solidjs/start";
import type { JSX } from "solid-js";
import { ErrorBoundary, Show, Suspense, createMemo } from "solid-js";
import Nav from "~/components/Nav";
import Footer from "~/components/Footer";
import ErrorPage from "~/components/ErrorPage";
import { errorPages } from "~/data/pages";
import "./app.css";

function RouteContent(props: { children: JSX.Element }) {
  return (
    <ErrorBoundary
      fallback={error => {
        console.error(error);
        return (
          <>
            <HttpStatusCode code={500} />
            <ErrorPage code={500} {...errorPages[500]} />
          </>
        );
      }}
    >
      <Suspense>{props.children}</Suspense>
    </ErrorBoundary>
  );
}

/** The admission portal (/portal/*) renders its own app shell
 * (PortalLayout: sidebar + topbar) and has no public chrome — so it's
 * deliberately excluded from the marketing site's Nav/Footer here rather
 * than doubling up on navigation. */
function AppRoot(props: { children: JSX.Element }) {
  const location = useLocation();
  const isPortal = createMemo(() => location.pathname.startsWith("/portal"));

  return (
    <Show when={!isPortal()} fallback={<RouteContent>{props.children}</RouteContent>}>
      <Nav />
      <main>
        <RouteContent>{props.children}</RouteContent>
      </main>
      <Footer />
    </Show>
  );
}

export default function App() {
  return (
    <Router scrollRestoration={false} root={props => <AppRoot>{props.children}</AppRoot>}>
      <FileRoutes />
    </Router>
  );
}
