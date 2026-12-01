"use client";

import { useEffect, useRef } from "react";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";

const P: Record<string, string> = {
  k: "#151412",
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

const F: Record<string, string> = {
  A: "010101111101101",
  B: "110101110101110",
  C: "011100100100011",
  D: "110101101101110",
  E: "111100111100111",
  H: "101101111101101",
  I: "111010010010111",
  L: "100100100100111",
  N: "101111111101101",
  R: "110101110101101",
  U: "101101101101111",
};

const G = 76;
const PER = 14;
const RT = 13;
const LOGO = ["1001", "1101", "1011", "1001"];
const cells: Array<[number, number]> = [];
LOGO.forEach((r, j) => [...r].forEach((v, i) => v === "1" && cells.push([i, j])));

const stages = [
  { n: "IDEA", cx: 17, t: 0.3 },
  { n: "BRAND", cx: 59, t: 2.8 },
  { n: "BUILD", cx: 107, t: 5.8 },
  { n: "LAUNCH", cx: 146, t: 9.2 },
];
const kt = [0, 2.8, 5.8, 9.2, 12];
const kx = [17, 59, 107, 146, 146];

const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));

function drawAspiringEntrepreneur(x: CanvasRenderingContext2D, T: number) {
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
    o: { h?: string; d: string; bun?: boolean; up?: boolean }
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
      "..k.k.",
    ];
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

  const el = (tNow: number, t0: number, a: number, b: number, w: number, h: number, c: string) => {
    const e = ease((tNow - t0) / 0.4);
    if (e > 0) R(a, b, w * e, h, c);
  };

  x.clearRect(0, 0, 160, 90);

  // twinkling stars
  (
    [
      [100, 8],
      [122, 14],
      [150, 6],
      [84, 16],
      [136, 24],
    ] as const
  ).forEach(([a, b], i) => {
    if (Math.floor(T * 2 + i) % 3) R(a, b, 1, 1, "k");
  });

  // 1 — IDEA: person and a bulb that flickers on
  fig(14, G - 12, { d: "#2554E8" });
  const lit = T > 1.2 || (T > 0.5 && Math.floor(T * 10) % 2 === 0);
  spr([".yyy.", "yyyyy", "yyyyy", "yyyyy", ".yyy.", ".kkk.", "..k.."], 15, G - 27, {
    y: lit ? P.y : P.g,
    k: P.k,
  });
  if (lit) {
    R(17, G - 35, 1, 3, "y");
    R(10, G - 24, 3, 1, "y");
    R(22, G - 24, 3, 1, "y");
    R(11, G - 31, 2, 1, "y");
    R(22, G - 31, 2, 1, "y");
  }

  // 2 — BRAND: board where a logo gets drawn
  if (T > 2.8) {
    R(44, 28, 30, 28, "k");
    R(45, 29, 28, 26, "w");
    R(52, 56, 2, G - 56, "k");
    R(66, 56, 2, G - 56, "k");
    const n = Math.floor(Math.min(1, (T - 3) / 1.6) * cells.length);
    cells.slice(0, n).forEach(([i, j]) => R(53 + i * 3, 33 + j * 3, 3, 3, "b"));
    el(T, 4.6, 48, 48, 22, 1, "g");
    el(T, 4.9, 48, 51, 14, 1, "g");
    if (T > 5.4) {
      R(59, 53, 3, 2, "b");
      R(63, 53, 3, 2, "y");
      R(67, 53, 3, 2, "r");
    }
  }

  // 3 — BUILD: website assembles block by block
  if (T > 5.8) {
    R(82, 26, 50, 36, "k");
    R(83, 29, 48, 32, "w");
    R(84, 27, 1, 1, "r");
    R(86, 27, 1, 1, "y");
    R(88, 27, 1, 1, "l");
    el(T, 6, 85, 31, 44, 3, "b");
    el(T, 6.6, 85, 36, 26, 10, "l");
    el(T, 7, 87, 38, 16, 1, "n");
    el(T, 7.2, 87, 41, 10, 1, "n");
    el(T, 7.2, 113, 36, 16, 10, "y");
    for (let i = 0; i < 3; i++) el(T, 7.8 + i * 0.3, 85 + i * 15, 48, 13, 8, "g");
    el(T, 8.5, 87, 44, 8, 2, "b");
    if (T > 6 && T < 9.2) {
      const cx = 90 + ((T * 8) % 34);
      const cy = 34 + Math.sin(T * 3) * 8;
      R(cx, cy, 1, 4, "k");
      R(cx + 1, cy + 1, 1, 3, "k");
      R(cx + 2, cy + 2, 1, 2, "k");
    }
  }

  // ground + progress line
  R(0, G, 160, 1, "g");
  let s = 0;
  while (s < 3 && T > kt[s + 1]) s++;
  const xp =
    kx[s] +
    (kx[s + 1] - kx[s]) * Math.min(1, Math.max(0, (T - kt[s]) / (kt[s + 1] - kt[s])));
  R(0, G, xp, 2, "b");
  R(xp - 1, G - 1, 3, 4, "y");

  // labels light up as each stage starts
  stages.forEach((st) =>
    txt(st.n, st.cx - Math.floor((st.n.length * 4 - 1) / 2), G + 6, T >= st.t ? "k" : "g")
  );

  // 4 — LAUNCH: rocket shakes, then flies up and away
  if (T > 9.2) {
    const q = Math.max(0, (T - 10.2) / 3.6);
    const rx = 146 + q * 8 + (q === 0 ? (Math.floor(T * 20) % 2 ? 1 : -1) : 0);
    const ry = G - 9 - q * q * 95;
    for (let j = 1; j < 12; j++) {
      const qq = Math.max(0, q - j * 0.012);
      R(rx + 2 + (j % 2 ? 1 : 0), G - 9 - qq * qq * 95 + 10, 1, 1, j % 2 ? "y" : "g");
    }
    spr(["..n..", ".nnn.", ".nln.", ".nnn.", ".nnn.", "nnnnn", "b.n.b", "b...b"], rx, ry, {
      n: P.n,
      l: P.l,
      b: P.b,
    });
    R(rx + 1, ry + 8, 3, 2 + (Math.floor(T * 20) % 3), "y");
    R(rx + 2, ry + 8, 1, 2, "r");
    if (q === 0) {
      for (let i = 0; i < 4; i++) {
        R(142 + i * 4 + Math.sin(T * 4 + i) * 2, G - 3 - ((T * 6 + i * 3) % 6), 2, 2, "g");
      }
    }
  }
}

export default function AspiringEntrepreneurPixelArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return startPixelAnimationLoop(canvas, {
      period: PER,
      reducedTime: RT,
      draw: drawAspiringEntrepreneur,
    });
  }, []);

  return (
    <div className="w-full aspect-video overflow-hidden bg-[#EFECE6]">
      <canvas
        ref={canvasRef}
        width={160}
        height={90}
        role="img"
        aria-label="Pixel animation: an idea becomes a brand, then a website, then a rocket launch"
        className="w-full h-full block max-w-full"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}
