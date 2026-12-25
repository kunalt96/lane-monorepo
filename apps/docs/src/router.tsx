import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes } from "react";

// A tiny hash router: works on GitHub Pages and any static host with no server config.
function subscribe(callback: () => void): () => void {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function normalize(hash: string): string {
  const path = hash.replace(/^#/, "");
  if (!path || path === "/") return "/";
  return path.startsWith("/") ? path : `/${path}`;
}

export function useRoute(): string {
  const route = useSyncExternalStore(
    subscribe,
    () => normalize(window.location.hash),
    () => "/",
  );
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);
  return route;
}

export function navigate(to: string): void {
  window.location.hash = to;
}

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
}

export function Link({ to, ...rest }: LinkProps) {
  return <a {...rest} href={`#${to}`} />;
}
