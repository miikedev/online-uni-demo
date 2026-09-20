import { A, useLocation } from "@solidjs/router";
import { logoutIcon, portalNavItems } from "~/data/admission";

export default function Sidebar(props: { open: boolean; onNavigate?: () => void; onLogout: () => void }) {
  const location = useLocation();

  const isActive = (href: string) =>
    href === "/portal" ? location.pathname === "/portal" : location.pathname.startsWith(href);

  return (
    <aside
      class={`fixed top-0 bottom-0 left-0 z-40 flex w-[260px] shrink-0 flex-col bg-white transition-transform duration-[250ms] ease-in-out below-1140:shadow-2 ${
        props.open ? "translate-x-0" : "below-1140:-translate-x-full"
      }`}
    >
      <div class="flex h-[68px] items-center gap-3 border-b-[1.5px] border-border px-6">
        <img src="/mnou-original-logo-new.svg" alt="MNOU logo" class="h-9 w-9 shrink-0 object-contain" />
        <div>
          <div class="text-[14.5px] font-bold leading-[1.25] text-blue">MNOU</div>
          <div class="text-[11px] font-medium uppercase tracking-[0.03em] text-ink-soft">Admission Portal</div>
        </div>
      </div>

      <nav class="flex-1 overflow-y-auto bg-blue py-7">
        {portalNavItems.map((item) => (
          <A
            href={item.href}
            end={item.href === "/portal"}
            onClick={props.onNavigate}
            class="mx-[14px] mb-[6px] flex items-center gap-[14px] rounded-[8px] border-[1.5px] border-transparent px-6 py-[15px] text-[14.5px] font-medium text-blue-tint transition-colors duration-150 hover:bg-white/10"
            activeClass="!bg-white !text-blue !font-bold [&_svg]:!stroke-blue"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-[19px] w-[19px] shrink-0 stroke-blue-tint"
              innerHTML={item.icon}
            />
            {item.label}
          </A>
        ))}

        <div class="mx-6 my-[14px] h-px bg-white/20" />

        <button
          type="button"
          onClick={props.onLogout}
          class="mx-[14px] flex w-[calc(100%-28px)] items-center gap-[14px] rounded-[8px] border-[1.5px] border-transparent px-6 py-[15px] text-left text-[14.5px] font-medium text-blue-tint transition-colors duration-150 hover:bg-white/10"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="h-[19px] w-[19px] shrink-0 stroke-blue-tint"
            innerHTML={logoutIcon}
          />
          Logout
        </button>
      </nav>
    </aside>
  );
}
