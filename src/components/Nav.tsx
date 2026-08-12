import { A, useLocation } from "@solidjs/router";

const navs = [
  { name: "Home", url: "/" },
  { name: "Academic", url: "/academic" },
  { name: "Admission", url: "/admission" },
  { name: "News & Events", url: "/news-events" },
  { name: "E-Library", url: "/e-library" },
  { name: "Research", url: "/research" },
  { name: "About", url: "/about" },
  { name: "Collaboration", url: "/collaboration" },
];

export default function Nav() {
  const location = useLocation();
  const isActive = (url: string) =>
    url === "/" ? location.pathname === "/" : location.pathname.startsWith(url);

  return (
    <nav class="bg-blue-dark flex items-center justify-center">
      <div>
        <img src="/logo.png" alt="mnou logo" width={150} />
      </div>
      <ul class="container flex flex-wrap items-center gap-1 p-3">
        {navs.map((item) => (
          <li>
            <A
              href={item.url}
              class={`inline-block px-2.5 py-2 text-sm ${
                isActive(item.url) ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {item.name}
            </A>
          </li>
        ))}
      </ul>
    </nav>
  );
}
