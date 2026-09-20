import { useNavigate } from "@solidjs/router";
import type { JSX } from "solid-js";
import { createEffect, createSignal, onCleanup } from "solid-js";
import ConfirmDialog from "~/components/ui/ConfirmDialog";
import ToastHost, { showToast } from "~/components/ui/Toast";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export interface PortalLayoutProps {
  title: string;
  children: JSX.Element;
}

/** App shell for every /portal/* screen once a user is signed in: fixed
 * sidebar + topbar, mobile drawer, and the shared logout confirmation. This
 * intentionally does not render the public site's <Nav>/<Footer> — those
 * only wrap the marketing routes via src/app.tsx. */
export default function PortalLayout(props: PortalLayoutProps) {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = createSignal(false);
  const [logoutOpen, setLogoutOpen] = createSignal(false);

  createEffect(() => {
    if (!drawerOpen()) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeydown);

    onCleanup(() => {
      document.removeEventListener("keydown", onKeydown);
      document.body.style.overflow = prevOverflow;
    });
  });

  const confirmLogout = () => {
    setLogoutOpen(false);
    setDrawerOpen(false);
    navigate("/portal/login");
    showToast("You have been logged out");
  };

  return (
    <div class="flex min-h-screen bg-white">
      <ToastHost />

      <div
        class={`fixed inset-0 z-[39] bg-black/35 transition-opacity duration-200 below-1140:block above-1140:hidden ${
          drawerOpen() ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setDrawerOpen(false)}
      />

      <Sidebar open={drawerOpen()} onNavigate={() => setDrawerOpen(false)} onLogout={() => setLogoutOpen(true)} />

      <div class="flex min-h-screen flex-1 flex-col below-1140:ml-0 above-1140:ml-[260px]">
        <Topbar title={props.title} onOpenSidebar={() => setDrawerOpen(true)} />
        <main class="mx-auto w-full max-w-[1180px] flex-1 px-12 py-9 max-sm:px-4 max-sm:py-5">{props.children}</main>
      </div>

      <ConfirmDialog
        open={logoutOpen()}
        onClose={() => setLogoutOpen(false)}
        onConfirm={confirmLogout}
        title="Log out?"
        description="Are you sure you want to log out of your MNOU Admission Portal account?"
        confirmLabel="Log Out"
      />
    </div>
  );
}
