"use client";

import { useEffect, useRef } from "react";
import type { ServiceCategory } from "@/data/servicesCatalog";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";

interface ServicePixelIconProps {
  name: ServiceCategory["iconName"];
  size?: number;
  className?: string;
}

const P: Record<string, string> = {
  k: "#151412",
  n: "#282D3B",
  b: "#2554E8",
  l: "#9DB4F5",
  c: "#EFECE6",
  g: "#DDD7CA",
  y: "#F2B134",
  r: "#E5604D",
  w: "#FFFFFF",
};

const PER = 6;
const RT = 2.2;

function drawServicePixelSprite(
  ctx: CanvasRenderingContext2D,
  t: number,
  name: ServiceCategory["iconName"]
) {
  const R = (a: number, b: number, w: number, h: number, c: string) => {
    ctx.fillStyle = P[c] || c;
    ctx.fillRect(
      Math.round(a),
      Math.round(b),
      Math.max(1, Math.round(w)),
      Math.max(1, Math.round(h))
    );
  };

  ctx.clearRect(0, 0, 24, 24);

  const pulse = Math.floor(t * 2) % 2 === 0;
  const wave = Math.sin(t * ((Math.PI * 2) / PER));

  switch (name) {
    case "Scale": {
      // Legal: Pixel Balance Scale + Seal
      const tilt = Math.round(wave); // -1, 0, +1
      // Center pillar & base
      R(11, 4, 2, 14, "k");
      R(7, 18, 10, 2, "k");
      R(9, 17, 6, 1, "n");
      R(11, 3, 2, 1, "b");
      // Crossbar
      R(4, 6, 16, 1, "k");
      // Left pan
      const ly = 11 + tilt;
      R(4, 7, 1, ly - 7, "n");
      R(7, 7, 1, ly - 7, "n");
      R(3, ly, 6, 2, "b");
      R(4, ly - 1, 4, 1, pulse ? "y" : "l");
      // Right pan
      const ry = 11 - tilt;
      R(16, 7, 1, ry - 7, "n");
      R(19, 7, 1, ry - 7, "n");
      R(15, ry, 6, 2, "b");
      R(16, ry - 1, 4, 1, !pulse ? "y" : "l");
      break;
    }

    case "Sparkles": {
      // Branding: Pixel Diamond Mark + Orbiting Spark Pixels
      R(9, 5, 6, 1, "k");
      R(7, 6, 10, 1, "k");
      R(5, 7, 14, 3, "b");
      R(6, 7, 4, 2, "l");
      R(11, 7, 2, 2, "w");
      R(6, 10, 12, 2, "b");
      R(7, 12, 10, 2, "n");
      R(9, 14, 6, 2, "n");
      R(11, 16, 2, 2, "k");
      // Sparkling corner pixels
      R(3, 4, 2, 2, pulse ? "y" : "l");
      R(19, 14, 2, 2, pulse ? "l" : "y");
      R(18, 3, 1, 3, "b");
      R(17, 4, 3, 1, "b");
      if (pulse) {
        R(4, 17, 2, 1, "r");
        R(5, 16, 1, 3, "r");
      }
      break;
    }

    case "PenTool": {
      // Designing: Pixel Pen Nib + Swatch Grid
      // Top-left color swatches
      R(3, 3, 3, 3, "b");
      R(7, 3, 3, 3, "y");
      R(11, 3, 3, 3, "r");
      // Pixel nib angled / vertical
      R(10, 8, 4, 2, "n");
      R(9, 10, 6, 3, "b");
      R(8, 13, 8, 3, "b");
      R(11, 11, 2, 4, "w");
      R(10, 16, 4, 3, "k");
      R(11, 19, 2, 2, "y");
      // Animated ink pixel trail
      const dotX = 4 + Math.floor((t * 3) % 6);
      R(dotX, 20, 2, 2, "b");
      R(dotX + 3, 20, 1, 1, "l");
      break;
    }

    case "Share2": {
      // Social Media: Broadcast Tower + Signal Waves
      // Tower
      R(11, 6, 2, 2, "y");
      R(10, 8, 4, 2, "b");
      R(11, 10, 2, 9, "k");
      R(9, 15, 6, 1, "n");
      R(8, 19, 8, 2, "k");
      // Expanding signal arcs left & right
      const phase = Math.floor(t * 2.5) % 3;
      if (phase >= 0) {
        R(7, 6, 1, 4, "b");
        R(16, 6, 1, 4, "b");
      }
      if (phase >= 1) {
        R(5, 5, 1, 6, "l");
        R(18, 5, 1, 6, "l");
      }
      if (phase >= 2) {
        R(3, 4, 1, 8, "b");
        R(20, 4, 1, 8, "b");
      }
      break;
    }

    case "Globe": {
      // Website Development: Pixel Browser Window Assembling Blocks
      // Window frame
      R(3, 4, 18, 16, "k");
      R(4, 5, 16, 2, "n");
      R(4, 7, 16, 12, "w");
      // Traffic lights
      R(5, 5, 1, 1, "r");
      R(7, 5, 1, 1, "y");
      R(9, 5, 1, 1, "l");
      // Hero bar + animated blocks
      R(5, 9, 14, 2, "b");
      R(5, 12, 8, 5, "l");
      R(14, 12, 5, 2, "y");
      R(14, 15, 5, 2, "g");
      // Moving pixel cursor
      const cx = 7 + Math.round((wave + 1) * 4);
      const cy = pulse ? 13 : 14;
      R(cx, cy, 2, 2, "k");
      R(cx + 1, cy + 1, 2, 2, "b");
      break;
    }

    case "Bot": {
      // AI Services: Pixel Bot Core + Blinking Eyes + Antenna
      // Antenna
      R(11, 3, 2, 2, "b");
      R(11, 2, 2, 1, pulse ? "y" : "r");
      // Head frame
      R(5, 5, 14, 12, "k");
      R(6, 6, 12, 10, "n");
      // Visor
      R(7, 8, 10, 4, "b");
      // Animated eyes
      if (Math.floor(t * 2) % 5 === 0) {
        R(8, 10, 2, 1, "w");
        R(14, 10, 2, 1, "w");
      } else {
        R(8, 9, 2, 2, "w");
        R(14, 9, 2, 2, "w");
      }
      // Mouth data bar
      R(9, 13, 6, 1, "l");
      R(9 + (Math.floor(t * 4) % 5), 13, 2, 1, "y");
      // Side ears & base
      R(3, 9, 2, 4, "b");
      R(19, 9, 2, 4, "b");
      R(8, 17, 8, 3, "k");
      R(9, 18, 6, 1, "l");
      break;
    }
  }
}

export default function ServicePixelIcon({
  name,
  size = 28,
  className = "",
}: ServicePixelIconProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return startPixelAnimationLoop(canvas, {
      period: PER,
      reducedTime: RT,
      draw: (ctx, t) => drawServicePixelSprite(ctx, t, name),
    });
  }, [name]);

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
