export interface NavItem {
  label: string;
  to: string;
}
export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const NAV: NavGroup[] = [
  {
    title: "Start",
    items: [
      { label: "Introduction", to: "/" },
      { label: "Getting started", to: "/getting-started" },
      { label: "Guidelines", to: "/guidelines" },
    ],
  },
  {
    title: "Theming",
    items: [
      { label: "Themes", to: "/themes" },
      { label: "Theme creator", to: "/theme-creator" },
      { label: "Design tokens", to: "/tokens" },
    ],
  },
  {
    title: "Components",
    items: [
      { label: "Button", to: "/components/button" },
      { label: "Card", to: "/components/card" },
      { label: "Modal", to: "/components/modal" },
      { label: "Navbar", to: "/components/navbar" },
    ],
  },
  {
    title: "Layout",
    items: [
      { label: "Container", to: "/components/container" },
      { label: "Stack", to: "/components/stack" },
      { label: "Grid", to: "/components/grid" },
    ],
  },
];
