import { forwardRef, type CSSProperties, type ElementType, type HTMLAttributes } from "react";
import type { SpaceKey } from "@kuntiwar/lane-tokens";
import { cx } from "../utils/cx";
import { responsiveVars, type Responsive } from "../utils/responsive";

type BoxProps = HTMLAttributes<HTMLElement> & { as?: ElementType };

/* ------------------------------ Container ------------------------------ */

export interface ContainerProps extends BoxProps {
  /** Max width, matching the theme breakpoints. Default: "xl". */
  size?: "sm" | "md" | "lg" | "xl" | "full";
  /** Horizontal page padding (16 / 24 / 32px by screen size). Default: true. */
  padded?: boolean;
}

export const Container = forwardRef<HTMLElement, ContainerProps>(function Container(
  { as, size = "xl", padded = true, className, ...rest },
  ref,
) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      {...rest}
      ref={ref}
      className={cx("lane-container", className)}
      data-size={size}
      data-padded={padded ? "true" : "false"}
    />
  );
});

/* -------------------------------- Stack -------------------------------- */

const ALIGN = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline" } as const;
const JUSTIFY = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
} as const;

export interface StackProps extends BoxProps {
  /** Default: "column". Accepts per-breakpoint values, e.g. `{ base: "column", md: "row" }`. */
  direction?: Responsive<"row" | "column">;
  /** Spacing scale key (N × 4px). Default: 4 (16px). */
  gap?: SpaceKey;
  align?: keyof typeof ALIGN;
  justify?: keyof typeof JUSTIFY;
  wrap?: boolean;
}

export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  { as, direction, gap = 4, align, justify, wrap = false, className, style, ...rest },
  ref,
) {
  const Tag = (as ?? "div") as ElementType;
  const merged: CSSProperties = {
    gap: `var(--lane-space-${gap})`,
    alignItems: align ? ALIGN[align] : undefined,
    justifyContent: justify ? JUSTIFY[justify] : undefined,
    flexWrap: wrap ? "wrap" : undefined,
    ...responsiveVars("lane-dir", direction),
    ...style,
  };
  return <Tag {...rest} ref={ref} className={cx("lane-stack", className)} style={merged} />;
});

/* --------------------------------- Grid --------------------------------- */

export interface GridProps extends BoxProps {
  /** Number of columns. Default: 12. Accepts per-breakpoint values, e.g. `{ base: 1, md: 3 }`. */
  columns?: Responsive<number>;
  /** Spacing scale key (N × 4px). Default: 6 (24px). */
  gap?: SpaceKey;
}

export const Grid = forwardRef<HTMLElement, GridProps>(function Grid(
  { as, columns, gap = 6, className, style, ...rest },
  ref,
) {
  const Tag = (as ?? "div") as ElementType;
  const merged = {
    "--lane-grid-gap": `var(--lane-space-${gap})`,
    ...responsiveVars("lane-cols", columns),
    ...style,
  } as CSSProperties;
  return <Tag {...rest} ref={ref} className={cx("lane-grid", className)} style={merged} />;
});

export interface GridItemProps extends BoxProps {
  /** How many columns to span. Accepts per-breakpoint values. Default: 1. */
  span?: Responsive<number>;
}

export const GridItem = forwardRef<HTMLElement, GridItemProps>(function GridItem(
  { as, span, className, style, ...rest },
  ref,
) {
  const Tag = (as ?? "div") as ElementType;
  const merged = { ...responsiveVars("lane-span", span), ...style } as CSSProperties;
  return <Tag {...rest} ref={ref} className={cx("lane-grid-item", className)} style={merged} />;
});
