"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useSystemStore } from "@/store/useSystemStore";
import { worldById } from "@/data/worlds";
import { bookRegistry } from "@/components/book/pages";
import { cn } from "@/lib/utils";

/**
 * The Captain's Log — a full-screen open book. Each page is anchored to its
 * screen edge at full height and rotates in 3D toward the spine, so it reads
 * exactly like an open book seen from inside: tall at the borders, foreshortened
 * toward the middle — with the planet visible in the central gap.
 *
 * Controls: big flip buttons at the bottom of the spine gap, a prominent close
 * button top-right, ←/→ and Esc on the keyboard. Narrow screens collapse to a
 * near-fullscreen single page with nav in its footer.
 */
export function Book() {
  const active = useSystemStore((s) => s.activeWorld);
  const focus = useSystemStore((s) => s.focusWorld);
  const dismissIntro = useSystemStore((s) => s.dismissIntro);

  const world = active ? worldById(active) : null;
  const spreads = active ? bookRegistry[active] ?? [] : [];

  const [idx, setIdx] = useState(0);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => setIdx(0), [active]);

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
      {/* Close — prominent, always top-right */}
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
        /* ---------- full-bleed open-book mode ---------- */
        <div className="absolute inset-0" style={{ perspective: 1500, perspectiveOrigin: "50% 50%" }}>
          {/* LEFT page: anchored to the left border, full height there, receding to the spine */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${world.id}-${idx}-L`}
              initial={{ opacity: 0, rotateY: 42 }}
              animate={{ opacity: 1, rotateY: 22 }}
              exit={{ opacity: 0, rotateY: 38 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-0 left-0 top-0 w-[44vw]"
              style={{ transformOrigin: "left center", pointerEvents: "auto" }}
            >
              <PageShell
                side="left"
                color={world.color}
                worldLabel={world.label}
                spreadLabel={spread.label}
                footer={<span>{world.label}{spread.label ? ` — ${spread.label}` : ""}</span>}
              >
                {spread.left}
              </PageShell>
            </motion.div>
          </AnimatePresence>

          {/* RIGHT page: mirrored */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${world.id}-${idx}-R`}
              initial={{ opacity: 0, rotateY: -42 }}
              animate={{ opacity: 1, rotateY: -22 }}
              exit={{ opacity: 0, rotateY: -38 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
              className="absolute bottom-0 right-0 top-0 w-[44vw]"
              style={{ transformOrigin: "right center", pointerEvents: "auto" }}
            >
              <PageShell
                side="right"
                color={world.color}
                worldLabel={world.label}
                spreadLabel={spread.label}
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

          {/* Flip controls — big, in the spine gap above the dock */}
          {multi && (
            <div
              className="absolute inset-x-0 bottom-[4.8rem] z-40 flex items-center justify-center gap-3"
              style={{ pointerEvents: "none" }}
            >
              <BigFlip side="left" disabled={idx === 0} onClick={flipPrev} color={world.color} />
              <span
                className="rounded-full border border-line bg-panel/90 px-4 py-1.5 font-mono text-[12px] tabular-nums text-ink backdrop-blur"
                style={{ pointerEvents: "auto" }}
              >
                {spread.label ?? ""} <span className="text-ink-muted">· {idx + 1}/{spreads.length}</span>
              </span>
              <BigFlip
                side="right"
                disabled={idx === spreads.length - 1}
                onClick={flipNext}
                color={world.color}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** Large, unmistakable flip button. */
function BigFlip({
  side,
  disabled,
  onClick,
  color,
}: {
  side: "left" | "right";
  disabled: boolean;
  onClick: () => void;
  color: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={side === "left" ? "Previous page" : "Next page"}
      className={cn(
        "grid h-12 w-12 place-items-center rounded-full border shadow-2xl transition-all",
        disabled
          ? "cursor-default border-line bg-panel/60 text-ink-faint/40"
          : "border-line-strong bg-panel text-ink hover:scale-110 hover:text-white",
      )}
      style={{
        pointerEvents: "auto",
        boxShadow: disabled ? undefined : `0 0 26px -8px ${color}aa`,
      }}
    >
      {side === "left" ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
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
 * Page chrome. Side-aware styling: a curvature gradient darkening toward the
 * spine, a colored glow along the spine edge, an eyebrow header, scrollable
 * content, and a footer rail.
 */
function PageShell({
  children,
  side,
  color,
  worldLabel,
  spreadLabel,
  footer,
}: {
  children: ReactNode;
  side: "left" | "right" | "single";
  color: string;
  worldLabel: string;
  spreadLabel?: string;
  footer?: ReactNode;
}) {
  const spineIsRight = side === "left";
  const bg =
    side === "single"
      ? "linear-gradient(180deg, #121423 0%, #0b0c15 100%)"
      : spineIsRight
        ? "linear-gradient(100deg, #141628 0%, #0d0e18 55%, #08090f 100%)"
        : "linear-gradient(-100deg, #141628 0%, #0d0e18 55%, #08090f 100%)";
  const spineGlow =
    side === "single"
      ? undefined
      : spineIsRight
        ? `inset -56px 0 64px -48px ${color}30`
        : `inset 56px 0 64px -48px ${color}30`;

  return (
    <div
      className={cn(
        "flex h-full flex-col overflow-hidden border border-line-strong shadow-2xl",
        side === "left" && "rounded-r-3xl border-l-0",
        side === "right" && "rounded-l-3xl border-r-0",
        side === "single" && "rounded-2xl",
      )}
      style={{ background: bg, boxShadow: `0 24px 80px -24px rgba(0,0,0,0.9)${spineGlow ? `, ${spineGlow}` : ""}` }}
    >
      {/* Colored top rule */}
      <div
        className="h-[3px] w-full shrink-0"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />

      {/* Eyebrow header */}
      <div className="flex shrink-0 items-center gap-2.5 px-7 pb-1 pt-5">
        <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink-muted">
          Captain&apos;s Log — {worldLabel}
          {spreadLabel ? ` / ${spreadLabel}` : ""}
        </span>
      </div>

      {/* Content */}
      <div className="min-h-0 flex-1 overflow-y-auto px-7 pb-6 pt-4 sm:px-8">{children}</div>

      {/* Footer rail */}
      <div className="flex shrink-0 items-center border-t border-line px-7 py-3 font-mono text-[11.5px] uppercase tracking-[0.18em] text-ink-muted">
        {footer}
      </div>
    </div>
  );
}
