"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useSystemStore } from "@/store/useSystemStore";
import { worldById } from "@/data/worlds";

/**
 * Contextual content panel that materializes when you arrive at a world.
 * Phase 1 shows the world's blurb; each world's rich content lands in later
 * phases (rendered from the /data files).
 */
export function WorldPanel() {
  const active = useSystemStore((s) => s.activeWorld);
  const focus = useSystemStore((s) => s.focusWorld);
  const world = active ? worldById(active) : null;

  return (
    <AnimatePresence mode="wait">
      {world && (
        <motion.aside
          key={world.id}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto absolute right-4 top-1/2 z-20 w-[min(92vw,380px)] -translate-y-1/2 rounded-2xl border border-line bg-panel/80 p-6 backdrop-blur-xl"
        >
          <button
            onClick={() => focus(null)}
            aria-label="Back to system view"
            className="absolute right-4 top-4 text-ink-faint transition-colors hover:text-ink"
          >
            <X size={18} />
          </button>

          <p
            className="font-mono text-[11px] uppercase tracking-[0.2em]"
            style={{ color: world.color }}
          >
            {world.kind === "sun" ? "The Sun" : `Orbit · ${world.label}`}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">{world.label}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{world.blurb}</p>

          <p className="mt-6 border-t border-line pt-4 font-mono text-[11px] text-ink-faint">
            Full interactive world — coming in the next build phase.
          </p>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
