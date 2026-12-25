import {
  forwardRef,
  type ElementType,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cx } from "../utils/cx";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. Use "a" or "button" for interactive cards. Default: "div". */
  as?: "div" | "section" | "article" | "a" | "button";
  variant?: "default" | "subtle";
  padding?: "none" | "sm" | "md" | "lg";
  /** Adds hover and focus states. */
  interactive?: boolean;
  href?: string;
  type?: "button" | "submit" | "reset";
}

export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { as = "div", variant = "default", padding = "md", interactive = false, className, onClick, onKeyDown, ...rest },
  ref,
) {
  const Tag = as as ElementType;
  const needsRole = interactive && as === "div" && onClick;

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event);
    if (needsRole && !event.defaultPrevented && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      event.currentTarget.click();
    }
  };

  return (
    <Tag
      {...rest}
      ref={ref}
      className={cx("lane-card", className)}
      data-variant={variant}
      data-padding={padding}
      data-interactive={interactive ? "true" : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={needsRole ? "button" : rest.role}
      tabIndex={needsRole ? 0 : rest.tabIndex}
    />
  );
});

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  /** Right-aligned slot: a badge, a button, a menu. */
  action?: ReactNode;
  /** Heading level for the title. Default: "h3". */
  titleAs?: "h2" | "h3" | "h4" | "h5";
}

export function CardHeader({ title, description, action, titleAs = "h3", className, ...rest }: CardHeaderProps) {
  const Title = titleAs;
  return (
    <div {...rest} className={cx("lane-card__header", className)}>
      <div className="lane-card__heading">
        <Title className="lane-card__title">{title}</Title>
        {description ? <p className="lane-card__description">{description}</p> : null}
      </div>
      {action ? <div className="lane-card__action">{action}</div> : null}
    </div>
  );
}

export function CardBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cx("lane-card__body", className)} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cx("lane-card__footer", className)} />;
}
