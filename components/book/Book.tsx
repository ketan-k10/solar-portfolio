"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useSystemStore } from "@/store/useSystemStore";
import { worldById } from "@/data/worlds";
import { bookRegistry } from "@/components/book/pages";
import { cn } from "@/lib/utils";

/**
 * The Captain's Log — a large open book that takes the stage when a world is
 * focused. Two big pages sit close together like a real spread (single
 * scrollable page on narrow screens). Flip and close controls live ON the book
 * itself; ←/→ and Esc also work.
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

  // The two-page spread needs real width; below this it becomes one page.
  useEffect(() => {
    const check = () => setNarrow(window.innerWidth < 1024);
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
  const multi = spreads.length > 1;

  const flipPrev = () => setIdx((i) => Math.max(0, i - 1));
  const flipNext = () => setIdx((i) => Math.min(spreads.length - 1, i + 1));

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center px-3 pb-16 pt-16 sm:px-6" style={{ pointerEvents: "none" }}>
      {narrow ? (
        /* ---------- single-page mode ---------- */
        <div className="relative w-[min(96vw,520px)]" style={{ pointerEvents: "auto" }}>
          <CloseBtn onClick={() => focus(null)} />
          <AnimatePresence mode="wait">
            <motion.div
              key={`${world.id}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <PageShell
                color={world.color}
                height="min(72vh, 680px)"
                footer={
                  <FooterNav
                    label={footerLabel(world.label, spread.label, idx, spreads.length)}
                    multi={multi}
                    atStart={idx === 0}
                    atEnd={idx === spreads.length - 1}
                    onPrev={flipPrev}
                    onNext={flipNext}
                  />
                }
              >
                <div className="space-y-6">
                  <div>{spread.left}</div>
                  <div className="border-t border-line pt-5">{spread.right}</div>
                </div>
              </PageShell>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        /* ---------- open-spread mode: big pages, tight spine ---------- */
        <div className="relative" style={{ pointerEvents: "auto", perspective: 2000 }}>
          <CloseBtn onClick={() => focus(null)} />

          <div className="flex items-stretch gap-2.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${world.id}-${idx}-L`}
                initial={{ opacity: 0, rotateY: 26 }}
                animate={{ opacity: 1, rotateY: 3.5 }}
                exit={{ opacity: 0, rotateY: 20 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="w-[min(43vw,560px)]"
                style={{ transformOrigin: "right center" }}
              >
                <PageShell
                  color={world.color}
                  height="min(76vh, 700px)"
                  footer={<span>{footerLabel(world.label, spread.label, idx, spreads.length)}</span>}
                >
                  {spread.left}
                </PageShell>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${world.id}-${idx}-R`}
                initial={{ opacity: 0, rotateY: -26 }}
                animate={{ opacity: 1, rotateY: -3.5 }}
                exit={{ opacity: 0, rotateY: -20 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
                className="w-[min(43vw,560px)]"
                style={{ transformOrigin: "left center" }}
              >
                <PageShell
                  color={world.color}
                  height="min(76vh, 700px)"
                  align="right"
                  footer={
                    multi ? (
                      <span className="tabular-nums">
                        {idx + 1} / {spreads.length}
                      </span>
                    ) : (
                      <span>{world.label}</span>
                    )
                  }
                >
                  {spread.right}
                </PageShell>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Flip buttons ON the book edges */}
          {multi && (
            <>
              <EdgeBtn side="left" disabled={idx === 0} onClick={flipPrev} />
              <EdgeBtn side="right" disabled={idx === spreads.length - 1} onClick={flipNext} />
            </>
          )}
        </div>
      )}
    </div>
  );
}

function footerLabel(worldLabel: string, spreadLabel: string | undefined, idx: number, total: number) {
  return total > 1 ? `${worldLabel} — ${spreadLabel ?? idx + 1}` : worldLabel;
}

/** Close control pinned to the book's top-right corner. */
function CloseBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Close log and return to system view"
      className="absolute -right-3 -top-3 z-30 grid h-10 w-10 place-items-center rounded-full border border-line-strong bg-panel text-ink-muted shadow-xl transition-colors hover:border-iris/60 hover:text-ink"
    >
      <X size={18} />
    </button>
  );
}

/** Large flip button riding the outer edge of the spread. */
function EdgeBtn({
  side,
  disabled,
  onClick,
}: {
  side: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={side === "left" ? "Previous page" : "Next page"}
      className={cn(
        "absolute top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border shadow-xl transition-all",
        side === "left" ? "-left-5" : "-right-5",
        disabled
          ? "cursor-default border-line bg-panel/60 text-ink-faint/40"
          : "border-line-strong bg-panel text-ink hover:scale-105 hover:border-iris/60",
      )}
    >
      {side === "left" ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
    </button>
  );
}

/** Footer row for single-page mode: prev / label / next on the card itself. */
function FooterNav({
  label,
  multi,
  atStart,
  atEnd,
  onPrev,
  onNext,
}: {
  label: string;
  multi: boolean;
  atStart: boolean;
  atEnd: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  if (!multi) return <span>{label}</span>;
  return (
    <span className="flex w-full items-center justify-between">
      <button
        onClick={onPrev}
        disabled={atStart}
        aria-label="Previous page"
        className={cn(
          "grid h-8 w-8 place-items-center rounded-full border",
          atStart ? "border-line text-ink-faint/40" : "border-line-strong text-ink hover:border-iris/60",
        )}
      >
        <ChevronLeft size={16} />
      </button>
      <span>{label}</span>
      <button
        onClick={onNext}
        disabled={atEnd}
        aria-label="Next page"
        className={cn(
          "grid h-8 w-8 place-items-center rounded-full border",
          atEnd ? "border-line text-ink-faint/40" : "border-line-strong text-ink hover:border-iris/60",
        )}
      >
        <ChevronRight size={16} />
      </button>
    </span>
  );
}

/**
 * Page chrome: near-opaque dark panel (high text contrast), world-colored top
 * rule, scrollable content, footer. Height is fixed so both pages match.
 */
function PageShell({
  children,
  color,
  height,
  footer,
  align = "left",
}: {
  children: ReactNode;
  color: string;
  height: string;
  footer?: ReactNode;
  align?: "left" | "right";
}) {
  return (
    <div
      className="flex flex-col overflow-hidden rounded-2xl border border-line-strong bg-[#0d0e18]/[0.97] shadow-2xl backdrop-blur-xl"
      style={{ height }}
    >
      <div
        className="h-[3px] w-full shrink-0"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
      <div className="min-h-0 flex-1 overflow-y-auto p-6 sm:p-7">{children}</div>
      <div
        className={cn(
          "flex shrink-0 items-center border-t border-line px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted",
          align === "right" ? "justify-end" : "justify-start",
        )}
      >
        {footer}
      </div>
    </div>
  );
}
