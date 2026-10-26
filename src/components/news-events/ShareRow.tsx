const FB_ICON =
  "M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z";
const X_ICON =
  "M18.9 2H22l-7.6 8.6L23 22h-6.6l-5.2-6.6L5.2 22H2l8.1-9.2L1.5 2h6.8l4.7 6.1L18.9 2z";
const TELEGRAM_ICON =
  "M22 3L2.5 10.7c-1.2.5-1.2 1.2-.2 1.5l4.9 1.5 1.9 5.9c.2.6.4.8.9.8.4 0 .6-.2.8-.4l2.5-2.4 4.9 3.6c.9.5 1.5.2 1.7-.8L22 3z";

/** Mirrors the prototype's .share-row: "Share" label + Facebook/X/Telegram. */
export default function ShareRow() {
  const links = [
    { href: "https://www.facebook.com/mnou2022", label: "Share on Facebook", path: FB_ICON },
    { href: "#", label: "Share on X", path: X_ICON },
    { href: "#", label: "Share on Telegram", path: TELEGRAM_ICON },
  ];
  return (
    <div class="flex items-center gap-3 pt-[6px]">
      <span class="text-caption font-bold uppercase tracking-[0.05em] text-ink-soft">Share</span>
      {links.map((link) => (
        <a
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noopener" : undefined}
          aria-label={link.label}
          class="group flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-border bg-white transition-colors duration-150 hover:border-blue-mid hover:bg-blue-mid"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" class="h-3.5 w-3.5 text-blue-mid transition-colors duration-150 group-hover:text-white">
            <path d={link.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}