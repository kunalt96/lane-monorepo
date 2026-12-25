import { useMemo, useState } from "react";
import { Button, Modal, Navbar, ThemeProvider, themes, type Theme, type ThemeName } from "@kuntiwar/lane-react";
import { DocsContext, useDocs } from "./context";
import { NAV } from "./nav";
import { Link, useRoute } from "./router";
import { ROUTES } from "./routes";

function SideNav({ route, onNavigate }: { route: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Documentation">
      {NAV.map((group) => (
        <div className="docs-nav-group" key={group.title}>
          <p className="docs-nav-title">{group.title}</p>
          <ul className="docs-nav-list">
            {group.items.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="docs-nav-link" aria-current={route === item.to ? "page" : undefined} onClick={onNavigate}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function ThemeSwitch() {
  const { themeName, setThemeName, customTheme, setCustomTheme } = useDocs();
  return (
    <div className="docs-theme-switch" role="group" aria-label="Site theme">
      <span className="docs-theme-label">Theme</span>
      {(Object.keys(themes) as ThemeName[]).map((name) => (
        <Button
          key={name}
          size="sm"
          variant={!customTheme && name === themeName ? "primary" : "ghost"}
          aria-pressed={!customTheme && name === themeName}
          onClick={() => {
            setCustomTheme(null);
            setThemeName(name);
          }}
        >
          {name}
        </Button>
      ))}
    </div>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
    </svg>
  );
}

function Shell() {
  const route = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const { customTheme } = useDocs();
  const page = ROUTES[route] ?? ROUTES["/"];
  const Page = page.component;

  return (
    <>
      <Navbar
        sticky
        brand={
          <>
            <Button className="docs-menu-btn" variant="ghost" size="sm" iconOnly aria-label="Open navigation" onClick={() => setMenuOpen(true)}>
              <MenuIcon />
            </Button>
            <Link to="/" style={{ color: "inherit", textDecoration: "none", fontWeight: 600 }}>
              Lane
            </Link>
          </>
        }
        breadcrumb={<span className="docs-muted">/ Documentation</span>}
        actions={<ThemeSwitch />}
      />
      <div className="docs-shell">
        <aside className="docs-sidebar">
          <SideNav route={route} />
        </aside>
        <main className="docs-main" id="main">
          <article className="docs-article">
            <Page />
            <footer className="docs-footer">
              Lane by Growlane · {customTheme ? `Previewing custom theme “${customTheme.name}”` : "MIT licensed"}
            </footer>
          </article>
        </main>
      </div>
      <Modal open={menuOpen} onClose={() => setMenuOpen(false)} variant="drawer" size="sm" title="Documentation">
        <SideNav route={route} onNavigate={() => setMenuOpen(false)} />
      </Modal>
    </>
  );
}

export default function App() {
  const [themeName, setThemeName] = useState<ThemeName>("cobalt");
  const [customTheme, setCustomTheme] = useState<Theme | null>(null);
  const theme = customTheme ?? themes[themeName];
  const value = useMemo(() => ({ themeName, setThemeName, customTheme, setCustomTheme }), [themeName, customTheme]);

  return (
    <DocsContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <Shell />
      </ThemeProvider>
    </DocsContext.Provider>
  );
}
