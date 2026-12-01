import { useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";

// 5x7 crisp pixel font bitmaps for '4' and '0'
const DIGIT_4 = [
  "10010",
  "10010",
  "10010",
  "11111",
  "00010",
  "00010",
  "00010",
];

const DIGIT_0 = [
  "01110",
  "10001",
  "10011",
  "10101",
  "11001",
  "10001",
  "01110",
];

const QUICK_ROUTES = [
  { code: "01", name: "HOME", desc: "Back to landing showcase", href: "/" },
  {
    code: "02",
    name: "SERVICES",
    desc: "Explore all 06 specialist divisions",
    href: "/services",
  },
  { code: "03", name: "FAQ", desc: "Scope, pricing & India coverage", href: "/faq" },
  {
    code: "04",
    name: "CONTACT BRIEF",
    desc: "Step-by-step project enquiry",
    href: "/contact",
  },
] as const;

function Pixel404Display() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    return startPixelAnimationLoop(canvas, {
      period: 8,
      reducedTime: 2.5,
      draw: (ctx, t) => {
        const W = 132;
        const H = 56;
        ctx.clearRect(0, 0, W, H);

        // Faint dot matrix blueprint grid
        ctx.fillStyle = "rgba(21, 20, 18, 0.08)";
        for (let gx = 4; gx < W; gx += 6) {
          for (let gy = 4; gy < H; gy += 6) {
            ctx.fillRect(gx, gy, 1, 1);
          }
        }

        const block = 4;
        const gap = 1;
        const stride = block + gap; // 5px per pixel cell

        const drawDigit = (
          bitmap: string[],
          startX: number,
          startY: number,
          accentColor: string,
          jitterPhase: number
        ) => {
          bitmap.forEach((row, rIdx) => {
            [...row].forEach((cell, cIdx) => {
              if (cell !== "1") return;

              // Subtle single displaced brick on upper corner for 'missing signal' motif
              const isDetachedBrick = rIdx === 0 && cIdx === 3;
              const offsetY = isDetachedBrick
                ? Math.round(Math.sin(t * 2.4 + jitterPhase) * 3) - 2
                : 0;

              ctx.fillStyle = isDetachedBrick
                ? accentColor
                : (rIdx + cIdx) % 4 === 0
                  ? "#2554E8"
                  : "#151412";

              ctx.fillRect(
                startX + cIdx * stride,
                startY + rIdx * stride + offsetY,
                block,
                block
              );
            });
          });
        };

        // Center three 5x7 digits cleanly: total width ~ 25+8+25+8+25 = 91 -> startX = 20
        drawDigit(DIGIT_4, 20, 10, "#2554E8", 0);
        drawDigit(DIGIT_0, 53, 10, "#F2B134", 1.7);
        drawDigit(DIGIT_4, 86, 10, "#2554E8", 3.4);

        // Moving pixel cursor dot scanning baseline
        const scanX = 16 + Math.round(((t % 4) / 4) * 96);
        ctx.fillStyle = "#2554E8";
        ctx.fillRect(scanX, 49, 6, 2);
      },
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={132}
      height={56}
      aria-label="404 Error Pixel Graphic"
      style={{ imageRendering: "pixelated" }}
      className="w-full max-w-[420px] h-auto block"
    />
  );
}

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>404 — Page Not Found | OneNexus</title>
        <meta
          name="description"
          content="The requested OneNexus page could not be found. Return home or jump directly to Services, FAQ, or Contact."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/onenexus-logo-bckgr.png" />
      </Head>

      <CustomCursor />

      <div className="min-h-screen bg-[#EFECE6] text-[#151412] selection:bg-[#2554E8] selection:text-white font-sans relative overflow-x-hidden flex flex-col justify-between pt-20">
        <Navbar />

        {/* Architectural Vertical Hairlines */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 flex justify-between max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12"
        >
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="h-full border-r border-[#151412]/[0.05] first:border-l first:border-[#151412]/[0.05]"
            />
          ))}
        </div>

        <main className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-24">
          {/* Masthead Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#151412]/12 mb-12">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#2554E8]" />
              <span className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase font-bold text-[#151412]">
                ERROR 404 // ROUTE NOT FOUND
              </span>
            </div>
            <span className="font-mono text-xs sm:text-sm text-[#2554E8] tracking-widest uppercase font-bold">
              [ ONENEXUS NAVIGATION ]
            </span>
          </div>

          {/* Pixel Art & Editorial Split Box */}
          <div className="relative bg-[#F4F0EA] border border-[#151412] p-8 sm:p-12 lg:p-14 mb-12">
            <span
              aria-hidden="true"
              className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-[#2554E8]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#151412]"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <div className="p-6 sm:p-8 bg-[#EFECE6] border border-[#151412]/20 flex items-center justify-center">
                  <Pixel404Display />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block">
                  UNMAPPED DESTINATION
                </span>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black tracking-tighter uppercase leading-[0.92] text-[#151412]">
                  Page Not Found.{" "}
                  <span className="text-[#2554E8] block">
                    Back To Solid Ground.
                  </span>
                </h1>

                <p className="font-sans text-sm sm:text-base text-[#282D3B] leading-relaxed max-w-lg">
                  The URL you tried to open may have moved, expired, or was mistyped.
                  Return to the homepage or jump directly to any OneNexus division below.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors group"
                  >
                    <ArrowLeft size={14} />
                    <span>RETURN TO HOME</span>
                  </Link>

                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-6 py-4 bg-[#EFECE6] border border-[#151412]/25 hover:border-[#2554E8] hover:text-[#2554E8] text-[#151412] font-mono text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    <span>VIEW SERVICES</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Quick Route Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#151412] border border-[#151412]">
            {QUICK_ROUTES.map((route) => (
              <Link
                key={route.code}
                href={route.href}
                className="bg-[#EFECE6] hover:bg-[#E4DFD5] p-6 sm:p-7 flex flex-col justify-between transition-colors group"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-extrabold text-[#2554E8]">
                    {route.code}
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-[#151412]/40 group-hover:text-[#2554E8] group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <div>
                  <h2 className="font-sans font-black text-xl uppercase tracking-tight text-[#151412] group-hover:text-[#2554E8] transition-colors mb-1">
                    {route.name}
                  </h2>
                  <p className="font-sans text-xs text-[#282D3B]">{route.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
