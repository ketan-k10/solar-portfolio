"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { prefersReducedMotion, webglAvailable } from "@/lib/utils";
import { Hud } from "@/components/ui/Hud";
import { Book } from "@/components/book/Book";
import { IntroHint } from "@/components/ui/IntroHint";
import { QueryBar } from "@/components/ui/QueryBar";
import { WarpFlash } from "@/components/ui/WarpFlash";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

const SolarCanvas = dynamic(() => import("@/components/experience/SolarCanvas"), { ssr: false });

/**
 * Client island. On a capable device (WebGL + motion allowed) it mounts the
 * solar system over the SSR fallback and hides the fallback via `webgl-active`.
 * Otherwise it renders nothing and the 2D fallback stays.
 */
export function Experience() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (webglAvailable() && !prefersReducedMotion()) {
      document.documentElement.classList.add("webgl-active");
      setEnabled(true);
    }
    return () => document.documentElement.classList.remove("webgl-active");
  }, []);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 z-10 overflow-hidden bg-void">
      <SolarCanvas />
      <WarpFlash />
      <Hud />
      <QueryBar />
      <Book />
      <IntroHint />
      <LoadingScreen />
    </div>
  );
}
