import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { HttpStatusCode } from "@solidjs/start";
import { ErrorBoundary, Suspense } from "solid-js";
import Nav from "~/components/Nav";
import Footer from "~/components/Footer";
import ErrorPage from "~/components/ErrorPage";
import { errorPages } from "~/data/pages";
import "./app.css";

export default function App() {
  return (
    <Router
      scrollRestoration={false}
      root={props => (
        <>
          <Nav />
          <main>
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
          </main>
          <Footer />
        </>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
