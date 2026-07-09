"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useSystemStore } from "@/store/useSystemStore";
import { worldById } from "@/data/worlds";
import { bookRegistry } from "@/components/book/pages";
import { cn } from "@/lib/utils";

/**
 * The Captain's Log — a book that opens around the focused planet: left page,
 * planet (kept visible in the center), right page. Multi-spread worlds flip
 * (Projects: one spread per project). Esc or the close button returns to the
 * system view; ←/→ flip pages.
 *
 * On narrow screens the spread collapses into a single scrollable log page
 * (left content above right) so nothing is ever cramped.
 */
export function Book() {
  const active = useSystemStore((s) => s.activeWorld);
  const focus = useSystemStore((s) => s.focusWorld);
  const dismissIntro = useSystemStore((s) => s.dismissIntro);

  const world = active ? worldById(active) : null;
  const spreads = active ? bookRegistry[active] ?? [] : [];

  const [idx, setIdx] = useState(0);
  const [narrow, setNarrow] = useState(false);

  // Reset to the first spread whenever a different world opens.
  useEffect(() => setIdx(0), [active]);

  // First arrival = the user knows the controls; retire the intro hint.
  useEffect(() => {
    if (active) dismissIntro();
  }, [active, dismissIntro]);

  // Narrow-screen detection for the single-page mode.
  useEffect(() => {
    const check = () => setNarrow(window.innerWidth < 880);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Keyboard: Esc closes, arrows flip.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") focus(null);
      if (e.key === "ArrowRight") setIdx((i) => Math.min(spreads.length - 1, i + 1));
      if (e.key === "ArrowLeft") setIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, spreads.length, focus]);

  if (!world || spreads.length === 0) return null;
  const spread = spreads[Math.min(idx, spreads.length - 1)];

  return (
    <div className="absolute inset-0 z-20" style={{ pointerEvents: "none" }}>
      {/* Close */}
      <button
        onClick={() => focus(null)}
        aria-label="Close log and return to system view"
        className="absolute right-5 top-16 z-30 grid h-9 w-9 place-items-center rounded-full border border-line bg-panel/80 text-ink-muted backdrop-blur transition-colors hover:border-line-strong hover:text-ink"
        style={{ pointerEvents: "auto" }}
      >
        <X size={16} />
      </button>

      {narrow ? (
        /* ---------- single-page mode ---------- */
        <div className="absolute inset-x-0 bottom-[5.4rem] top-[4.6rem] flex justify-center px-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${world.id}-${idx}`}
              initial={{ opacity: 0, y: 22, rotateX: -7 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="w-[min(94vw,430px)]"
              style={{ pointerEvents: "auto" }}
            >
              <PageShell world={world.id} color={world.color} footer={pageFooter(world.label, spread.label, idx, spreads.length)}>
                <div className="space-y-5">
                  <div>{spread.left}</div>
                  <div className="border-t border-line pt-4">{spread.right}</div>
                </div>
              </PageShell>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        /* ---------- open-spread mode (planet visible between pages) ---------- */
        <div
          className="absolute inset-0 flex items-center justify-between px-[3.5vw]"
          style={{ perspective: 1400 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${world.id}-${idx}-L`}
              initial={{ opacity: 0, rotateY: 55, x: -30 }}
              animate={{ opacity: 1, rotateY: 9, x: 0 }}
              exit={{ opacity: 0, rotateY: 45, x: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-[clamp(280px,27vw,390px)]"
              style={{ pointerEvents: "auto", transformOrigin: "right center" }}
            >
              <PageShell world={world.id} color={world.color} footer={pageFooter(world.label, spread.label, idx, spreads.length)}>
                {spread.left}
              </PageShell>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${world.id}-${idx}-R`}
              initial={{ opacity: 0, rotateY: -55, x: 30 }}
              animate={{ opacity: 1, rotateY: -9, x: 0 }}
              exit={{ opacity: 0, rotateY: -45, x: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
              className="w-[clamp(280px,27vw,390px)]"
              style={{ pointerEvents: "auto", transformOrigin: "left center" }}
            >
              <PageShell
                world={world.id}
                color={world.color}
                footer={`${idx * 2 + 2}`}
                align="right"
              >
                {spread.right}
              </PageShell>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Flip control */}
      {spreads.length > 1 && (
        <div
          className="absolute inset-x-0 bottom-[4.6rem] flex justify-center"
          style={{ pointerEvents: "none" }}
        >
          <div
            className="flex items-center gap-1 rounded-full border border-line bg-panel/80 px-1.5 py-1 backdrop-blur-xl"
            style={{ pointerEvents: "auto" }}
          >
            <FlipBtn dir="prev" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)} />
            <span className="min-w-[110px] px-1 text-center font-mono text-[11px] text-ink-muted">
              {spread.label ?? `${idx + 1} / ${spreads.length}`}
              <span className="text-ink-faint"> · {idx + 1}/{spreads.length}</span>
            </span>
            <FlipBtn
              dir="next"
              disabled={idx === spreads.length - 1}
              onClick={() => setIdx((i) => i + 1)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function pageFooter(worldLabel: string, spreadLabel: string | undefined, idx: number, total: number) {
  return total > 1 ? `${worldLabel} · ${spreadLabel ?? idx + 1}` : worldLabel;
}

function FlipBtn({
  dir,
  disabled,
  onClick,
}: {
  dir: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous page" : "Next page"}
      className={cn(
        "grid h-7 w-7 place-items-center rounded-full transition-colors",
        disabled ? "text-ink-faint/40" : "text-ink-muted hover:bg-white/10 hover:text-ink",
      )}
    >
      {dir === "prev" ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
    </button>
  );
}

/** Shared page chrome: glass panel, world-colored top rule, footer line. */
function PageShell({
  children,
  color,
  footer,
  align = "left",
}: {
  children: ReactNode;
  world?: string;
  color: string;
  footer?: string;
  align?: "left" | "right";
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-panel/85 shadow-2xl backdrop-blur-xl">
      <div className="h-[2px] w-full" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
      <div className="max-h-[min(64vh,540px)] overflow-y-auto p-5">{children}</div>
      <div
        className={cn(
          "border-t border-line px-5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint",
          align === "right" && "text-right",
        )}
      >
        {footer}
      </div>
    </div>
  );
}
