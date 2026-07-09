"use client";

/**
 * Small shared building blocks used inside book pages — chips, metrics, media
 * slots. Keeping them here keeps the page definitions in pages.tsx terse.
 */
import { useState } from "react";
import type { Metric } from "@/types";

export function Chip({ label, color }: { label: string; color?: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full border border-line bg-white/[0.04] px-3 py-1 font-mono text-[12.5px] text-[#c1c4da]"
      style={color ? { borderColor: `${color}55` } : undefined}
    >
      {label}
    </span>
  );
}

export function ChipRow({ items, color }: { items: string[]; color?: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <Chip key={t} label={t} color={color} />
      ))}
    </div>
  );
}

export function MetricCell({ metric, color }: { metric: Metric; color: string }) {
  return (
    <div className="rounded-xl border border-line bg-white/[0.03] px-3.5 py-3">
      <div className="font-mono text-2xl font-semibold" style={{ color }}>
        {metric.value}
      </div>
      <div className="mt-0.5 text-[12.5px] leading-snug text-[#b9bcd4]">{metric.label}</div>
    </div>
  );
}

export function MetricGrid({ metrics, color }: { metrics: Metric[]; color: string }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {metrics.map((m) => (
        <MetricCell key={m.label} metric={m} color={color} />
      ))}
    </div>
  );
}

/**
 * Image slot that renders the file if it exists in /public, or a clearly
 * marked drop-target placeholder if it doesn't.
 */
export function PhotoSlot({
  src,
  alt,
  ratio = "4 / 5",
}: {
  src: string;
  alt: string;
  ratio?: string;
}) {
  const [ok, setOk] = useState(true);
  if (!ok) {
    return (
      <div
        className="grid w-full place-items-center rounded-xl border border-dashed border-line-strong bg-white/[0.02] p-4 text-center"
        style={{ aspectRatio: ratio }}
      >
        <p className="font-mono text-[12.5px] leading-relaxed text-ink-muted">
          photo slot
          <br />
          drop <span className="text-ink">{src}</span> in /public
        </p>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export serves /public as-is
    <img
      src={src}
      alt={alt}
      onError={() => setOk(false)}
      className="w-full rounded-xl border border-line object-cover"
      style={{ aspectRatio: ratio }}
    />
  );
}

/** Video slot with poster + graceful placeholder, for project demos. */
export function MediaSlot({
  video,
  poster,
  image,
  alt,
}: {
  video?: string;
  poster?: string;
  image?: string;
  alt: string;
}) {
  const [ok, setOk] = useState(true);
  if (video) {
    return (
      <video
        controls
        preload="none"
        poster={poster}
        className="aspect-video w-full rounded-xl border border-line bg-black/40 object-cover"
      >
        <source src={video} type="video/mp4" />
      </video>
    );
  }
  if (image && ok) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- static export serves /public as-is
      <img
        src={image}
        alt={alt}
        onError={() => setOk(false)}
        className="aspect-video w-full rounded-xl border border-line object-cover"
      />
    );
  }
  return (
    <div className="grid aspect-video w-full place-items-center rounded-xl border border-dashed border-line-strong bg-white/[0.02] p-4 text-center">
      <p className="font-mono text-[12.5px] leading-relaxed text-ink-muted">
        demo media slot
        <br />
        add a video / screenshot via data/projects.ts
      </p>
    </div>
  );
}
