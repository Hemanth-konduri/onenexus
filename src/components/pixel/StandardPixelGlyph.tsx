"use client";

import { useEffect, useRef } from "react";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";

interface StandardPixelGlyphProps {
  index: number; // 0..4
  inverted?: boolean;
  size?: number;
  className?: string;
}

const PER = 6;
const RT = 2.0;

function drawStandardGlyph(
  ctx: CanvasRenderingContext2D,
  t: number,
  index: number,
  inverted: boolean
) {
  const fg = inverted ? "#FFFFFF" : "#151412";
  const accent = inverted ? "#9DB4F5" : "#2554E8";
  const spark = "#F2B134";
  const muted = inverted ? "rgba(255,255,255,0.28)" : "rgba(21,20,18,0.2)";

  const R = (a: number, b: number, w: number, h: number, col: string) => {
    ctx.fillStyle = col;
    ctx.fillRect(
      Math.round(a),
      Math.round(b),
      Math.max(1, Math.round(w)),
      Math.max(1, Math.round(h))
    );
  };

  ctx.clearRect(0, 0, 24, 24);
  const beat = Math.floor(t * 2.5) % 2 === 0;

  switch (index) {
    case 0: {
      // 01: Root-Cause Audit Target / Crosshair
      R(4, 4, 16, 1, fg);
      R(4, 19, 16, 1, fg);
      R(4, 4, 1, 16, fg);
      R(19, 4, 1, 16, fg);
      R(8, 8, 8, 1, muted);
      R(8, 15, 8, 1, muted);
      R(8, 8, 1, 8, muted);
      R(15, 8, 1, 8, muted);
      // Moving scanner pixel & center bullseye
      const scanY = 6 + Math.floor((t * 4) % 12);
      R(6, scanY, 12, 1, accent);
      R(11, 11, 2, 2, beat ? spark : accent);
      break;
    }

    case 1: {
      // 02: High-Impact Lightning Bolt
      const bolts: Array<[number, number, number, number]> = [
        [12, 3, 5, 2],
        [10, 5, 5, 2],
        [8, 7, 5, 2],
        [6, 9, 11, 2],
        [9, 11, 7, 2],
        [11, 13, 4, 2],
        [9, 15, 4, 2],
        [8, 17, 3, 2],
        [7, 19, 2, 2],
      ];
      bolts.forEach(([x, y, w, h]) => R(x, y, w, h, beat ? accent : fg));
      R(10, 9, 5, 2, spark);
      R(4, 5, 2, 2, muted);
      R(18, 16, 2, 2, beat ? spark : muted);
      break;
    }

    case 2: {
      // 03: Direct Partner Link (Two Pillars Directly Bridged)
      R(4, 6, 4, 12, fg);
      R(5, 7, 2, 2, spark);
      R(16, 6, 4, 12, fg);
      R(17, 7, 2, 2, spark);
      // Direct bridge + live pulse traveling across
      R(8, 11, 8, 2, accent);
      const px = 8 + Math.floor((t * 6) % 7);
      R(px, 11, 2, 2, spark);
      R(4, 19, 16, 1, muted);
      break;
    }

    case 3: {
      // 04: Commercial Growth Steps + Arrow
      R(3, 19, 18, 1, fg);
      const bars = [4, 7, 10, 14];
      bars.forEach((h, i) => {
        const boost = beat && i === 3 ? 1 : 0;
        R(4 + i * 4, 19 - h - boost, 3, h + boost, i >= 2 ? accent : fg);
        R(4 + i * 4, 19 - h - boost, 3, 1, spark);
      });
      R(17, 3, 2, 1, spark);
      R(16, 4, 4, 1, spark);
      break;
    }

    default: {
      // 05: Compounding Strategic Loop
      R(6, 6, 12, 2, fg);
      R(6, 16, 12, 2, fg);
      R(4, 8, 2, 8, accent);
      R(18, 8, 2, 8, accent);
      // Orbiting milestone pixel around the loop
      const coords: Array<[number, number]> = [
        [6, 6],
        [11, 6],
        [16, 6],
        [18, 11],
        [16, 16],
        [11, 16],
        [6, 16],
        [4, 11],
      ];
      const safeT = Number.isFinite(t) && t >= 0 ? t : 0;
      const pos = Math.floor(safeT * 5) % coords.length;
      const [ox, oy] = coords[pos] ?? coords[0];
      R(ox, oy, 2, 2, spark);
      R(10, 10, 4, 4, beat ? accent : muted);
      break;
    }
  }
}

export default function StandardPixelGlyph({
  index,
  inverted = false,
  size = 28,
  className = "",
}: StandardPixelGlyphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return startPixelAnimationLoop(canvas, {
      period: PER,
      reducedTime: RT,
      draw: (ctx, t) => drawStandardGlyph(ctx, t, index, inverted),
    });
  }, [index, inverted]);

  return (
    <canvas
      ref={canvasRef}
      width={24}
      height={24}
      aria-hidden="true"
      style={{ width: size, height: size, imageRendering: "pixelated" }}
      className={`block shrink-0 ${className}`}
    />
  );
}
