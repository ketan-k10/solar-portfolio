"use client";

import { useEffect, useState } from "react";

export type QualityTier = "high" | "medium" | "low";

export interface DeviceQuality {
  tier: QualityTier;
  isMobile: boolean;
  maxDpr: number;
  starCount: number;
  /** Whether bloom postprocessing is affordable (desktop/high only). */
  bloom: boolean;
  ready: boolean;
}

const PRESETS: Record<QualityTier, Omit<DeviceQuality, "tier" | "isMobile" | "ready">> = {
  high: { maxDpr: 2, starCount: 9000, bloom: true },
  medium: { maxDpr: 1.75, starCount: 5000, bloom: false },
  low: { maxDpr: 1.25, starCount: 2200, bloom: false },
};

function detect(): { tier: QualityTier; isMobile: boolean } {
  const w = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const ua = navigator.userAgent || "";
  const isMobile = w < 768 || /Mobi|Android|iPhone|iPad|iPod/i.test(ua);

  let tier: QualityTier;
  if (isMobile || cores <= 4) tier = "low";
  else if (cores <= 8 || w < 1280) tier = "medium";
  else tier = "high";

  return { tier, isMobile };
}

/** Detects device capability once on mount; conservative "medium" default. */
export function useDeviceQuality(): DeviceQuality {
  const [quality, setQuality] = useState<DeviceQuality>({
    tier: "medium",
    isMobile: false,
    ready: false,
    ...PRESETS.medium,
  });

  useEffect(() => {
    const { tier, isMobile } = detect();
    setQuality({ tier, isMobile, ready: true, ...PRESETS[tier] });
  }, []);

  return quality;
}
