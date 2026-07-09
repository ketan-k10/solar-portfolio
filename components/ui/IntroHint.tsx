"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { useSystemStore } from "@/store/useSystemStore";

/**
 * A one-time controls hint shown after the system loads. Disappears the moment
 * the user enters a world (or dismisses it).
 */
export function IntroHint() {
  const ready = useSystemStore((s) => s.ready);
  const introDone = useSystemStore((s) => s.introDone);
  const active = useSystemStore((s) => s.activeWorld);
  const dismiss = useSystemStore((s) => s.dismissIntro);

  const show = ready && !introDone && !active;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 1.1, duration: 0.6 } }}
          exit={{ opacity: 0, y: 8 }}
          className="absolute inset-x-0 bottom-[4.6rem] z-20 flex justify-center px-4"
        >
          <button
            onClick={dismiss}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-line bg-panel/80 px-4 py-2 font-mono text-[11px] text-ink-muted backdrop-blur-xl transition-colors hover:border-line-strong hover:text-ink"
          >
            <MousePointer2 size={13} className="text-iris" />
            Drag to orbit · Scroll to zoom · Click a planet to open its log
            <span className="text-ink-faint">— got it</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
