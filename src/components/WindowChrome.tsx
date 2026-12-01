"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface WindowChromeProps {
  /** Window title in chrome when no custom centerSlot is provided */
  title?: ReactNode;
  /** Accessible window name used in traffic light aria-labels */
  windowName?: string;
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
  /** Allow collapsing the window body via the yellow traffic light */
  collapsible?: boolean;
  /** Optional maximize action wired to the green traffic light */
  onMaximize?: () => void;
  /** Optional click handler on chrome/window to focus */
  onFocus?: () => void;
  /** Window body */
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

/**
 * Shared macOS window primitive used across Profil, Katalog Projek, Publikasi, and Rekam Jejak.
 * Radius, border, shadow, interactive traffic lights, and focus transitions are driven by --window-* tokens.
 */
export function WindowChrome({
  title,
  windowName = "jendela",
  centerSlot,
  rightSlot,
  toolbarSlot,
  progressSlot,
  focused = true,
  alwaysColorLights = false,
  collapsible = false,
  onMaximize,
  onFocus,
  children,
  className = "",
  bodyClassName = "",
}: WindowChromeProps) {
  const [collapsed, setCollapsed] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const showColor = focused || alwaysColorLights;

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
        className="border-b border-slate-100 px-3.5 py-1 transition-colors duration-250 motion-reduce:transition-none sm:px-4"
      >
        {/* Row 1: Traffic Lights | Title or Tabs | Right Slot */}
        <div className="flex min-h-[22px] items-center justify-between gap-2 sm:gap-3">
          <div
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="group/lights flex shrink-0 items-center gap-1.5"
          >
            {/* Red Traffic Light (Decorative) */}
            <span
              aria-hidden="true"
              className={`inline-flex h-3 w-3 items-center justify-center rounded-full transition-colors duration-250 motion-reduce:transition-none ${
                showColor ? "bg-rose-400/90" : "bg-slate-300/90"
              }`}
            />

            {/* Yellow Traffic Light (Minimize / Collapse) */}
            {collapsible ? (
              <button
                type="button"
                onClick={() => setCollapsed((prev) => !prev)}
                aria-label={
                  collapsed
                    ? `Buka kembali jendela ${windowName}`
                    : `Perkecil jendela ${windowName}`
                }
                aria-expanded={!collapsed}
                title={collapsed ? "Buka kembali" : "Perkecil jendela"}
                className={`inline-flex h-3 w-3 items-center justify-center rounded-full text-[9px] font-bold leading-none text-amber-950/85 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 cursor-pointer motion-reduce:transition-none ${
                  showColor
                    ? "bg-amber-400/90 hover:bg-amber-400"
                    : "bg-slate-300/90 hover:bg-amber-400/90"
                }`}
              >
                <span className="opacity-0 transition-opacity duration-150 group-hover/lights:opacity-100 group-focus-within/lights:opacity-100">
                  {collapsed ? "+" : "−"}
                </span>
              </button>
            ) : (
              <span
                aria-hidden="true"
                className={`inline-flex h-3 w-3 items-center justify-center rounded-full transition-colors duration-250 motion-reduce:transition-none ${
                  showColor ? "bg-amber-400/90" : "bg-slate-300/90"
                }`}
              />
            )}

            {/* Green Traffic Light (Fullscreen / Lightbox) */}
            {onMaximize ? (
              <button
                type="button"
                onClick={onMaximize}
                aria-label={`Perbesar preview ${windowName}`}
                title="Perbesar preview"
                className={`inline-flex h-3 w-3 items-center justify-center rounded-full text-[9px] font-bold leading-none text-emerald-950/85 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 cursor-pointer motion-reduce:transition-none ${
                  showColor
                    ? "bg-emerald-400/90 hover:bg-emerald-400"
                    : "bg-slate-300/90 hover:bg-emerald-400/90"
                }`}
              >
                <span className="opacity-0 transition-opacity duration-150 group-hover/lights:opacity-100 group-focus-within/lights:opacity-100">
                  +
                </span>
              </button>
            ) : (
              <span
                aria-hidden="true"
                className={`inline-flex h-3 w-3 items-center justify-center rounded-full transition-colors duration-250 motion-reduce:transition-none ${
                  showColor ? "bg-emerald-400/90" : "bg-slate-300/90"
                }`}
              />
            )}
          </div>

          {centerSlot ? (
            <div className="min-w-0 flex-1">{centerSlot}</div>
          ) : title ? (
            <div className="flex min-w-0 flex-1 items-center">
              {typeof title === "string" ? (
                <span
                  className={`truncate font-mono text-[11px] font-semibold tracking-wide transition-colors duration-250 motion-reduce:transition-none ${
                    focused ? "text-[#334155]" : "text-slate-600"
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

          <div className="flex min-w-[42px] shrink-0 items-center justify-end">
            {rightSlot ?? null}
          </div>
        </div>

        {/* Row 2: Optional Toolbar (URL bar + actions) */}
        {toolbarSlot && !collapsed && <div className="mt-1.5">{toolbarSlot}</div>}
      </div>

      {!collapsed && progressSlot}

      {/* Window Body (Smooth Collapse) */}
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            key="window-body"
            initial={
              shouldReduceMotion ? false : { height: 0, opacity: 0 }
            }
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`overflow-hidden ${bodyClassName}`}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
