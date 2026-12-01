"use client";

import { useEffect, useRef } from "react";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";

const P: Record<string, string> = {
  k: "#151412",
  n: "#282D3B",
  b: "#2554E8",
  l: "#9DB4F5",
  c: "#EFECE6",
  g: "#B9B2A2",
  y: "#F2B134",
  r: "#E5604D",
  s: "#C98B5E",
  w: "#FFFFFF",
};

const F: Record<string, string> = {
  U: "101101101101111",
  N: "101111111101101",
  I: "111010010010111",
  T: "111010010010010",
  E: "111100111100111",
};

const CX = 80;
const CY = 48;
const PER = 14;
const RT = 12.5;

const PM: Record<string, string> = {
  k: P.k,
  n: P.n,
  l: P.l,
  r: P.r,
  b: P.b,
  y: P.y,
  w: P.w,
  v: "#3E9B5B",
};

// what each founder does: shop bag, laptop, tailoring scissors, phone, flowers, book
const PROP = [
  [".k.k.", ".k.k.", "rrrrr", "rrrrr", "rrrrr"],
  ["nnnnn", "nllln", "nllln", "nnnnn", "kkkkk"],
  ["k...k", ".k.k.", "..k..", ".r.r.", "r...r"],
  [".nnn.", ".nln.", ".nln.", ".nln.", ".nnn."],
  ["..v..", ".vvv.", "v.v.v", "..k..", ".yyy."],
  ["kkkkk", "kwkwk", "kwkwk", "kkkkk"],
];

const DRESS = ["#E5604D", "#F2B134", "#2554E8", "#9DB4F5", "#282D3B", "#E5604D"];
const STYLE: Array<{ bun?: number; long?: number }> = [
  { bun: 1 },
  { long: 1 },
  {},
  { bun: 1 },
  { long: 1 },
  {},
];

const W = [0, 1, 2, 3, 4, 5].map((k) => {
  const a = ((-90 + k * 60) * Math.PI) / 180;
  return {
    k,
    a,
    x: CX + 56 * Math.cos(a),
    y: CY + 24 * Math.sin(a),
    ta: 1.8 + k * 0.9,
  };
});

