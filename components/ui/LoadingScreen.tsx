"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { profile } from "@/data/profile";

/** Full-screen loader shown until the WebGL scene initializes. */
export function LoadingScreen() {
  const ready = useSystemStore((s) => s.ready);

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0 z-30 grid place-items-center bg-void"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-line border-t-iris" />
            <div className="text-center">
              <p className="font-display text-lg font-semibold text-ink">{profile.name}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-faint">
                Entering orbit…
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
