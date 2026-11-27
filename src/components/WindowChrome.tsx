"use client";

import type { ReactNode } from "react";

interface WindowChromeProps {
  /** Window title centered in chrome when no custom centerSlot is provided */
  title?: ReactNode;
  /** Optional custom center slot (e.g., browser tabs in Window B) */
  centerSlot?: ReactNode;
  /** Optional right slot (e.g., 01 / 05 counter) */
  rightSlot?: ReactNode;
  /** Optional second row inside chrome (e.g., URL bar + Perbesar button) */
  toolbarSlot?: ReactNode;
  /** Optional thin progress bar rendered along the bottom edge of chrome */
  progressSlot?: ReactNode;
  /** Active focus state; inactive windows mute traffic lights and title */
  focused?: boolean;
  /** Keep colorful macOS traffic lights even when window is not focused */
  alwaysColorLights?: boolean;
  /** Optional click handler on chrome/window to focus */
  onFocus?: () => void;
  /** Window body */
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

/**
 * Shared macOS window primitive used by both Window A (Profil) and Window B (Etalase).
 * Radius, border, shadow, traffic lights, and focus transitions are driven by --window-* tokens.
 */
export function WindowChrome({
  title,
  centerSlot,
  rightSlot,
  toolbarSlot,
  progressSlot,
  focused = true,
  alwaysColorLights = false,
  onFocus,
  children,
  className = "",
  bodyClassName = "",
}: WindowChromeProps) {
  return (
    <div
      onMouseDown={onFocus}
      style={{
        borderRadius: "var(--window-radius)",
        background: focused
          ? "var(--window-surface-active)"
          : "var(--window-surface-inactive)",
        border: `1px solid ${
          focused ? "var(--window-border)" : "var(--window-border-inactive)"
        }`,
        boxShadow: focused
          ? "var(--window-shadow-active)"
          : "var(--window-shadow-inactive)",
      }}
      className={[
        "overflow-hidden backdrop-blur-xl transition-[box-shadow,background-color,border-color] duration-250 ease-out motion-reduce:transition-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Window Chrome Bar */}
      <div
        style={{
          background: focused
            ? "var(--window-chrome-active)"
            : "var(--window-chrome-inactive)",
        }}
        className="border-b border-[#0F172A]/[0.07] px-3.5 py-1 transition-colors duration-250 motion-reduce:transition-none sm:px-4"
      >
        {/* Row 1: Traffic Lights | Title or Tabs | Right Slot */}
        <div className="flex min-h-[22px] items-center justify-between gap-2 sm:gap-3">
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-1.5"
          >
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors duration-250 motion-reduce:transition-none ${
                focused || alwaysColorLights ? "bg-rose-400/90" : "bg-slate-300/90"
              }`}
            />
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors duration-250 motion-reduce:transition-none ${
                focused || alwaysColorLights ? "bg-amber-400/90" : "bg-slate-300/90"
              }`}
            />
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors duration-250 motion-reduce:transition-none ${
                focused || alwaysColorLights ? "bg-emerald-400/90" : "bg-slate-300/90"
              }`}
            />
          </div>

          {centerSlot ? (
            <div className="min-w-0 flex-1">{centerSlot}</div>
          ) : title ? (
            <div className="flex min-w-0 flex-1 items-center">
              {typeof title === "string" ? (
                <span
                  className={`truncate font-mono text-[11px] font-semibold tracking-wide transition-colors duration-250 motion-reduce:transition-none ${
                    focused ? "text-[#334155]" : "text-[#64748B]/85"
                  }`}
                >
                  {title}
                </span>
              ) : (
                title
              )}
            </div>
          ) : (
            <div className="flex-1" />
          )}

          <div className="flex shrink-0 items-center justify-end min-w-[42px]">
            {rightSlot ?? null}
          </div>
        </div>

        {/* Row 2: Optional Toolbar (URL bar + actions) */}
        {toolbarSlot && <div className="mt-1.5">{toolbarSlot}</div>}
      </div>

      {progressSlot}

      {/* Window Body */}
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