const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function drawWomenEmpowerment(x: CanvasRenderingContext2D, T: number) {
  const R = (a: number, b: number, w: number, h: number, c: string) => {
    x.fillStyle = P[c] || c;
    x.fillRect(
      Math.round(a),
      Math.round(b),
      Math.max(1, Math.round(w)),
      Math.max(1, Math.round(h))
    );
  };

  const spr = (rows: string[], a: number, b: number, m: Record<string, string>) => {
    rows.forEach((s, j) =>
      [...s].forEach((ch, i) => ch !== "." && R(a + i, b + j, 1, 1, m[ch] || ch))
    );
  };

  const txt = (s: string, a: number, b: number, c: string) => {
    [...s].forEach((ch, i) =>
      [...F[ch]].forEach((v, j) => v === "1" && R(a + i * 4 + (j % 3), b + ((j / 3) | 0), 1, 1, c))
    );
  };

  const fig = (
    a: number,
    b: number,
    o: { d: string; long?: number; bun?: number; up?: boolean }
  ) => {
    const m = { h: "#151412", d: o.d, s: "#C98B5E", k: "#151412" };
    const oy = b;
    const r = [
      "..hhh..",
      ".hhhhh.",
      ".hsssh.",
      "..sss..",
      ".ddddd.",
      ".ddddd.",
      ".ddddd.",
      ".ddddd.",
      "ddddddd",
      "ddddddd",
      "..s.s..",
      "..k.k..",
    ];
    if (o.long) r[4] = "hdddddh";
    if (o.bun) {
      r.unshift("...h...");
      b--;
    }
    spr(r, a, b, m);
    const s = m.s;
    if (o.up) {
      R(a, oy + 4, 1, 1, s);
      R(a - 1, oy + 1, 1, 4, s);
      R(a + 6, oy + 4, 1, 1, s);
      R(a + 7, oy + 1, 1, 4, s);
    } else {
      R(a, oy + 5, 1, 3, s);
      R(a + 6, oy + 5, 1, 3, s);
    }
  };

  x.clearRect(0, 0, 160, 90);

  // rangoli ring of dots around the centre
  for (let i = 0; i < 18; i++) {
    if (T < 0.1 + i * 0.07) continue;
    const a = (i / 18) * 6.283 + T * 0.1;
    R(
      CX + Math.cos(a) * 17,
      CY + Math.sin(a) * 17,
      1,
      1,
      T > 8.2 && (Math.floor(T * 4) + i) % 6 === 0 ? "b" : "g"
    );
  }

  // dotted lines draw from each woman to the centre, then pulses travel along them
  W.forEach((w) => {
    const sx = w.x;
    const sy = w.y - 6;
    const d = Math.hypot(CX - sx, CY - sy);
    const n = Math.floor(d / 2);
    const p = clamp((T - w.ta - 0.3) / 0.7, 0, 1);
    for (let s = 0; s <= n * p; s++) {
      R(sx + ((CX - sx) * s) / n, sy + ((CY - sy) * s) / n, 1, 1, "l");
    }
    if (p >= 1 && T > w.ta + 1.6) {
      const q = (T * 0.5 + w.k * 0.17) % 1;
      R(sx + (CX - sx) * q - 0.5, sy + (CY - sy) * q - 0.5, 2, 2, "b");
    }
  });

  // lotus: one petal blooms as each woman connects
  W.forEach((w) => {
    const e = ease((T - w.ta - 1) / 0.6);
    if (e <= 0) return;
    const c = Math.cos(w.a);
    const s = Math.sin(w.a);
    const L = 11 * e;
    const col = ["b", "y", "r"][w.k % 3];
    for (let yy = -12; yy <= 12; yy++) {
      for (let xx = -12; xx <= 12; xx++) {
        const u = xx * c + yy * s;
        const v = -xx * s + yy * c;
        if (u > 0 && ((u - L / 2) / (L / 2)) ** 2 + (v / 3.2) ** 2 <= 1) {
          R(CX + xx, CY + yy, 1, 1, col);
        }
      }
    }
  });
  if (T > 2.6) {
    R(CX - 2, CY - 2, 5, 5, "n");
    R(CX - 1, CY - 1, 3, 3, "w");
  }

  // the founders, each with the tool of her trade
  W.forEach((w, k) => {
    const e = ease((T - w.ta) / 0.4);
    if (e <= 0) return;
    const oy = (1 - e) * 8;
    const bob = Math.floor(T * 3 + k) % 2;
    fig(Math.round(w.x) - 3, Math.round(w.y) - 12 + oy, {
      d: DRESS[k],
      ...STYLE[k],
      up: T > 8.2 && bob === 0,
    });
    spr(PROP[k], Math.round(w.x) - 2, Math.round(w.y) - 20 + oy - bob, PM);
  });

  // ripple of energy, floating petals, and the word UNITE
  if (T > 11) {
    const r = (T - 11) * 28;
    for (let yy = 0; yy < 90; yy++) {
      for (let xx = 0; xx < 160; xx++) {
        const d = Math.hypot(xx - CX, (yy - CY) * 1.7);
        if (d < r && d > r - 3 && (xx + yy) % 2 === 0) R(xx, yy, 1, 1, "l");
      }
    }
    for (let i = 0; i < 30; i++) {
      R(
        ((i * 47) % 160) + Math.sin(T + i) * 3,
        90 - (((T - 11) * 14 + i * 19) % 100),
        2,
        2,
        ["y", "r", "b"][i % 3]
      );
    }
  }
  if (T > 12) txt("UNITE", 70, 82, "b");
}

export default function WomenEmpowermentPixelArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return startPixelAnimationLoop(canvas, {
      period: PER,
      reducedTime: RT,
      draw: drawWomenEmpowerment,
    });
  }, []);

  return (
    <div className="w-full aspect-video overflow-hidden bg-[#EFECE6]">
      <canvas
        ref={canvasRef}
        width={160}
        height={90}
        role="img"
        aria-label="Pixel animation: six women founders appear in a circle, connect to each other and a lotus blooms at the centre"
        className="w-full h-full block max-w-full"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}
