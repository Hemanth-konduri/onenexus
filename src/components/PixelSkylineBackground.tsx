"use client";

import React, { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type Kind = "win" | "solid" | "thin" | "mast";

type BuildingType =
  | "spire"
  | "slant"
  | "deco"
  | "glass"
  | "twin"
  | "dome"
  | "pyramid"
  | "lowblock"
  | "notch"
  | "diamond"
  | "terrace";

interface Cell {
  c: number; // column in the building grid
  r: number; // row in the building grid (0 = top)
  kind: Kind;
  a: number; // base alpha
  rnd: number; // stable random 0..1 (used for the bottom dissolve)
}

interface Wave {
  active: boolean;
  y: number;
  speed: number; // px / second
  band: number; // wave thickness in px
  cooldown: number; // seconds until next wave
}

interface Building {
  x: number;
  w: number;
  h: number;
  layer: 0 | 1; // 0 = faint back row, 1 = solid front row
  cells: Cell[];
  wave: Wave;
}

interface Props {
  ink?: string;
  accent?: string;
}

/* ------------------------------------------------------------------ */
/*  Building catalogue                                                 */
/*  cols = width range (in cells), h = height factor, minRows = floor  */
/* ------------------------------------------------------------------ */

const SPECS: Record<
  BuildingType,
  { cols: [number, number]; h: [number, number]; minRows: number }
> = {
  spire: { cols: [6, 7], h: [0.85, 1], minRows: 12 },
  slant: { cols: [9, 11], h: [0.7, 0.9], minRows: 10 },
  deco: { cols: [10, 12], h: [0.8, 1], minRows: 14 },
  glass: { cols: [5, 6], h: [0.9, 1], minRows: 12 },
  twin: { cols: [11, 13], h: [0.65, 0.85], minRows: 14 },
  dome: { cols: [9, 11], h: [0.8, 0.95], minRows: 12 },
  pyramid: { cols: [8, 10], h: [0.8, 1], minRows: 14 },
  lowblock: { cols: [12, 15], h: [0.35, 0.55], minRows: 8 },
  notch: { cols: [10, 12], h: [0.7, 0.9], minRows: 14 },
  diamond: { cols: [9, 11], h: [0.75, 0.95], minRows: 12 },
  terrace: { cols: [10, 12], h: [0.6, 0.85], minRows: 12 },
};

const TYPE_ORDER = Object.keys(SPECS) as BuildingType[];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((x) => x + x)
          .join("")
      : h,
    16
  );
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/* ------------------------------------------------------------------ */
/*  Cell generators — one silhouette + window pattern per type         */
/* ------------------------------------------------------------------ */

