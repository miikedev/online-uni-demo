export default function Topbar(props: { title: string; onOpenSidebar: () => void }) {
  return (
    <div class="sticky top-0 z-30 flex h-[68px] items-center gap-4 border-b-[1.5px] border-border bg-white px-10 max-sm:h-[60px] max-sm:px-4">
      <button
        type="button"
        onClick={props.onOpenSidebar}
        aria-label="Open menu"
        class="hidden h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-border bg-white below-1140:flex"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-5 w-5 text-blue">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
      <div class="text-[17px] font-extrabold tracking-[-0.01em] text-blue max-sm:text-[15px]">{props.title}</div>
    </div>
  );
}
