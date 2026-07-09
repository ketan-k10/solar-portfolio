"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useDeviceQuality } from "@/lib/useDeviceTier";
import { useSystemStore } from "@/store/useSystemStore";
import { SolarSystem } from "@/components/experience/SolarSystem";
import { OVERVIEW } from "@/lib/space";

/**
 * The WebGL canvas. Default-exported so <Experience> can lazy-load it
 * (next/dynamic, ssr:false) — three.js never touches the initial bundle or the
 * server render. A live FPS watchdog lowers resolution on struggling devices.
 */
export default function SolarCanvas() {
  const quality = useDeviceQuality();
  const setReady = useSystemStore((s) => s.setReady);
  const [dpr, setDpr] = useState(quality.maxDpr);

  useEffect(() => setDpr(quality.maxDpr), [quality.maxDpr]);

  return (
    <Canvas
      dpr={[1, dpr]}
      gl={{ antialias: quality.tier !== "low", powerPreference: "high-performance", stencil: false }}
      camera={{ position: [OVERVIEW.pos.x, OVERVIEW.pos.y, OVERVIEW.pos.z], fov: 50, near: 0.1, far: 400 }}
      onCreated={() => setReady(true)}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={["#05060b"]} />
      <fog attach="fog" args={["#05060b", 60, 260]} />
      {/* Drop resolution a notch whenever sustained FPS declines. */}
      <PerformanceMonitor
        onDecline={() => setDpr((d) => Math.max(1, +(d - 0.25).toFixed(2)))}
      />
      <Suspense fallback={null}>
        <SolarSystem quality={quality} />
      </Suspense>
    </Canvas>
  );
}
