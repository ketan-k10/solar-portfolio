"use client";

import { worlds } from "@/data/worlds";
import { useSystemStore } from "@/store/useSystemStore";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

/**
 * The 2D overlay: wordmark, a "system view" button while focused, and the warp
 * dock that flies you to any world. Built from the worlds registry — add a
 * world and it appears here automatically.
 */
export function Hud() {
  const active = useSystemStore((s) => s.activeWorld);
  const focus = useSystemStore((s) => s.focusWorld);
  const setHover = useSystemStore((s) => s.setHovered);

  return (
    <>
      <div className="pointer-events-none absolute left-5 top-5 z-20">
        <p className="font-display text-sm font-semibold text-ink">{profile.name}</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
          {profile.positioning}
        </p>
      </div>

      {active && (
        <button
          onClick={() => focus(null)}
          className="pointer-events-auto absolute right-5 top-5 z-20 rounded-full border border-line-strong bg-panel/70 px-4 py-2 font-mono text-xs text-ink backdrop-blur transition-colors hover:border-iris/60"
        >
          ← System view
        </button>
      )}

      <nav className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center px-4">
        <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-line bg-panel/70 p-1.5 backdrop-blur-xl">
          {worlds.map((w) => (
            <button
              key={w.id}
              onClick={() => focus(w.id)}
              onMouseEnter={() => setHover(w.id)}
              onMouseLeave={() => setHover(null)}
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs transition-colors",
                active === w.id ? "bg-white/10 text-ink" : "text-ink-muted hover:text-ink",
              )}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: w.color, boxShadow: `0 0 8px ${w.color}` }}
              />
              {w.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
