"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";

function CtaPixelBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    return startPixelAnimationLoop(canvas, {
      period: 12,
      reducedTime: 4,
      draw: (ctx, t) => {
        const W = 160;
        const H = 90;
        ctx.clearRect(0, 0, W, H);

        // Background subtle pixel dot matrix
        ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
        for (let gx = 4; gx < W; gx += 8) {
          for (let gy = 4; gy < H; gy += 8) {
            ctx.fillRect(gx, gy, 1, 1);
          }
        }

        // Stepped pixel skyline / rising launch bars along right & bottom edge
        const barHeights = [10, 16, 12, 22, 18, 28, 24, 36, 30, 44, 38, 52];
        barHeights.forEach((baseH, idx) => {
          const x = 64 + idx * 8;
          const wave = Math.sin(t * 2.2 + idx * 0.65) * 4;
          const h = Math.max(6, Math.round(baseH + wave));

          // Subtle pixel building body
          ctx.fillStyle = idx % 3 === 0 ? "rgba(37, 84, 232, 0.28)" : "rgba(255, 255, 255, 0.08)";
          ctx.fillRect(x, H - h, 6, h);

          // Glowing top pixel cap
          ctx.fillStyle = idx % 2 === 0 ? "#2554E8" : "#9DB4F5";
          ctx.fillRect(x, H - h, 6, 2);

          // Lit window pixels inside taller columns
          for (let wy = H - h + 5; wy < H - 4; wy += 6) {
            const lit = (Math.abs(Math.floor(t * 2)) + idx + wy) % 5 === 0;
            if (lit) {
              ctx.fillStyle = "#F2B134";
              ctx.fillRect(x + 2, wy, 2, 2);
            }
          }
        });

        // Ascending blue & gold pixel particles drifting upward
        for (let i = 0; i < 14; i++) {
          const px = 20 + ((i * 23) % 132);
          const py = H - ((t * (10 + (i % 4) * 3) + i * 19) % (H + 10));
          ctx.fillStyle = i % 3 === 0 ? "#F2B134" : i % 2 === 0 ? "#2554E8" : "#9DB4F5";
          ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
        }
      },
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={160}
      height={90}
      aria-hidden="true"
      style={{ imageRendering: "pixelated" }}
      className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
    />
  );
}

export default function CTASection() {
  return (
    <section className="relative z-10 w-full bg-[#EFECE6] text-[#151412] overflow-hidden border-t border-black/[0.08] py-20 sm:py-28 px-4 sm:px-8 lg:px-12 selection:bg-[#2554E8] selection:text-white">
      {/* Background Architectural Grid Lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 flex justify-between max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12"
      >
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="h-full border-r border-black/[0.06] first:border-l first:border-black/[0.06]"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="relative p-8 sm:p-14 lg:p-20 bg-[#151412] text-white border border-[#151412] overflow-hidden">
          {/* Pixel Corner Markers */}
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 w-3 h-3 bg-[#2554E8] z-20"
          />
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 w-3 h-3 bg-[#EFECE6] z-20"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-3 h-3 bg-[#EFECE6] z-20"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 w-3 h-3 bg-[#2554E8] z-20"
          />

          {/* Live Animated Pixel Skyline / Launch Backdrop */}
          <CtaPixelBackdrop />

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 bg-white" />
              <span>READY TO GROW?</span>
            </div>

            <h2 className="font-sans text-4xl sm:text-6xl lg:text-[72px] font-black tracking-tighter leading-[0.9] text-white uppercase mb-6">
              LET’S TURN YOUR BUSINESS IDEA INTO A{" "}
              <span className="text-[#9DB4F5]">DIGITAL POWERHOUSE.</span>
            </h2>

            <p className="font-sans text-base sm:text-xl text-white/75 font-normal leading-relaxed max-w-2xl mb-10">
              Partner with OneNexus to establish your branding, website design, AI workflow, and digital growth foundations. Serving clients across India.
            </p>

            <div className="flex items-center gap-4 flex-wrap">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#2554E8] hover:bg-white hover:text-[#151412] text-white font-mono text-xs uppercase tracking-widest font-bold transition-colors"
              >
                <span>START YOUR GROWTH JOURNEY</span>
                <ArrowUpRight size={16} />
              </Link>

              <a
                href="mailto:onenexus789@gmail.com"
                className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#1E1D1A] hover:bg-white hover:text-[#151412] text-white font-mono text-xs uppercase tracking-widest font-bold border border-white/20 transition-colors group"
              >
                <Mail size={15} className="text-[#9DB4F5] group-hover:text-[#2554E8]" />
                <span>onenexus789@gmail.com</span>
              </a>
            </div>

            {/* Crisp Pixel-Square Pillars */}
            <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs text-white/75">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="w-2 h-2 bg-[#2554E8] shrink-0" />
                <span>Tailored for Small Businesses &amp; Startups</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="w-2 h-2 bg-[#9DB4F5] shrink-0" />
                <span>Serving Clients Across India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="w-2 h-2 bg-[#F2B134] shrink-0" />
                <span>Direct Personal Attention</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
