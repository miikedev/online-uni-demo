import { A, useLocation } from "@solidjs/router";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Academic", href: "/academic" },
  { label: "Admission", href: "/admission" },
  { label: "News & Events", href: "/news-events" },
  { label: "E-Library", href: "/e-library" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Collaboration", href: "/collaboration" },
];

export default function Nav() {
  const location = useLocation();
  const isActive = (href: string) =>
    href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);

  return (
    <nav class="bg-blue-dark flex items-center justify-center">
      <div>
        <img src="/logo.png" alt="mnou logo" width={150} />
      </div>
      <ul class="container flex flex-wrap items-center gap-1 p-3">
        {NAV_ITEMS.map((item) => (
          <li
            class={`border-b-2 ${
              isActive(item.href) ? "border-blue" : "border-transparent hover:border-blue-mid"
            }`}
          >
            <A
              href={item.href}
              class={`inline-block px-2.5 py-2 text-sm ${
                isActive(item.href) ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
            </A>
          </li>
        ))}
      </ul>
    </nav>
  );
}
