"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { worldById } from "@/data/worlds";

/**
 * A brief tinted flash when warping to a world — sells the jump without any
 * heavy postprocessing. Skipped for the initial (null) state.
 */
export function WarpFlash() {
  const active = useSystemStore((s) => s.activeWorld);
  const [flash, setFlash] = useState<{ key: number; color: string } | null>(null);

  useEffect(() => {
    if (!active) return;
    const color = worldById(active)?.color ?? "#8b7bff";
    setFlash({ key: Date.now(), color });
  }, [active]);

  return (
    <AnimatePresence>
      {flash && (
        <motion.div
          key={flash.key}
          initial={{ opacity: 0.32 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          onAnimationComplete={() => setFlash(null)}
          className="pointer-events-none absolute inset-0 z-[15]"
          style={{
            background: `radial-gradient(ellipse at center, ${flash.color}55 0%, transparent 65%)`,
          }}
        />
      )}
    </AnimatePresence>
  );
}
