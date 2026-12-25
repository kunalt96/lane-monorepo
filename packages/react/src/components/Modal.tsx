import { useEffect, useId, useRef, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "../theme/ThemeProvider";
import { cx } from "../utils/cx";
import { useFocusTrap, useIsClient, useLockBodyScroll, usePresence } from "../utils/hooks";
import { Button } from "./Button";
import { AlertIcon, CloseIcon } from "./icons";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Usually buttons. Rendered right-aligned in a footer bar. */
  footer?: ReactNode;
  /** `standard` dialog, `alert` (destructive confirmation) or side `drawer`. Default: "standard". */
  variant?: "standard" | "alert" | "drawer";
  size?: "sm" | "md" | "lg";
  /** Default true, except for `alert` which must be dismissed deliberately. */
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  hideCloseButton?: boolean;
  /** Element to focus on open. Defaults to the first focusable element. */
  initialFocusRef?: RefObject<HTMLElement | null>;
  /** Accessible name when there is no `title`. */
  "aria-label"?: string;
  className?: string;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  variant = "standard",
  size = "md",
  closeOnOverlayClick,
  closeOnEscape = true,
  hideCloseButton = false,
  initialFocusRef,
  className,
  "aria-label": ariaLabel,
}: ModalProps) {
  const { theme, cssVars } = useTheme();
  const isClient = useIsClient();
  const { present, state } = usePresence(open, theme.motion.exitDuration);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const overlayDismiss = closeOnOverlayClick ?? variant !== "alert";

  useLockBodyScroll(open);
  useFocusTrap(open && isClient, panelRef, initialFocusRef);

  useEffect(() => {
    if (!open || !closeOnEscape) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closeOnEscape, onClose]);

  if (!isClient || !present) return null;

  const hasHeader = Boolean(title || description || !hideCloseButton);

  return createPortal(
    <div className="lane-portal" style={cssVars} data-lane-theme={theme.name}>
      <div
        className="lane-overlay"
        data-state={state}
        data-variant={variant}
        onMouseDown={(event) => {
          if (overlayDismiss && event.target === event.currentTarget) onClose();
        }}
      >
        <div
          ref={panelRef}
          className={cx("lane-modal", className)}
          role={variant === "alert" ? "alertdialog" : "dialog"}
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          aria-describedby={description ? descriptionId : undefined}
          aria-label={title ? undefined : ariaLabel}
          data-variant={variant}
          data-size={size}
          data-state={state}
          tabIndex={-1}
        >
          {hasHeader ? (
            <div className="lane-modal__header">
              {variant === "alert" ? (
                <span className="lane-modal__icon" aria-hidden="true">
                  <AlertIcon />
                </span>
              ) : null}
              <div className="lane-modal__heading">
                {title ? (
                  <h2 id={titleId} className="lane-modal__title">
                    {title}
                  </h2>
                ) : null}
                {description ? (
                  <p id={descriptionId} className="lane-modal__description">
                    {description}
                  </p>
                ) : null}
              </div>
              {hideCloseButton ? null : (
                <Button
                  className="lane-modal__close"
                  variant="ghost"
                  size="sm"
                  iconOnly
                  aria-label="Close"
                  onClick={onClose}
                >
                  <CloseIcon />
                </Button>
              )}
            </div>
          ) : null}
          {children ? <div className="lane-modal__body">{children}</div> : null}
          {footer ? <div className="lane-modal__footer">{footer}</div> : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
