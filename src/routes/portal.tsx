import type { RouteSectionProps } from "@solidjs/router";
import { AdmissionProvider } from "~/lib/admission-store";

/** Layout route for everything under /portal/* (file-based routing: this
 * file + the sibling portal/ folder). Mounts the mock admission store once
 * so it survives client-side navigation between portal screens — it does
 * NOT render the sidebar/topbar shell, since that only applies to
 * authenticated screens (see PortalLayout, used per-route below). */
export default function PortalRootLayout(props: RouteSectionProps) {
  return <AdmissionProvider>{props.children}</AdmissionProvider>;
}
