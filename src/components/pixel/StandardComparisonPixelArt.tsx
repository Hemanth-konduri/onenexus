"use client";

import { useEffect, useRef } from "react";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";

interface StandardComparisonPixelArtProps {
  standardIndex: number; // 0..4
  variant: "trap" | "standard";
  isPlaying: boolean;
  ariaLabel: string;
}

const W = 128;
const H = 72;
const PER = 10;
const RT = 4.2;

const P: Record<string, string> = {
  k: "#151412",
  d: "#1E1D1A",
  m: "#33312C",
  a: "#5A564E",
  n: "#282D3B",
  b: "#2554E8",
  l: "#9DB4F5",
  c: "#EFECE6",
  g: "#C9C3B5",
  y: "#F2B134",
  r: "#E5604D",
  s: "#C98B5E",
  w: "#FFFFFF",
};

const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));

type RectFn = (x: number, y: number, w: number, h: number, col: string) => void;

function drawComparisonScene(
  ctx: CanvasRenderingContext2D,
  t: number,
  standardIndex: number,
  variant: "trap" | "standard"
) {
  const R: RectFn = (x, y, w, h, col) => {
    ctx.fillStyle = P[col] || col;
    ctx.fillRect(
      Math.round(x),
      Math.round(y),
      Math.max(1, Math.round(w)),
      Math.max(1, Math.round(h))
    );
  };

  const fig = (x: number, y: number, dress: string, sad = false) => {
    R(x + 1, y, 4, 2, "k");
    R(x + 1, y + 2, 4, 3, "s");
    R(x, y + 5, 6, 6, dress);
    R(x + 1, y + 11, 1, 3, "s");
    R(x + 4, y + 11, 1, 3, "s");
    if (sad) {
      R(x - 1, y + 6, 1, 3, "s");
      R(x + 6, y + 6, 1, 3, "s");
    } else {
      R(x - 1, y + 3, 1, 4, "s");
      R(x + 6, y + 3, 1, 4, "s");
    }
  };

  // Clear background cleanly: dark slate for Trap, warm cream for OneNexus Standard
  ctx.fillStyle = variant === "trap" ? P.d : P.c;
  ctx.fillRect(0, 0, W, H);

  // Subtle pixel blueprint grid dots
  const gridCol = variant === "trap" ? "rgba(255,255,255,0.05)" : "rgba(21,20,18,0.07)";
  ctx.fillStyle = gridCol;
  for (let gx = 8; gx < W; gx += 16) {
    for (let gy = 8; gy < H; gy += 16) {
      ctx.fillRect(gx, gy, 1, 1);
    }
  }

  /* =========================================================
     01: UNDERSTAND BEFORE WE RECOMMEND
     Trap: One-size-fits-all conveyor stamping rigid cookie-cutter boxes + wasted coins
     Standard: Diagnostic lens scans funnel + tailored puzzle blocks build growth
  ========================================================= */
  if (standardIndex === 0 && variant === "trap") {
    // Conveyor belt
    R(0, 52, 92, 4, "m");
    R(0, 56, 92, 2, "k");
    for (let i = 0; i < 8; i++) {
      R(((i * 14 + t * 14) % 92) - 4, 53, 4, 2, "a");
    }
    // Identical rigid cookie-cutter boxes sliding off into shredder
    for (let i = 0; i < 3; i++) {
      const bx = ((t * 14 + i * 30) % 94) - 10;
      if (bx < 84) {
        R(bx, 39, 13, 13, "a");
        R(bx + 1, 40, 11, 11, "m");
        R(bx + 3, 43, 7, 2, "r"); // red rigid stamp
        R(bx + 3, 47, 7, 1, "r");
      }
    }
    // Hydraulic cookie-cutter stamper pressing down
    const stampY = 10 + Math.abs(Math.sin(t * 2.2)) * 16;
    R(32, 0, 4, stampY + 4, "m");
    R(26, stampY + 4, 16, 4, "r");
    // Drain pit on right eating coins
    R(92, 52, 36, 20, "k");
    R(94, 50, 32, 3, "r");
    for (let c = 0; c < 4; c++) {
      const cy = 22 + ((t * 22 + c * 9) % 34);
      R(102 + (c % 2) * 8, cy, 3, 3, "y");
    }
    return;
  }

  if (standardIndex === 0 && variant === "standard") {
    // Ground & structured blueprint board
    R(0, 62, W, 2, "k");
    R(14, 14, 54, 40, "k");
    R(15, 15, 52, 38, "w");
    // Diagnostic funnel lines inside board
    R(20, 22, 42, 2, "g");
    R(24, 30, 34, 2, "l");
    R(28, 38, 26, 2, "b");
    R(32, 46, 18, 2, "y");
    // Scanning lens sweeping across blueprint
    const lx = 38 + Math.sin(t * 1.4) * 16;
    const ly = 32 + Math.cos(t * 1.1) * 10;
    for (let a = 0; a < 16; a++) {
      const ang = (a * Math.PI) / 8;
      R(lx + Math.cos(ang) * 7, ly + Math.sin(ang) * 7, 1, 1, "b");
    }
    R(lx + 5, ly + 5, 4, 4, "k");
    // Custom fitted architecture blocks snapping together on the right
    const step = (t * 0.7) % 4;
    const cols = ["l", "b", "n", "y"];
    for (let j = 0; j < 4; j++) {
      const p = ease(step - j * 0.6);
      if (p > 0) {
        const bw = 12 + j * 4;
        const bh = 8;
        const targetY = 54 - j * 10;
        const y = targetY - (1 - p) * 18;
        R(82, y, bw + 6, bh, cols[j]);
        R(82, y, bw + 6, 1, "k");
      }
    }
    return;
  }

  /* =========================================================
     02: PRACTICAL SOLUTIONS, HIGH IMPACT
     Trap: Bloated plugin tower wobbling, tangled wires, slow stalled loader
     Standard: Clean modular sprint snaps together, lightning bolt & 99 speed gauge
  ========================================================= */
  if (standardIndex === 1 && variant === "trap") {
    R(0, 62, W, 2, "r");
    // Tangled messy wires behind
    for (let i = 0; i < 6; i++) {
      const wy = 24 + i * 6 + Math.sin(t * 2 + i) * 2;
      R(16, wy, 36, 1, i % 2 ? "r" : "a");
    }
    // Tall bloated unstable stack of clunky modules swaying
    const sway = Math.sin(t * 2.5) * 2.5;
    for (let b = 0; b < 5; b++) {
      const bx = 46 + Math.sin(t * 2.5 + b * 0.5) * (b * 1.1);
      const by = 52 - b * 9;
      R(bx, by, 34, 8, b % 2 ? "m" : "a");
      R(bx + 2, by + 2, 4, 3, "r"); // error lights blinking
      R(bx + 8, by + 2, 18, 2, "k");
    }
    // Red warning sparks
    if (Math.floor(t * 4) % 2 === 0) {
      R(48 + sway, 10, 3, 3, "r");
      R(78 + sway, 16, 2, 2, "y");
    }
    // Stalled progress bar stuck at 15%
    R(24, 65, 80, 4, "k");
    R(25, 66, 10 + (Math.floor(t * 2) % 3), 2, "r");
    return;
  }

  if (standardIndex === 1 && variant === "standard") {
    R(0, 62, W, 2, "k");
    // Clean browser canvas snapping together at high speed
    const loopT = t % 4.5;
    R(14, 12, 64, 44, "k");
    R(15, 16, 62, 39, "w");
    R(17, 13, 2, 2, "r");
    R(21, 13, 2, 2, "y");
    R(25, 13, 2, 2, "b");

    const b1 = ease(loopT / 0.4);
    const b2 = ease((loopT - 0.35) / 0.4);
    const b3 = ease((loopT - 0.7) / 0.4);
    if (b1 > 0) R(19, 20, 54 * b1, 6, "b");
    if (b2 > 0) R(19, 29, 28 * b2, 20, "l");
    if (b3 > 0) {
      R(50, 29, 23 * b3, 9, "y");
      R(50, 40, 23 * b3, 9, "g");
    }

    // Crisp lightning bolt on right signaling sub-second velocity
    const flash = Math.floor(t * 4) % 2 === 0;
    const bolt: Array<[number, number, number, number]> = [
      [98, 12, 10, 4],
      [94, 16, 10, 4],
      [90, 20, 18, 4],
      [96, 24, 12, 4],
      [92, 28, 10, 4],
      [90, 32, 8, 4],
      [88, 36, 5, 4],
    ];
    bolt.forEach(([bx, by, bw, bh]) => R(bx, by, bw, bh, flash ? "b" : "y"));

    // Fast 99/100 bar full
    R(86, 48, 30, 8, "k");
    R(87, 49, 28 * ease(loopT / 0.8), 6, "b");
    return;
  }

  /* =========================================================
     03: DIRECT PARTNER-LEVEL ATTENTION
     Trap: Hierarchy labyrinth where message packet stalls & bounces between interns
     Standard: Instant bright direct line between Founder & Senior Partner
  ========================================================= */
  if (standardIndex === 2 && variant === "trap") {
    R(0, 62, W, 2, "m");
    // Four stair-stepped bureaucrats / middlemen with barriers
    for (let i = 0; i < 4; i++) {
      const fx = 16 + i * 26;
      const fy = 48;
      fig(fx, fy, i === 3 ? "r" : "m", true);
      if (i < 3) {
        R(fx + 14, 34, 2, 28, "a"); // wall barrier between tiers
      }
    }
    // Red bouncing delay packet stuck cycling back & forth between middlemen 1 and 2
    const bounceX = 28 + Math.abs(Math.sin(t * 2.4)) * 38;
    const bounceY = 30 - Math.abs(Math.sin(t * 4.8)) * 8;
    R(bounceX, bounceY, 5, 4, "r");
    // Waiting Zzz dots over final seat
    const zOff = Math.floor(t * 2) % 3;
    R(98 + zOff * 2, 34 - zOff * 2, 2, 2, "a");
    R(103 + zOff * 2, 30 - zOff * 2, 2, 2, "a");
    return;
  }

  if (standardIndex === 2 && variant === "standard") {
    R(0, 62, W, 2, "k");
    // Founder on left, Senior Partner directly across on right
    fig(14, 48, "n", false);
    fig(106, 48, "b", false);

    // Direct zero-middleman channel bridge
    R(26, 36, 76, 2, "l");
    // Rapid dual-way blue & gold pulses shooting straight across
    const p1 = (t * 48) % 72;
    R(26 + p1, 34, 6, 6, "b");
    R(28 + p1, 36, 2, 2, "w");

    const p2 = (t * 48 + 36) % 72;
    R(98 - p2, 24, 6, 6, "y");
    R(100 - p2, 26, 2, 2, "w");

    // Clean check-burst above center channel
    if (Math.floor(t * 2) % 2 === 0) {
      R(62, 16, 4, 4, "b");
      R(58, 20, 2, 2, "y");
      R(68, 20, 2, 2, "y");
    }
    return;
  }

  /* =========================================================
     04: DESIGNED FOR REAL COMMERCIAL GROWTH
     Trap: Flashy spinning shapes on screen while visitors walk up confused & leave
     Standard: Clear conversion path guides visitors right to CTA -> coins & rising bars
  ========================================================= */
  if (standardIndex === 3 && variant === "trap") {
    R(0, 62, W, 2, "m");
    // Flashy distracting art screen with spinning shapes
    R(26, 12, 76, 32, "k");
    R(27, 13, 74, 30, "m");
    for (let i = 0; i < 6; i++) {
      const a = t * 2.5 + i * 1.05;
      const col = i % 2 ? "r" : "y";
      R(64 + Math.cos(a) * 18, 28 + Math.sin(a) * 8, 5, 5, col);
    }
    // Visitors walk toward screen, pause confused (red question pixel), walk away
    const walk = (t * 16) % 60;
    const vx = walk < 30 ? 8 + walk : 68 - walk;
    fig(vx, 48, "a", true);
    if (walk > 20 && walk < 40) {
      R(vx + 2, 41, 2, 3, "r");
      R(vx + 2, 45, 2, 1, "r");
    }
    return;
  }

  if (standardIndex === 3 && variant === "standard") {
    R(0, 62, W, 2, "k");
    // Structured conversion page + glowing CTA monument on center-right
    R(68, 18, 42, 44, "k");
    R(69, 19, 40, 42, "w");
    R(73, 24, 32, 5, "n");
    R(73, 32, 24, 3, "g");
    R(73, 38, 28, 3, "g");
    // Pulsing CTA button inside page
    const ctaPulse = Math.floor(t * 3) % 2 === 0;
    R(75, 46, 28, 9, ctaPulse ? "b" : "y");
    R(79, 49, 20, 3, "w");

    // Visitors follow glowing path markers & trigger popping gold coins
    for (let s = 0; s < 4; s++) {
      R(16 + s * 12, 60, 6, 2, (Math.floor(t * 4) + s) % 4 === 0 ? "b" : "l");
    }
    const vProgress = (t * 0.55) % 1;
    const vx = 10 + vProgress * 56;
    fig(vx, 48 - (Math.floor(t * 8) % 2), "b", false);

    // Popping conversion coin + rising metric bars on right
    if (vProgress > 0.72) {
      const q = (vProgress - 0.72) / 0.28;
      R(87, 16 - q * 12, 4, 4, "y");
    }
    for (let b = 0; b < 3; b++) {
      R(114 + b * 4, 62 - (12 + b * 8), 3, 12 + b * 8, "b");
    }
    return;
  }

  /* =========================================================
     05: LONG-TERM STRATEGIC PARTNERSHIP
     Trap: Abandoned post-launch site with padlock & decaying bars
     Standard: Unlocked continuous monthly drops + compounding staircase climbing upward
  ========================================================= */
  if (standardIndex === 4 && variant === "trap") {
    R(0, 62, W, 2, "m");
    // Locked padlock cage over stalled chart
    for (let j = 0; j < 4; j++) {
      const decayH = Math.max(4, 28 - j * 6 - ((t * 2) % 4));
      R(32 + j * 14, 62 - decayH, 10, decayH, "a");
    }
    // Heavy padlock snapping over center
    R(52, 26, 24, 20, "k");
    R(54, 28, 20, 16, "r");
    R(58, 16, 12, 10, "k");
    R(60, 18, 8, 8, "d");
    R(62, 33, 4, 6, "k");
    // Agency figure walking away to the right edge offscreen
    const walkOut = 92 + ((t * 10) % 42);
    if (walkOut < W) fig(walkOut, 48, "m", true);
    return;
  }

  // standardIndex === 4 && variant === "standard"
  R(0, 62, W, 2, "k");
  // Founder & Partner working side-by-side on left
  fig(14, 48, "n", false);
  fig(26, 48, "b", false);

  // Compounding growth staircase rising steadily across right
  const cycle = t % 5;
  for (let j = 0; j < 6; j++) {
    const h = ease((cycle - j * 0.25) / 0.6) * (10 + j * 7);
    if (h > 0) {
      R(46 + j * 12, 62 - h, 9, h, j % 2 === 0 ? "b" : "n");
      R(46 + j * 12, 62 - h, 9, 2, "y");
    }
  }
  // Weekly continuous reel/content sparks rising from top bars
  for (let i = 0; i < 4; i++) {
    const sy = 44 - ((t * 14 + i * 10) % 36);
    R(54 + i * 16, sy, 3, 3, i % 2 ? "b" : "y");
  }
}

export default function StandardComparisonPixelArt({
  standardIndex,
  variant,
  isPlaying,
  ariaLabel,
}: StandardComparisonPixelArtProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Render immediate crisp frame so opening animations never flash blank
    drawComparisonScene(ctx, RT, standardIndex, variant);

    if (!isPlaying) return;

    return startPixelAnimationLoop(canvas, {
      period: PER,
      reducedTime: RT,
      draw: (c, t) => drawComparisonScene(c, t, standardIndex, variant),
    });
  }, [standardIndex, variant, isPlaying]);

  return (
    <div
      className={`w-full aspect-video overflow-hidden border ${
        variant === "trap"
          ? "bg-[#1E1D1A] border-white/10"
          : "bg-[#EFECE6] border-[#2554E8]/40"
      }`}
    >
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        role="img"
        aria-label={ariaLabel}
        className="w-full h-full block max-w-full"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}
