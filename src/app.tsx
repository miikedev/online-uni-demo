import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import Nav from "~/components/Nav";
import Footer from "~/components/Footer";
import "./app.css";

export default function App() {
  return (
    <Router
      root={props => (
        <>
          <Nav />
          <main class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
            <Suspense>{props.children}</Suspense>
          </main>
          <Footer />
        </>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