function buildCells(
  type: BuildingType,
  cols: number,
  rows: number,
  rand: () => number
): Cell[] {
  const cells: Cell[] = [];

  const put = (c: number, r: number, kind: Kind, a = 1) => {
    if (c < 0 || c >= cols || r < 0 || r >= rows) return;
    cells.push({ c, r, kind, a, rnd: rand() });
  };
  // window with a few "lights off" for natural texture
  const win = (c: number, r: number, a = 1) =>
    put(c, r, "win", rand() < 0.12 ? a * 0.35 : a);
  // regular grid with a floor slab every N rows
  const grid = (c: number, r: number, every = 4) => {
    if (r % every === 0) put(c, r, "thin", 0.9);
    else win(c, r, 0.95);
  };

  switch (type) {
    /* Slender tower, stepped crown, antenna, vertical window strips */
    case "spire": {
      const mid = Math.floor(cols / 2);
      const mast = Math.min(6, Math.floor(rows * 0.18));
      for (let r = 0; r < mast; r++) put(mid, r, "mast");
      const crown = Math.max(3, Math.floor(rows * 0.12));
      for (let r = mast; r < rows; r++) {
        const k = r - mast;
        const inset =
          k < crown
            ? Math.floor(cols * 0.3)
            : k < crown * 2
            ? Math.floor(cols * 0.15)
            : 0;
        for (let c = inset; c < cols - inset; c++) {
          if (k === 0 || k === crown) put(c, r, "thin");
          else if (c % 2 === 0) win(c, r);
          else put(c, r, "solid", 0.5);
        }
      }
      break;
    }

    /* Sloped roof plane */
    case "slant": {
      const slope = Math.max(3, Math.floor(rows * 0.12));
      const flip = rand() < 0.5;
      for (let c = 0; c < cols; c++) {
        const cc = flip ? cols - 1 - c : c;
        const roof = Math.round((cc / (cols - 1)) * slope);
        for (let r = roof; r < rows; r++) {
          if (r === roof) put(c, r, "solid", 1);
          else grid(c, r);
        }
      }
      break;
    }

    /* Art-deco setbacks with a mast */
    case "deco": {
      const mast = 3;
      const mid = Math.floor(cols / 2);
      for (let r = 0; r < mast; r++) put(mid, r, "mast");
      const body = rows - mast;
      const t1 = Math.floor(body * 0.16);
      const t2 = Math.floor(body * 0.42);
      for (let r = mast; r < rows; r++) {
        const k = r - mast;
        const inset =
          k < t1 ? Math.floor(cols * 0.3) : k < t2 ? Math.floor(cols * 0.15) : 0;
        for (let c = inset; c < cols - inset; c++) {
          if (k === 0 || k === t1 || k === t2) put(c, r, "thin", 1);
          else if (c % 3 === 2) put(c, r, "solid", 0.55);
          else win(c, r);
        }
      }
      break;
    }

    /* Narrow glass slab with rooftop plant room */
    case "glass": {
      const m = Math.floor(cols / 2);
      for (let r = 0; r < 2; r++) {
        put(m - 1, r, "solid", 0.9);
        put(m, r, "solid", 0.9);
      }
      for (let r = 2; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if ((r - 2) % 6 === 0) put(c, r, "thin", 0.95);
          else win(c, r, r % 2 ? 0.95 : 0.7);
        }
      }
      break;
    }

    /* Two towers joined by a sky bridge, right one shorter */
    case "twin": {
      const gap = Math.max(1, Math.floor(cols * 0.18));
      const tw = Math.floor((cols - gap) / 2);
      const rStart = Math.floor(rows * 0.2);
      const rightC = cols - tw;
      const bridge = Math.floor(rows * 0.5);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < tw; c++) {
          if (r === 0) put(c, r, "solid", 1);
          else grid(c, r);
        }
        if (r >= rStart) {
          for (let c = rightC; c < cols; c++) {
            if (r === rStart) put(c, r, "solid", 0.9);
            else grid(c, r);
          }
        }
      }
      for (let r = bridge; r < bridge + 2; r++)
        for (let c = tw; c < rightC; c++) put(c, r, "solid", 0.85);
      break;
    }

    /* Rounded dome crown over a banded cylinder */
    case "dome": {
      const domeRows = Math.max(3, Math.floor(cols * 0.5));
      const mid = cols / 2;
      const inDome = (c: number, r: number) => {
        if (r < 0 || r >= domeRows) return false;
        const nx = (c + 0.5 - mid) / mid;
        const ny = (domeRows - r - 0.5) / domeRows;
        return nx * nx + ny * ny <= 1;
      };
      for (let r = 0; r < domeRows; r++)
        for (let c = 0; c < cols; c++)
          if (inDome(c, r)) put(c, r, inDome(c, r - 1) ? "win" : "solid", 0.95);
      for (let r = domeRows; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          if ((r - domeRows) % 3 === 0) put(c, r, "solid", 0.55);
          else win(c, r);
        }
      break;
    }

    /* Stepped pyramid crown */
    case "pyramid": {
      const mast = 3;
      const mid = Math.floor(cols / 2);
      for (let r = 0; r < mast; r++) put(mid, r, "mast");
      const steps = Math.max(2, Math.floor(cols / 2));
      const pyr = steps * 2;
      for (let r = mast; r < rows; r++) {
        const k = r - mast;
        if (k < pyr) {
          const inset = Math.max(0, steps - 1 - Math.floor(k / 2));
          for (let c = inset; c < cols - inset; c++)
            put(c, r, k % 2 === 0 ? "thin" : "win", k % 2 === 0 ? 1 : 0.95);
        } else {
          for (let c = 0; c < cols; c++) grid(c, r, 5);
        }
      }
      break;
    }

    /* Wide low block, ribbon windows, rooftop water tank */
    case "lowblock": {
      const tank = cols - 4;
      for (let r = 0; r < 2; r++) {
        put(tank, r, "solid", 0.9);
        put(tank + 1, r, "solid", 0.9);
      }
      for (let c = 0; c < cols; c++) put(c, 2, "thin", 1);
      for (let r = 3; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          if ((r - 3) % 3 === 2) put(c, r, "solid", 0.5);
          else win(c, r);
        }
      break;
    }

    /* Tower with a sky-window cut through it */
    case "notch": {
      const h0 = Math.floor(cols * 0.36);
      const h1 = Math.ceil(cols * 0.64) - 1;
      const r0 = Math.floor(rows * 0.2);
      const r1 = Math.floor(rows * 0.38);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const inHole = c >= h0 && c <= h1 && r >= r0 && r <= r1;
          if (inHole) continue;
          const nearHole =
            r >= r0 && r <= r1 && (c === h0 - 1 || c === h1 + 1);
          if (r === 0) put(c, r, "thin", 1);
          else if (nearHole || (r === r1 + 1 && c >= h0 && c <= h1))
            put(c, r, "solid", 0.9);
          else grid(c, r);
        }
      }
      break;
    }

    /* Faceted, chamfered top with two-tone faces */
    case "diamond": {
      const chamfer = Math.max(3, Math.floor(cols * 0.45));
      for (let c = 0; c < cols; c++) {
        const off = Math.max(0, chamfer - Math.min(c, cols - 1 - c));
        const a = c < cols / 2 ? 1 : 0.78;
        for (let r = off; r < rows; r++) {
          if (r === off) put(c, r, "solid", a);
          else if (r % 5 === 0) put(c, r, "thin", a);
          else win(c, r, a);
        }
      }
      break;
    }

    /* Cascading sky terraces on the right */
    case "terrace": {
      const s1 = Math.floor(rows * 0.25);
      const s2 = Math.floor(rows * 0.5);
      for (let r = 0; r < rows; r++) {
        const k = r / rows;
        const inset =
          k < 0.25 ? Math.floor(cols * 0.45) : k < 0.5 ? Math.floor(cols * 0.22) : 0;
        const first = r === 0 || r === s1 || r === s2;
        for (let c = 0; c < cols - inset; c++) {
          if (first) put(c, r, "thin", 1);
          else if (c === 0) put(c, r, "solid", 0.9);
          else win(c, r);
        }
      }
      break;
    }
  }

  return cells;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function PixelSkylineBackground({
  ink = "#151412",
  accent = "#2554E8",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const inkRGB = hexToRgb(ink);
    const accRGB = hexToRgb(accent);
    const inkCss = `rgb(${inkRGB.join(",")})`;

    let width = 0;
    let height = 0;
    let cw = 7; // cell width
    let rh = 8; // cell height
    let buildings: Building[] = [];
    let raf = 0;
    let last = 0;

    /* Max skyline height (ratio of canvas) by horizontal position.
       Low in the middle (behind headline, copy and buttons),
       tall at the edges — the skyline frames the content. */
    const cap = (xn: number) => {
      const t = Math.abs(xn - 0.5) * 2;
      return 0.2 + 0.7 * Math.pow(t, 1.5);
    };

    const makeBuilding = (
      type: BuildingType,
      x: number,
      hr: number,
      layer: 0 | 1,
      idx: number,
      rand: () => number
    ): Building => {
      const spec = SPECS[type];
      const cols =
        spec.cols[0] + Math.floor(rand() * (spec.cols[1] - spec.cols[0] + 1));
      const target = height * hr * (spec.h[0] + rand() * (spec.h[1] - spec.h[0]));
      const maxRows = Math.floor(height / rh) - 1;
      const rows = Math.min(maxRows, Math.max(spec.minRows, Math.round(target / rh)));
      return {
        x,
        w: cols * cw,
        h: rows * rh,
        layer,
        cells: buildCells(type, cols, rows, rand),
        wave: {
          active: false,
          y: 0,
          speed: 120 + rand() * 50,
          band: rh * 5,
          cooldown: 0.5 + (idx % 5) * 0.9 + rand() * 1.5,
        },
      };
    };

    const generate = () => {
      const rand = mulberry32(20240617); // fixed seed = stable layout on resize
      const mobile = width < 768;
      cw = mobile ? 6 : 7;
      rh = mobile ? 7 : 8;

      const back: Building[] = [];
      const front: Building[] = [];

      // Back row: faint, overlapping, slightly taller for depth
      let x = -30;
      let i = 0;
      while (x < width + 20) {
        const type = TYPE_ORDER[(i * 5 + 2) % TYPE_ORDER.length];
        const xn = clamp((x + 55) / width, 0, 1);
        const hr = Math.min(0.95, cap(xn) + 0.12);
        const b = makeBuilding(type, x, hr, 0, i, rand);
        back.push(b);
        x += b.w * 0.75 + rand() * 24;
        i++;
      }

      // Front row: solid, side by side with small gaps
      x = -12;
      i = 0;
      while (x < width + 10) {
        const type = TYPE_ORDER[(i * 3) % TYPE_ORDER.length];
        const xn = clamp((x + 55) / width, 0, 1);
        const b = makeBuilding(type, x, cap(xn), 1, i + 3, rand);
        front.push(b);
        x += b.w + (rand() < 0.35 ? 0 : cw * (1 + Math.floor(rand() * 2)));
        i++;
      }

      buildings = [...back, ...front];
    };

    const draw = (dt: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      let active = 0;
      for (const b of buildings) if (b.wave.active) active++;

      let lastStyle = "";

      for (const b of buildings) {
        const w = b.wave;

        if (animate) {
          if (!w.active) {
            w.cooldown -= dt;
            if (w.cooldown <= 0 && active < 2) {
              w.active = true;
              w.y = b.h + w.band;
              active++;
            }
          } else {
            w.y -= w.speed * dt;
            if (w.y < -w.band) {
              w.active = false;
              w.cooldown = 3 + Math.random() * 4;
              w.speed = 120 + Math.random() * 50;
            }
          }
        }

        const top = Math.floor(height - b.h);
        const bx = Math.floor(b.x);
        const layerA = b.layer === 1 ? 1 : 0.22;
        const half = w.band / 2;

        for (const cell of b.cells) {
          const py = cell.r * rh;

          // Bottom dissolve: cells thin out and fade near the base
          const distFromBottom = height - (top + py);
          const f = smooth(clamp(distFromBottom / (height * 0.3), 0, 1));
          if (cell.rnd > 0.22 + 0.78 * f) continue;

          let a = cell.a * layerA * (0.3 + 0.7 * f);
          let style = inkCss;

          if (w.active) {
            const d = Math.abs(py + rh / 2 - w.y);
            if (d < half) {
              const wi = Math.cos((d / half) * (Math.PI / 2));
              style = `rgb(${Math.round(
                inkRGB[0] + (accRGB[0] - inkRGB[0]) * wi
              )},${Math.round(
                inkRGB[1] + (accRGB[1] - inkRGB[1]) * wi
              )},${Math.round(inkRGB[2] + (accRGB[2] - inkRGB[2]) * wi)})`;
              a = Math.min(1, a + wi * 0.45 * (b.layer === 1 ? 1 : 0.5));
            }
          }

          if (style !== lastStyle) {
            ctx.fillStyle = style;
            lastStyle = style;
          }
          ctx.globalAlpha = a;

          const x = bx + cell.c * cw;
          const y = top + py;

          switch (cell.kind) {
            case "win":
              ctx.fillRect(x + 1, y + 1, cw - 3, rh - 3);
              break;
            case "solid":
              ctx.fillRect(x, y, cw - 1, rh - 1);
              break;
            case "thin":
              ctx.fillRect(x, y + rh - 3, cw - 1, 2);
              break;
            case "mast":
              ctx.fillRect(x + Math.floor(cw / 2) - 1, y, 2, rh);
              break;
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = parent?.clientWidth || window.innerWidth;
      const nextH = parent?.clientHeight || 520;
      if (nextW === width && nextH === height) return;

      width = nextW;
      height = nextH;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      generate();
      if (reduceMotion) draw(0, false);
    };

    const loop = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016;
      last = t;
      draw(dt, true);
      raf = requestAnimationFrame(loop);
    };

    setup();
    if (!reduceMotion) raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => setup());
    if (parent) ro.observe(parent);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [ink, accent]);

  return (
    <div
      aria-hidden="true"
      className="absolute bottom-0 left-0 right-0 w-full h-[400px] sm:h-[480px] lg:h-[560px] pointer-events-none z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}