"use client";

import { useEffect, useRef } from "react";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";

const P: Record<string, string> = {
  k: "#151412",
  n: "#282D3B",
  b: "#2554E8",
  l: "#9DB4F5",
  c: "#EFECE6",
  g: "#DDD7CA",
  y: "#F2B134",
  r: "#E5604D",
  s: "#C98B5E",
  w: "#FFFFFF",
};

const F: Record<string, string> = {
  O: "111101101101111",
  P: "111101111100100",
  E: "111100111100111",
  N: "101111111101101",
};

const G = 80;
const PER = 14;
const RT = 11;
const DRESS = ["#E5604D", "#2554E8", "#F2B134", "#282D3B", "#9DB4F5"];
const CU = [0, 1, 2, 3, 4].map((i) => {
  const l = i % 2 === 0;
  const sx = l ? -8 : 162;
  return { l, sx, st: 2 + i * 1.7, d: Math.abs(sx - 76) / 20 };
});

const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));

function drawSmallBusiness(x: CanvasRenderingContext2D, T: number) {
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
    o: { h?: string; d: string; long?: boolean; bun?: boolean; up?: boolean }
  ) => {
    const m = { h: o.h || "#151412", d: o.d, s: "#C98B5E", k: "#151412" };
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

  // drifting clouds
  (
    [
      [20, 12],
      [95, 8],
      [140, 22],
    ] as const
  ).forEach(([cx, cy], i) => {
    const o = ((cx + T * 3 * (1 + i * 0.3)) % 190) - 20;
    R(o, cy, 14, 3, "g");
    R(o + 3, cy - 2, 8, 2, "g");
  });

  // shop
  const sp = T < 13 ? ease((T - 0.5) / 1.5) : 1 - ease(T - 13);
  R(52, 40, 56, 40, "g");
  R(52, 40, 56, 1, "k");
  R(52, 40, 1, 40, "k");
  R(107, 40, 1, 40, "k");
  R(50, 38, 60, 3, "k");
  R(66, 37, 2, 2, "k");
  R(92, 37, 2, 2, "k");
  R(60, 28, 40, 9, "b");
  R(60, 28, 40, 1, "k");
  if (sp > 0.9) {
    txt("OPEN", 72, 30, "w");
  } else {
    [0, 1, 2, 3].forEach((i) => R(72 + i * 5, 32, 3, 1, "l"));
  }
  for (let i = 0; i < 14; i++) R(52 + i * 4, 54, 4, 4, i % 2 ? "c" : "b");
  R(52, 58, 56, 1, "k");
  R(57, 61, 14, 12, "k");
  R(58, 62, 12, 10, "l");
  R(89, 61, 14, 12, "k");
  R(90, 62, 12, 10, "l");
  R(75, 60, 10, 19, "n");
  if (sp > 0) R(76, 61, 8, 18, "y");
  const h = 20 * (1 - sp);
  if (h > 0) {
    R(55, 59, 50, h, "n");
    for (let yy = 59; yy < 59 + h; yy += 3) R(55, yy, 50, 1, "k");
  }

  // ground
  R(0, G, 160, 2, "k");
  for (let i = 0; i < 9; i++) R(i * 20 - ((T * 10) % 20), 86, 8, 1, "g");

  // customers walk in, coins pop, bars grow
  CU.forEach((c, i) => {
    const t = T - c.st;
    if (t > 0 && t < c.d) {
      fig(c.sx + ((76 - c.sx) * t) / c.d, G - 12 - (Math.floor(T * 6) % 2), {
        d: DRESS[i],
        bun: i % 3 === 0,
        long: i % 3 === 1,
      });
    }
    if (t >= c.d && t < c.d + 1.3) {
      const q = (t - c.d) / 1.3;
      R(79, 60 - q * 16, 3, 3, "y");
      R(80, 61 - q * 16, 1, 1, "w");
    }
  });

  // sales chart
  R(120, 8, 1, 30, "k");
  R(120, 37, 34, 1, "k");
  CU.forEach((c, j) => {
    const bh = ease((T - c.st - c.d) / 0.8) * (5 + j * 5);
    if (bh > 0) {
      R(123 + j * 6, 37 - bh, 4, bh, "b");
      R(123 + j * 6, 37 - bh, 4, 1, "y");
    }
  });
  if (T > CU[4].st + CU[4].d + 0.8 && Math.floor(T * 2) % 2 === 0) {
    R(147, 9, 1, 1, "y");
    R(146, 10, 3, 1, "y");
    R(145, 11, 5, 1, "y");
  }
}

export default function SmallBusinessPixelArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return startPixelAnimationLoop(canvas, {
      period: PER,
      reducedTime: RT,
      draw: drawSmallBusiness,
    });
  }, []);

  return (
    <div className="w-full aspect-video overflow-hidden bg-[#EFECE6]">
      <canvas
        ref={canvasRef}
        width={160}
        height={90}
        role="img"
        aria-label="Pixel animation: a small shop opens, customers walk in and sales bars grow"
        className="w-full h-full block max-w-full"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}
