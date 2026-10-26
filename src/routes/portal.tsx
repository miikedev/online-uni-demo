import type { RouteSectionProps } from "@solidjs/router";
import { Navigate } from "@solidjs/router";
import { AdmissionProvider } from "~/lib/admission-store";
import { ADMISSION_INFORMATION_PATH, ADMISSION_PORTAL_ENABLED } from "~/lib/admission-availability";

/** Layout route for everything under /portal/* (file-based routing: this
 * file + the sibling portal/ folder). Mounts the mock admission store once
 * so it survives client-side navigation between portal screens — it does
 * NOT render the sidebar/topbar shell, since that only applies to
 * authenticated screens (see PortalLayout, used per-route below). */
export default function PortalRootLayout(props: RouteSectionProps) {
  // Preserve all portal screens for the handoff without exposing the mock flow.
  if (!ADMISSION_PORTAL_ENABLED) return <Navigate href={ADMISSION_INFORMATION_PATH} />;
  return <AdmissionProvider>{props.children}</AdmissionProvider>;
}
