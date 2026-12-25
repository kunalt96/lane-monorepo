import {
  useId,
  useState,
  type ElementType,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cx } from "../utils/cx";
import { MenuIcon } from "./icons";

export interface NavbarItem {
  label: ReactNode;
  /** Renders a link. Without `href` the item renders as a button. */
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** Marks the current page (sets aria-current and the selected style). */
  active?: boolean;
  icon?: ReactNode;
  disabled?: boolean;
  /** Stable key. Defaults to the index. */
  id?: string;
}

export interface NavbarProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Logo and product name. */
  brand?: ReactNode;
  /** Optional workspace / section context shown after the brand, e.g. "/ Core Workspace". */
  breadcrumb?: ReactNode;
  items?: NavbarItem[];
  /** Right-aligned area: buttons, user menu. */
  actions?: ReactNode;
  sticky?: boolean;
  /** Component used for links, e.g. Next.js `Link` or React Router `Link`. Default: "a". */
  linkComponent?: ElementType;
  /** Accessible name of the navigation landmark. Default: "Main". */
  navLabel?: string;
}

export function Navbar({
  brand,
  breadcrumb,
  items = [],
  actions,
  sticky = false,
  linkComponent,
  navLabel = "Main",
  className,
  ...rest
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const Link = (linkComponent ?? "a") as ElementType;

  return (
    <header {...rest} className={cx("lane-navbar", className)} data-sticky={sticky ? "true" : undefined} data-open={open ? "true" : undefined}>
      {brand ? <div className="lane-navbar__brand">{brand}</div> : null}
      {breadcrumb ? <div className="lane-navbar__breadcrumb">{breadcrumb}</div> : null}
      {items.length > 0 ? (
        <nav aria-label={navLabel}>
          <ul id={menuId} className="lane-navbar__items">
            {items.map((item, index) => {
              const common = {
                className: "lane-navbar__link",
                "aria-current": item.active ? ("page" as const) : undefined,
                "aria-disabled": item.disabled ? true : undefined,
                onClick: (event: MouseEvent<HTMLElement>) => {
                  setOpen(false);
                  item.onClick?.(event);
                },
              };
              return (
                <li key={item.id ?? index}>
                  {item.href ? (
                    <Link {...common} href={item.href}>
                      {item.icon}
                      {item.label}
                    </Link>
                  ) : (
                    <button {...common} type="button" disabled={item.disabled}>
                      {item.icon}
                      {item.label}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
      <div className="lane-navbar__spacer" />
      {actions ? <div className="lane-navbar__actions">{actions}</div> : null}
      {items.length > 0 ? (
        <button
          type="button"
          className="lane-navbar__menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon />
        </button>
      ) : null}
    </header>
  );
}
