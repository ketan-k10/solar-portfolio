import { create } from "zustand";

/**
 * Global experience state. The 3D scene (camera, orbit pausing) and the 2D UI
 * (HUD, content panel) both read/drive this — one source of truth for "where am
 * I in the system".
 */
interface SystemState {
  /** id of the focused world, or null for the system overview. */
  activeWorld: string | null;
  /** id of the hovered world (for HUD/label highlight), or null. */
  hoveredWorld: string | null;
  /** Index of the open book spread — lets the 3D react to page flips. */
  spreadIdx: number;
  /** True once the WebGL scene has initialized (drives the loading screen). */
  ready: boolean;
  /** True after the intro/controls hint has been dismissed. */
  introDone: boolean;

  focusWorld: (id: string | null) => void;
  setHovered: (id: string | null) => void;
  setSpreadIdx: (idx: number) => void;
  setReady: (ready: boolean) => void;
  dismissIntro: () => void;
}

export const useSystemStore = create<SystemState>((set) => ({
  activeWorld: null,
  hoveredWorld: null,
  spreadIdx: 0,
  ready: false,
  introDone: false,

  focusWorld: (id) => set({ activeWorld: id, spreadIdx: 0 }),
  setHovered: (id) => set({ hoveredWorld: id }),
  setSpreadIdx: (idx) => set({ spreadIdx: idx }),
  setReady: (ready) => set({ ready }),
  dismissIntro: () => set({ introDone: true }),
}));
