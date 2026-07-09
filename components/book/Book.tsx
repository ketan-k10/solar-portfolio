"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useSystemStore } from "@/store/useSystemStore";
import { worldById } from "@/data/worlds";
import { bookRegistry } from "@/components/book/pages";
import { cn } from "@/lib/utils";

/** Width of each page; the remaining middle strip frames the planet. */
const PAGE_W = "44vw";

/**
 * The Captain's Log — two flat, full-height pages flanking the planet, like an
 * open logbook laid over space. Content is sized to fit each page (vertically
 * centered; overflow scrolls invisibly as a safety net only). Flip arrows sit
 * on the pages' inner borders facing the spine gap; a glowing close button
 * lives top-right. ←/→ and Esc work everywhere.
 */
export function Book() {
  const active = useSystemStore((s) => s.activeWorld);
  const focus = useSystemStore((s) => s.focusWorld);
  const dismissIntro = useSystemStore((s) => s.dismissIntro);
  const setSpreadIdx = useSystemStore((s) => s.setSpreadIdx);

  const world = active ? worldById(active) : null;
  const spreads = active ? bookRegistry[active] ?? [] : [];

  const [idx, setIdx] = useState(0);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => setIdx(0), [active]);

  // Mirror the open spread into the store so the 3D scene can react
  // (e.g. the matching project moon lights up as you flip).
  useEffect(() => setSpreadIdx(idx), [idx, setSpreadIdx]);

  useEffect(() => {
    if (active) dismissIntro();
  }, [active, dismissIntro]);

  useEffect(() => {
    const check = () => setNarrow(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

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
    <div className="absolute inset-0 z-20" style={{ pointerEvents: "none" }}>
      {/* Close — prominent, top-right */}
      <button
        onClick={() => focus(null)}
        aria-label="Close log and return to system view"
        className="absolute right-4 top-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-panel text-ink shadow-2xl transition-all hover:scale-105 hover:border-iris/70 hover:text-white"
        style={{ pointerEvents: "auto", boxShadow: `0 0 30px -6px ${world.color}66` }}
      >
        <X size={22} />
      </button>

      {narrow ? (
        /* ---------- single-page mode (near-fullscreen card) ---------- */
        <div className="absolute inset-x-2 bottom-[4.4rem] top-3" style={{ pointerEvents: "auto" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${world.id}-${idx}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <PageShell
                side="single"
                color={world.color}
                worldLabel={world.label}
                spreadLabel={spread.label}
                pageNo={idx + 1}
                scroll
                footer={
                  <FooterNav
                    label={multi ? `${idx + 1} / ${spreads.length}` : world.label}
                    multi={multi}
                    atStart={idx === 0}
                    atEnd={idx === spreads.length - 1}
                    onPrev={flipPrev}
                    onNext={flipNext}
                  />
                }
              >
                <div className="space-y-7">
                  <div>{spread.left}</div>
                  <div className="border-t border-line pt-6">{spread.right}</div>
                </div>
              </PageShell>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        /* ---------- open-book mode: two flat full-height pages ---------- */
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${world.id}-${idx}-L`}
              initial={{ opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-0 left-0 top-0"
              style={{ width: PAGE_W, pointerEvents: "auto" }}
            >
              <PageShell
                side="left"
                color={world.color}
                worldLabel={world.label}
                spreadLabel={spread.label}
                pageNo={idx * 2 + 1}
                footer={<span>{world.label}{spread.label ? ` — ${spread.label}` : ""}</span>}
              >
                {spread.left}
              </PageShell>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${world.id}-${idx}-R`}
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
              className="absolute bottom-0 right-0 top-0"
              style={{ width: PAGE_W, pointerEvents: "auto" }}
            >
              <PageShell
                side="right"
                color={world.color}
                worldLabel={world.label}
                spreadLabel={spread.label}
                pageNo={idx * 2 + 2}
                footer={
                  <span className="tabular-nums">
                    {multi ? `${idx + 1} / ${spreads.length}` : world.label}
                  </span>
                }
              >
                {spread.right}
              </PageShell>
            </motion.div>
          </AnimatePresence>

          {/* Flip arrows ON the pages' inner borders, facing the spine gap */}
          {multi && (
            <>
              <EdgeArrow
                side="prev"
                disabled={idx === 0}
                onClick={flipPrev}
                color={world.color}
                style={{ left: `calc(${PAGE_W} - 26px)` }}
              />
              <EdgeArrow
                side="next"
                disabled={idx === spreads.length - 1}
                onClick={flipNext}
                color={world.color}
                style={{ right: `calc(${PAGE_W} - 26px)` }}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}

/** Flip arrow riding a page's inner border at mid-height. */
function EdgeArrow({
  side,
  disabled,
  onClick,
  color,
  style,
}: {
  side: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={side === "prev" ? "Previous page" : "Next page"}
      className={cn(
        "absolute top-1/2 z-40 grid h-[52px] w-[52px] -translate-y-1/2 place-items-center rounded-full border shadow-2xl transition-all",
        disabled
          ? "cursor-default border-line bg-panel/70 text-ink-faint/40"
          : "border-line-strong bg-panel text-ink hover:scale-110 hover:text-white",
      )}
      style={{
        pointerEvents: "auto",
        boxShadow: disabled ? undefined : `0 0 28px -6px ${color}bb`,
        ...style,
      }}
    >
      {side === "prev" ? <ChevronLeft size={26} /> : <ChevronRight size={26} />}
    </button>
  );
}

/** Footer nav for single-page mode — prev/next on the card itself. */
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
          "grid h-9 w-9 place-items-center rounded-full border transition-colors",
          atStart ? "border-line text-ink-faint/40" : "border-line-strong bg-white/[0.04] text-ink",
        )}
      >
        <ChevronLeft size={18} />
      </button>
      <span className="tabular-nums">{label}</span>
      <button
        onClick={onNext}
        disabled={atEnd}
        aria-label="Next page"
        className={cn(
          "grid h-9 w-9 place-items-center rounded-full border transition-colors",
          atEnd ? "border-line text-ink-faint/40" : "border-line-strong bg-white/[0.04] text-ink",
        )}
      >
        <ChevronRight size={18} />
      </button>
    </span>
  );
}

/**
 * Page chrome — the aesthetic layer:
 *  - deep panel with a faint graph-paper grid (technical logbook feel)
 *  - spine-edge glow in the world's color + colored top rule
 *  - corner brackets on the outer corners
 *  - a giant watermark page number
 *  - content vertically centered so pages never feel half-empty
 */
function PageShell({
  children,
  side,
  color,
  worldLabel,
  spreadLabel,
  pageNo,
  footer,
  scroll = false,
}: {
  children: ReactNode;
  side: "left" | "right" | "single";
  color: string;
  worldLabel: string;
  spreadLabel?: string;
  pageNo: number;
  footer?: ReactNode;
  scroll?: boolean;
}) {
  const spineIsRight = side === "left";
  const spineGlow =
    side === "single"
      ? ""
      : spineIsRight
        ? `, inset -60px 0 70px -52px ${color}38`
        : `, inset 60px 0 70px -52px ${color}38`;

  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden border border-line-strong",
        side === "left" && "rounded-r-3xl border-l-0",
        side === "right" && "rounded-l-3xl border-r-0",
        side === "single" && "rounded-2xl",
      )}
      style={{
        background: "linear-gradient(180deg, #12131f 0%, #0b0c15 100%)",
        boxShadow: `0 24px 80px -24px rgba(0,0,0,0.9)${spineGlow}`,
      }}
    >
      {/* Faint graph-paper grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #8b8fb8 1px, transparent 1px), linear-gradient(to bottom, #8b8fb8 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />

      {/* Watermark page number */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-2 select-none font-display text-[120px] font-bold leading-none text-white/[0.04]",
          spineIsRight || side === "single" ? "right-6" : "left-6",
        )}
      >
        {String(pageNo).padStart(2, "0")}
      </div>

      {/* Corner brackets on the outer corners */}
      {side !== "single" && (
        <>
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-4 h-7 w-7 border-t-2",
              spineIsRight ? "left-4 border-l-2" : "right-4 border-r-2",
            )}
            style={{ borderColor: `${color}66` }}
          />
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute bottom-4 h-7 w-7 border-b-2",
              spineIsRight ? "left-4 border-l-2" : "right-4 border-r-2",
            )}
            style={{ borderColor: `${color}66` }}
          />
        </>
      )}

      {/* Colored top rule */}
      <div
        className="h-[3px] w-full shrink-0"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />

      {/* Eyebrow header */}
      <div className="relative flex shrink-0 items-center gap-2.5 px-8 pb-1 pt-5">
        <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
        <span className="font-mono text-[12px] uppercase tracking-[0.24em] text-ink-muted">
          Captain&apos;s Log — {worldLabel}
          {spreadLabel ? ` / ${spreadLabel}` : ""}
        </span>
      </div>

      {/* Content — vertically centered; hidden-scroll safety net only */}
      <div
        className={cn(
          "no-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto px-8 pb-6 pt-4 sm:px-10",
          scroll && "overflow-y-auto",
        )}
      >
        <div className="my-auto">{children}</div>
      </div>

      {/* Footer rail */}
      <div className="relative flex shrink-0 items-center border-t border-line px-8 py-3 font-mono text-[12.5px] uppercase tracking-[0.18em] text-ink-muted">
        {footer}
      </div>
    </div>
  );
}
