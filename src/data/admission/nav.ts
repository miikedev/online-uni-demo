export interface PortalNavItem {
  label: string;
  href: string;
  /** Raw inner <svg> path markup, matching ~/data/academic.ts Faculty.icon. */
  icon: string;
}

export const portalNavItems: PortalNavItem[] = [
  {
    label: "Home",
    href: "/portal",
    icon: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  },
  {
    label: "Applications",
    href: "/portal/applications",
    icon: '<path d="M9 4h6a2 2 0 012 2v14l-5-3-5 3V6a2 2 0 012-2z"/>',
  },
  {
    label: "Profile",
    href: "/portal/profile",
    icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0114 0v1"/>',
  },
  {
    label: "Contact Us",
    href: "/portal/contact",
    icon: '<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',
  },
];

export const logoutIcon =
  '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>';
