"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useSystemStore } from "@/store/useSystemStore";
import { queryWorlds } from "@/lib/search";
import { cn } from "@/lib/utils";

/**
 * The query-warp bar — type what you're looking for ("rag", "kubernetes",
 * "leetcode") and the system ranks its worlds and flies you to the best match.
 * Retrieval as navigation. Hidden while a log is open.
 */
export function QueryBar() {
  const active = useSystemStore((s) => s.activeWorld);
  const ready = useSystemStore((s) => s.ready);
  const focus = useSystemStore((s) => s.focusWorld);

  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = useMemo(() => queryWorlds(q).slice(0, 3), [q]);

  // Clear when a world opens; "/" focuses the bar from anywhere in system view.
  useEffect(() => {
    if (active) setQ("");
  }, [active]);

  useEffect(() => {
    if (active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  useEffect(() => setSel(0), [q]);

  if (!ready || active) return null;

  const go = (id: string) => {
    focus(id);
    setQ("");
    inputRef.current?.blur();
  };

  return (
    <div className="absolute left-1/2 top-5 z-20 w-[min(92vw,440px)] -translate-x-1/2">
      <div className="pointer-events-auto rounded-2xl border border-line bg-panel/85 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-2.5 px-4">
          <Search size={15} className="shrink-0 text-ink-faint" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matches[sel]) go(matches[sel].id);
              if (e.key === "ArrowDown") setSel((s) => Math.min(matches.length - 1, s + 1));
              if (e.key === "ArrowUp") setSel((s) => Math.max(0, s - 1));
              if (e.key === "Escape") {
                setQ("");
                inputRef.current?.blur();
              }
            }}
            placeholder='query the system — try "RAG", "kubernetes", "leetcode"'
            aria-label="Search the system and warp to the best match"
            className="w-full bg-transparent py-3 font-mono text-[13px] text-ink placeholder:text-ink-faint focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-ink-faint sm:block">
            /
          </kbd>
        </div>

        <AnimatePresence>
          {matches.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden border-t border-line"
            >
              {matches.map((m, i) => (
                <li key={m.id}>
                  <button
                    onClick={() => go(m.id)}
                    onMouseEnter={() => setSel(i)}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-2.5 text-left font-mono text-[13px] transition-colors",
                      i === sel ? "bg-white/[0.06] text-ink" : "text-ink-muted",
                    )}
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ background: m.color, boxShadow: `0 0 8px ${m.color}` }}
                    />
                    <span className="flex-1">{m.label}</span>
                    <span className="text-[10px] uppercase tracking-wider text-ink-faint">
                      {i === sel ? "warp ↵" : ""}
                    </span>
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
