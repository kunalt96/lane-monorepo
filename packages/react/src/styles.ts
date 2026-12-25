import type { Theme } from "@kuntiwar/lane-tokens";

const BPS = ["sm", "md", "lg", "xl"] as const;

/** var(--x-md, var(--x-sm, var(--x, fallback))) — picks the nearest smaller breakpoint that is set. */
function chain(name: string, upTo: number, fallback: string): string {
  let expr = `var(--${name},${fallback})`;
  for (let i = 0; i <= upTo; i++) expr = `var(--${name}-${BPS[i]},${expr})`;
  return expr;
}

/** A responsive declaration: base rule plus one media query per breakpoint. */
function responsive(
  theme: Theme,
  selector: string,
  property: string,
  name: string,
  fallback: string,
  wrap: (expr: string) => string = (e) => e,
): string {
  let css = `${selector}{${property}:${wrap(chain(name, -1, fallback))}}`;
  BPS.forEach((bp, i) => {
    css += `@media (min-width:${theme.breakpoints[bp]}px){${selector}{${property}:${wrap(chain(name, i, fallback))}}}`;
  });
  return css;
}

/** The component stylesheet. All values come from `--lane-*` variables set by ThemeProvider. */
export function buildCss(theme: Theme): string {
  const { sm, md, lg, xl } = theme.breakpoints;
  return `
.lane-root,.lane-portal{box-sizing:border-box;font-family:var(--lane-font-sans);font-size:14px;line-height:1.5;color:var(--lane-color-on-surface);-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%}
.lane-root{background:var(--lane-color-canvas);min-height:100%}
.lane-root *,.lane-root *::before,.lane-root *::after,.lane-portal *,.lane-portal *::before,.lane-portal *::after{box-sizing:border-box}
@keyframes lane-spin{to{transform:rotate(360deg)}}
@keyframes lane-fade-in{from{opacity:0}to{opacity:1}}
@keyframes lane-fade-out{from{opacity:1}to{opacity:0}}
@keyframes lane-rise-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes lane-rise-out{from{opacity:1;transform:none}to{opacity:0;transform:translateY(8px)}}
@keyframes lane-slide-in{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}
@keyframes lane-slide-out{from{opacity:1;transform:none}to{opacity:0;transform:translateX(24px)}}

/* Button */
.lane-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:var(--lane-space-2);height:40px;padding:0 var(--lane-space-4);border:1px solid transparent;border-radius:var(--lane-radius-control);background:transparent;color:inherit;font:inherit;font-size:14px;font-weight:500;line-height:20px;white-space:nowrap;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color var(--lane-duration-state) var(--lane-ease-state),border-color var(--lane-duration-state) var(--lane-ease-state),color var(--lane-duration-state) var(--lane-ease-state)}
.lane-btn:focus-visible{outline:2px solid var(--lane-color-focus-ring);outline-offset:2px}
.lane-btn[data-size=sm]{height:32px;padding:0 var(--lane-space-3);font-size:13px;line-height:18px}
.lane-btn[data-size=lg]{height:48px;padding:0 var(--lane-space-5);font-size:15px}
.lane-btn[data-full-width=true]{display:flex;width:100%}
.lane-btn[data-icon-only=true]{width:40px;padding:0}
.lane-btn[data-icon-only=true][data-size=sm]{width:32px}
.lane-btn[data-icon-only=true][data-size=lg]{width:48px}
.lane-btn[data-variant=primary]{background:var(--lane-color-primary);color:var(--lane-color-on-primary)}
.lane-btn[data-variant=primary]:hover:not(:disabled){background:var(--lane-color-primary-hover)}
.lane-btn[data-variant=secondary]{background:var(--lane-color-surface);border-color:var(--lane-color-border-strong);color:var(--lane-color-on-surface)}
.lane-btn[data-variant=secondary]:hover:not(:disabled){background:var(--lane-color-surface-muted)}
.lane-btn[data-variant=ghost]{color:var(--lane-color-on-surface-secondary)}
.lane-btn[data-variant=ghost]:hover:not(:disabled){background:var(--lane-color-surface-muted);color:var(--lane-color-on-surface)}
.lane-btn[data-variant=danger]{background:var(--lane-color-error);color:var(--lane-color-on-error)}
.lane-btn[data-variant=danger]:hover:not(:disabled){filter:brightness(.92)}
.lane-btn[data-variant]:disabled{cursor:not-allowed}
.lane-btn[data-variant=primary]:disabled,.lane-btn[data-variant=danger]:disabled{background:var(--lane-color-surface-muted);color:var(--lane-color-on-surface-muted)}
.lane-btn[data-variant=secondary]:disabled{background:var(--lane-color-surface-subtle);border-color:var(--lane-color-border);color:var(--lane-color-on-surface-muted)}
.lane-btn[data-variant=ghost]:disabled{color:var(--lane-color-on-surface-muted)}
.lane-btn[data-loading=true]:disabled{cursor:progress}
.lane-btn[data-loading=true][data-variant=primary]:disabled{background:var(--lane-color-primary);color:var(--lane-color-on-primary);opacity:.85}
.lane-btn[data-loading=true][data-variant=danger]:disabled{background:var(--lane-color-error);color:var(--lane-color-on-error);opacity:.85}
.lane-spinner{display:inline-block;flex:none;width:16px;height:16px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:lane-spin .8s linear infinite}

/* Card */
.lane-card{display:flex;flex-direction:column;gap:var(--lane-space-4);min-width:0;margin:0;background:var(--lane-color-surface);border:1px solid var(--lane-color-border);border-radius:var(--lane-radius-card);color:inherit;font:inherit;text-align:left;text-decoration:none}
.lane-card[data-variant=subtle]{background:var(--lane-color-surface-subtle)}
.lane-card[data-padding=sm]{padding:var(--lane-space-4)}
.lane-card[data-padding=md]{padding:var(--lane-space-5)}
.lane-card[data-padding=lg]{padding:var(--lane-space-6)}
.lane-card[data-interactive=true]{cursor:pointer;transition:border-color var(--lane-duration-state) var(--lane-ease-state),background-color var(--lane-duration-state) var(--lane-ease-state)}
.lane-card[data-interactive=true]:hover{border-color:var(--lane-color-border-strong);background:var(--lane-color-surface-subtle)}
.lane-card[data-interactive=true]:focus-visible{outline:2px solid var(--lane-color-focus-ring);outline-offset:2px}
.lane-card__header{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--lane-space-3)}
.lane-card__heading{min-width:0}
.lane-card__title{margin:0;font-size:15px;font-weight:600;line-height:20px;letter-spacing:-.1px;color:var(--lane-color-on-surface)}
.lane-card__description{margin:2px 0 0;font-size:13px;line-height:19.5px;color:var(--lane-color-on-surface-secondary)}
.lane-card__action{flex:none}
.lane-card__body{min-width:0}
.lane-card__footer{display:flex;align-items:center;gap:var(--lane-space-3);padding-top:var(--lane-space-4);border-top:1px solid var(--lane-color-border)}

/* Modal */
.lane-overlay{position:fixed;inset:0;z-index:var(--lane-z-modal);display:flex;align-items:center;justify-content:center;padding:var(--lane-space-6);background:var(--lane-color-overlay);animation:lane-fade-in var(--lane-duration-enter) var(--lane-ease-enter) both}
.lane-overlay[data-state=closed]{pointer-events:none;animation:lane-fade-out var(--lane-duration-exit) var(--lane-ease-exit) both}
.lane-overlay[data-variant=drawer]{justify-content:flex-end;padding:0}
.lane-modal{display:flex;flex-direction:column;width:min(520px,100%);max-height:calc(100vh - 48px);background:var(--lane-color-surface);border:1px solid var(--lane-color-border);border-radius:var(--lane-radius-modal);box-shadow:var(--lane-shadow-floating);color:var(--lane-color-on-surface);outline:none;animation:lane-rise-in var(--lane-duration-enter) var(--lane-ease-enter) both}
.lane-modal[data-state=closed]{animation:lane-rise-out var(--lane-duration-exit) var(--lane-ease-exit) both}
.lane-modal[data-size=sm]{width:min(400px,100%)}
.lane-modal[data-size=lg]{width:min(720px,100%)}
.lane-modal[data-variant=drawer]{width:min(420px,100%);height:100%;max-height:none;border-width:0 0 0 1px;border-radius:0;animation:lane-slide-in var(--lane-duration-enter) var(--lane-ease-enter) both}
.lane-modal[data-variant=drawer][data-state=closed]{animation:lane-slide-out var(--lane-duration-exit) var(--lane-ease-exit) both}
.lane-modal[data-variant=drawer][data-size=sm]{width:min(360px,100%)}
.lane-modal[data-variant=drawer][data-size=lg]{width:min(560px,100%)}
.lane-modal__header{display:flex;align-items:flex-start;gap:var(--lane-space-3);padding:var(--lane-space-5) var(--lane-space-6) 0}
.lane-modal__icon{display:inline-flex;flex:none;align-items:center;justify-content:center;width:32px;height:32px;border-radius:var(--lane-radius-control);background:var(--lane-color-error-tint);color:var(--lane-color-on-error-tint)}
.lane-modal__heading{flex:1;min-width:0}
.lane-modal__title{margin:0;font-size:18px;font-weight:600;line-height:24px;letter-spacing:-.24px}
.lane-modal__description{margin:4px 0 0;font-size:14px;line-height:21px;color:var(--lane-color-on-surface-secondary)}
.lane-modal__close{flex:none;margin:-4px -8px 0 0}
.lane-modal__body{flex:1;min-height:0;overflow-y:auto;padding:var(--lane-space-4) var(--lane-space-6)}
.lane-modal__body:first-child{padding-top:var(--lane-space-6)}
.lane-modal__body:last-child{padding-bottom:var(--lane-space-6)}
.lane-modal__footer{display:flex;align-items:center;justify-content:flex-end;gap:var(--lane-space-3);padding:var(--lane-space-4) var(--lane-space-6);border-top:1px solid var(--lane-color-border);background:var(--lane-color-surface-subtle);border-radius:0 0 var(--lane-radius-modal) var(--lane-radius-modal)}
.lane-modal[data-variant=drawer] .lane-modal__footer{border-radius:0}
@media (max-width:${sm - 1}px){.lane-overlay{padding:var(--lane-space-4)}.lane-overlay[data-variant=drawer]{padding:0}.lane-modal__footer{flex-direction:column-reverse;align-items:stretch}}

/* Navbar */
.lane-navbar{position:relative;display:flex;align-items:center;gap:var(--lane-space-4);min-height:56px;padding:0 var(--lane-space-4);background:var(--lane-color-surface);border-bottom:1px solid var(--lane-color-border);color:var(--lane-color-on-surface)}
.lane-navbar[data-sticky=true]{position:sticky;top:0;z-index:var(--lane-z-sticky)}
.lane-navbar__brand{display:inline-flex;align-items:center;gap:var(--lane-space-2);min-width:0;font-size:15px;font-weight:600;letter-spacing:-.1px;color:inherit;text-decoration:none}
.lane-navbar__breadcrumb{display:inline-flex;align-items:center;gap:var(--lane-space-2);min-width:0;color:var(--lane-color-on-surface-secondary)}
.lane-navbar__items{display:flex;align-items:center;gap:var(--lane-space-1);margin:0;padding:0;list-style:none}
.lane-navbar__link{display:inline-flex;align-items:center;gap:var(--lane-space-2);height:32px;padding:0 var(--lane-space-3);border:0;border-radius:var(--lane-radius-control);background:transparent;color:var(--lane-color-on-surface-secondary);font:inherit;font-size:14px;font-weight:500;text-decoration:none;cursor:pointer;transition:background-color var(--lane-duration-state) var(--lane-ease-state),color var(--lane-duration-state) var(--lane-ease-state)}
.lane-navbar__link:hover{background:var(--lane-color-surface-muted);color:var(--lane-color-on-surface)}
.lane-navbar__link[aria-current=page]{background:var(--lane-color-selected);color:var(--lane-color-on-selected)}
.lane-navbar__link[aria-disabled=true]{opacity:.5;pointer-events:none}
.lane-navbar__link:focus-visible,.lane-navbar__menu:focus-visible{outline:2px solid var(--lane-color-focus-ring);outline-offset:2px}
.lane-navbar__spacer{flex:1}
.lane-navbar__actions{display:flex;align-items:center;gap:var(--lane-space-3)}
.lane-navbar__menu{display:none;align-items:center;justify-content:center;width:36px;height:36px;border:0;border-radius:var(--lane-radius-control);background:transparent;color:var(--lane-color-on-surface-secondary);cursor:pointer}
.lane-navbar__menu:hover{background:var(--lane-color-surface-muted)}
@media (max-width:${md - 1}px){
.lane-navbar__menu{display:inline-flex}
.lane-navbar__items{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;gap:2px;padding:var(--lane-space-2) var(--lane-space-4) var(--lane-space-3);background:var(--lane-color-surface);border-bottom:1px solid var(--lane-color-border);box-shadow:var(--lane-shadow-floating)}
.lane-navbar[data-open=true] .lane-navbar__items{display:flex}
.lane-navbar__link{height:40px}
}

/* Layout */
.lane-container{width:100%;margin-inline:auto;padding-inline:var(--lane-space-4)}
.lane-container[data-padded=false]{padding-inline:0}
.lane-container[data-size=sm]{max-width:${sm}px}
.lane-container[data-size=md]{max-width:${md}px}
.lane-container[data-size=lg]{max-width:${lg}px}
.lane-container[data-size=xl]{max-width:${xl}px}
.lane-container[data-size=full]{max-width:none}
@media (min-width:${md}px){.lane-container[data-padded=true]{padding-inline:var(--lane-space-6)}}
@media (min-width:${lg}px){.lane-container[data-padded=true]{padding-inline:var(--lane-space-8)}}
.lane-stack{display:flex;min-width:0}
${responsive(theme, ".lane-stack", "flex-direction", "lane-dir", "column")}
.lane-grid{display:grid;gap:var(--lane-grid-gap,var(--lane-space-6))}
${responsive(theme, ".lane-grid", "grid-template-columns", "lane-cols", "12", (e) => `repeat(${e},minmax(0,1fr))`)}
.lane-grid-item{min-width:0}
${responsive(theme, ".lane-grid-item", "grid-column", "lane-span", "1", (e) => `span ${e}`)}

@media (prefers-reduced-motion:reduce){
.lane-root *,.lane-portal *{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}
`.trim();
}
