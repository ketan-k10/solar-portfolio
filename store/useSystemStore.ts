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
  /** True once the WebGL scene has initialized (drives the loading screen). */
  ready: boolean;
  /** True after the intro/controls hint has been dismissed. */
  introDone: boolean;

  focusWorld: (id: string | null) => void;
  setHovered: (id: string | null) => void;
  setReady: (ready: boolean) => void;
  dismissIntro: () => void;
}

export const useSystemStore = create<SystemState>((set) => ({
  activeWorld: null,
  hoveredWorld: null,
  ready: false,
  introDone: false,

  focusWorld: (id) => set({ activeWorld: id }),
  setHovered: (id) => set({ hoveredWorld: id }),
  setReady: (ready) => set({ ready }),
  dismissIntro: () => set({ introDone: true }),
}));
