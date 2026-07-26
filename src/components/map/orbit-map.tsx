"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { mapNodes, type NodeId } from "@/data/nodes";

// 8 nodes = 8 distinct orbit paths (one per section), evenly spread with
// generous gaps so neighboring planets don't visually collide.
const RING_SIZE = [20, 30, 41, 51, 62, 72, 83, 94];
// Farther orbits take longer, like real orbital periods. All 8 spin the
// same direction, so what actually keeps them from clumping together is
// how DIFFERENT their speeds are -- the gaps below widen sharply (not just
// evenly), so a fast inner planet quickly laps a slow outer one instead of
// drifting alongside it. Prime durations avoid clean repeating alignments.
const RING_DURATION = [13, 23, 37, 53, 73, 97, 127, 157];

export function OrbitMap({
  paused,
  onSelect,
}: {
  paused: boolean;
  onSelect: (id: NodeId, rect: DOMRect) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const frozen = paused || hovered;

  const keyframesCss = useMemo(
    () =>
      mapNodes
        .map(
          (node) => `
      @keyframes orbit-${node.id} {
        from { transform: rotate(${node.angle}deg); }
        to { transform: rotate(${node.angle + 360}deg); }
      }
      @keyframes orbit-reverse-${node.id} {
        from { transform: rotate(${-node.angle}deg); }
        to { transform: rotate(${-node.angle - 360}deg); }
      }`,
        )
        .join("\n"),
    [],
  );

  // Tilt angle for the orbit plane, giving the rings a wide, flat elliptical
  // look (the classic solar-system-diagram feel) instead of tall circles.
  const TILT_DEG = 74;

  return (
    <div
      className="relative aspect-square w-[380px] sm:w-[480px] md:w-[620px] lg:w-[540px] xl:w-[680px] 2xl:w-[820px] overflow-hidden"
      style={{ perspective: 1300 }}
    >
      <style>{keyframesCss}</style>

      <div
        className="pointer-events-none absolute inset-0"
        style={{ transform: `rotateX(${TILT_DEG}deg)`, transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-[22%] rounded-full bg-primary/25 blur-3xl animate-pulse-glow" />

        {RING_SIZE.map((size, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white/10"
            style={{ inset: `${(100 - size) / 2}%` }}
          />
        ))}

        {mapNodes.map((node, i) => {
          const size = RING_SIZE[i];
          const duration = RING_DURATION[i];
          const Icon = node.icon;
          return (
            <div
              key={node.id}
              className="pointer-events-none absolute"
              style={{
                inset: `${(100 - size) / 2}%`,
                animation: `orbit-${node.id} ${duration}s linear infinite`,
                animationPlayState: frozen ? "paused" : "running",
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
                style={{
                  animation: `orbit-reverse-${node.id} ${duration}s linear infinite`,
                  animationPlayState: frozen ? "paused" : "running",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Counter-tilt so the badge itself reads flat/circular, only the orbit path looks tilted */}
                <div style={{ transform: `rotateX(${-TILT_DEG}deg)` }}>
                  <button
                    type="button"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    onClick={(e) => onSelect(node.id, e.currentTarget.getBoundingClientRect())}
                    className="pointer-events-auto flex flex-col items-center gap-1.5"
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border shadow-lg backdrop-blur transition-transform duration-300 hover:scale-125 sm:h-10 sm:w-10"
                      style={{
                        borderColor: `${node.color}55`,
                        background: `${node.color}22`,
                        boxShadow: `0 0 22px 2px ${node.color}55`,
                      }}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: node.color }} strokeWidth={2.2} />
                    </span>
                    <span className="whitespace-nowrap rounded-full bg-black/50 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur sm:text-[10px]">
                      {node.label}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Sun sits inside the same 3D space as the planets (not a flat layer
            painted on top of it), so the browser depth-sorts it against
            their animated positions -- planets now correctly pass in front
            of it on the near half of their orbit and behind it on the far
            half, instead of always rendering behind. Counter-tilted like
            the badges so its own disk stays flat/circular. */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ transform: `rotateX(${-TILT_DEG}deg)`, transformStyle: "preserve-3d" }}
        >
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-surface shadow-[0_0_50px_10px_rgba(99,102,241,0.45)] sm:h-20 sm:w-20 md:h-24 md:w-24">
            <Image
              src="/logo-sekolah.png"
              alt="Logo Sekolah"
              width={56}
              height={56}
              className="h-9 w-9 rounded-full object-contain sm:h-12 sm:w-12 md:h-14 md:w-14"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
