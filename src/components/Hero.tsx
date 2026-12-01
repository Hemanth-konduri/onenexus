import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import PixelSkylineBackground from "@/components/PixelSkylineBackground";

interface InteractiveHeroWordProps {
  word: string;
  isPrimaryBlue?: boolean;
  className?: string;
}

const InteractiveHeroWord: React.FC<InteractiveHeroWordProps> = ({
  word,
  isPrimaryBlue = false,
  className = "",
}) => {
  const wordRef = useRef<HTMLHeadingElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  // Distance-based magnetic physics & wave on cursor movement over word
  const handleMouseMove = (e: React.MouseEvent<HTMLHeadingElement>) => {
    if (!wordRef.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = wordRef.current.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // 1. Subtle magnetic pull of the entire word towards cursor
    const wordCenterX = rect.left + rect.width / 2;
    const wordCenterY = rect.top + rect.height / 2;
    const deltaX = (mouseX - wordCenterX) / (rect.width / 2);
    const deltaY = (mouseY - wordCenterY) / (rect.height / 2);

    gsap.to(wordRef.current, {
      x: deltaX * 14,
      y: deltaY * 8,
      rotationZ: deltaX * 1.2,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });

    // 2. Individual letter dynamic wave based on cursor distance
    lettersRef.current.forEach((letter) => {
      if (!letter) return;
      const lRect = letter.getBoundingClientRect();
      const lCenterX = lRect.left + lRect.width / 2;
      const lCenterY = lRect.top + lRect.height / 2;
      const dist = Math.hypot(mouseX - lCenterX, mouseY - lCenterY);
      const radius = 110; // influence radius in px

      if (dist < radius) {
        // Smooth cosine falloff for organic wave feeling
        const factor = Math.cos((dist / radius) * (Math.PI / 2));
        const lift = -28 * factor;
        const scale = 1 + 0.22 * factor;
        const rotate = ((mouseX - lCenterX) / radius) * -14 * factor;

        gsap.to(letter, {
          y: lift,
          scale: scale,
          rotation: rotate,
          color: isPrimaryBlue ? "#111827" : "#2554E8",
          textShadow: isPrimaryBlue
            ? "0 10px 24px rgba(17, 24, 39, 0.25)"
            : "0 10px 24px rgba(37, 84, 232, 0.45)",
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        // Outside influence radius: smoothly settle back
        gsap.to(letter, {
          y: 0,
          scale: 1,
          rotation: 0,
          color: isPrimaryBlue ? "#2554E8" : "#111827",
          textShadow: "none",
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });
  };

  // Elastic physics return when cursor exits the word
  const handleMouseLeave = () => {
    if (!wordRef.current) return;

    gsap.to(wordRef.current, {
      x: 0,
      y: 0,
      rotationZ: 0,
      duration: 0.8,
      ease: "elastic.out(1.2, 0.4)",
      overwrite: "auto",
    });

    lettersRef.current.forEach((letter) => {
      if (!letter) return;
      gsap.to(letter, {
        y: 0,
        scale: 1,
        rotation: 0,
        color: isPrimaryBlue ? "#2554E8" : "#111827",
        textShadow: "none",
        duration: 0.7,
        ease: "elastic.out(1.2, 0.4)",
        overwrite: "auto",
      });
    });
  };

  // Kinetic shockwave ripple on click / tap
  const handleClick = (e: React.MouseEvent<HTMLHeadingElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const validLetters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    if (validLetters.length === 0) return;

    // Detect closest letter to click point for outward ripple origin
    const clickX = e.clientX;
    let closestIdx = 0;
    let minDist = Infinity;
    validLetters.forEach((letter, i) => {
      const lRect = letter.getBoundingClientRect();
      const dist = Math.abs(clickX - (lRect.left + lRect.width / 2));
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    });

    gsap.timeline()
      .to(validLetters, {
        y: -36,
        scale: 1.28,
        rotation: (i) => (i < closestIdx ? -10 : i > closestIdx ? 10 : 0),
        color: isPrimaryBlue ? "#111827" : "#2554E8",
        duration: 0.16,
        ease: "power3.out",
        stagger: {
          each: 0.035,
          from: closestIdx,
        },
      })
      .to(validLetters, {
        y: 0,
        scale: 1,
        rotation: 0,
        color: isPrimaryBlue ? "#2554E8" : "#111827",
        duration: 0.65,
        ease: "elastic.out(1.4, 0.35)",
        stagger: {
          each: 0.035,
          from: closestIdx,
        },
      });
  };

  const characters = Array.from(word);

  return (
    <h1
      ref={wordRef}
      aria-label={word}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`hero-word font-sans font-black text-5xl sm:text-7xl lg:text-[112px] xl:text-[142px] tracking-tighter leading-[0.88] uppercase cursor-pointer select-none inline-block ${
        isPrimaryBlue ? "text-[#2554E8]" : "text-[#111827]"
      } ${className}`}
    >
      {characters.map((char, index) => (
        <span
          key={index}
          ref={(el) => {
            lettersRef.current[index] = el;
          }}
          aria-hidden="true"
          className="hero-letter inline-block will-change-transform transform-gpu"
        >
          {char}
        </span>
      ))}
    </h1>
  );
};

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Parallax row refs for horizontal scroll
  const uniteScrollRef = useRef<HTMLDivElement>(null);
  const innovateScrollRef = useRef<HTMLDivElement>(null);
  const dominateScrollRef = useRef<HTMLDivElement>(null);

  // Parallax wrapper refs for mouse tracking
  const uniteMouseRef = useRef<HTMLDivElement>(null);
  const innovateMouseRef = useRef<HTMLDivElement>(null);
  const dominateMouseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // 1. Initial Page Load Reveal Sequence
      const allLetters = gsap.utils.toArray<HTMLElement>(".hero-letter");
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        allLetters,
        { opacity: 0, y: 70, scale: 0.9, rotateX: 45 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          stagger: 0.02,
          duration: 0.9,
          ease: "back.out(1.4)",
        }
      )
        .fromTo(
          ".hero-short-subtext",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          ".hero-blue-cta",
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        );

      // 2. Alternating Horizontal Scroll Parallax for UNITE, INNOVATE, DOMINATE
      // UNITE -> Scrolls to RIGHT
      if (uniteScrollRef.current) {
        gsap.to(uniteScrollRef.current, {
          xPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      // INNOVATE -> Scrolls to LEFT
      if (innovateScrollRef.current) {
        gsap.to(innovateScrollRef.current, {
          xPercent: -16,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      // DOMINATE -> Scrolls to RIGHT
      if (dominateScrollRef.current) {
        gsap.to(dominateScrollRef.current, {
          xPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      // 3. Smooth Fade/Scale out transition into next section
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          opacity: 0.2,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      // 4. Hero-wide Cursor Tracking Parallax (60fps quickTo)
      if (
        uniteMouseRef.current &&
        innovateMouseRef.current &&
        dominateMouseRef.current &&
        containerRef.current
      ) {
        const quickUniteX = gsap.quickTo(uniteMouseRef.current, "x", {
          duration: 0.5,
          ease: "power3.out",
        });
        const quickUniteY = gsap.quickTo(uniteMouseRef.current, "y", {
          duration: 0.5,
          ease: "power3.out",
        });

        const quickInnovateX = gsap.quickTo(innovateMouseRef.current, "x", {
          duration: 0.6,
          ease: "power3.out",
        });
        const quickInnovateY = gsap.quickTo(innovateMouseRef.current, "y", {
          duration: 0.6,
          ease: "power3.out",
        });

        const quickDominateX = gsap.quickTo(dominateMouseRef.current, "x", {
          duration: 0.7,
          ease: "power3.out",
        });
        const quickDominateY = gsap.quickTo(dominateMouseRef.current, "y", {
          duration: 0.7,
          ease: "power3.out",
        });

        const handleHeroMouseMove = (e: MouseEvent) => {
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

          // Layered 3D parallax float
          quickUniteX(nx * 14);
          quickUniteY(ny * 8);

          quickInnovateX(-nx * 18);
          quickInnovateY(-ny * 10);

          quickDominateX(nx * 12);
          quickDominateY(ny * 7);
        };

        const handleHeroMouseLeave = () => {
          quickUniteX(0);
          quickUniteY(0);
          quickInnovateX(0);
          quickInnovateY(0);
          quickDominateX(0);
          quickDominateY(0);
        };

        const containerEl = containerRef.current;
        containerEl.addEventListener("mousemove", handleHeroMouseMove, { passive: true });
        containerEl.addEventListener("mouseleave", handleHeroMouseLeave, { passive: true });

        return () => {
          containerEl.removeEventListener("mousemove", handleHeroMouseMove);
          containerEl.removeEventListener("mouseleave", handleHeroMouseLeave);
        };
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-between bg-[#EFECE6] text-[#111827] overflow-hidden border-b border-black/[0.08] selection:bg-[#2554E8] selection:text-white pt-16 sm:pt-20 pb-6 sm:pb-8"
    >
      {/* Interactive Bottom Digital Pixel Skyline Background */}
      <PixelSkylineBackground />

      {/* Top Navbar */}
      <Navbar />

      {/* MAIN CENTERED HERO CONTENT - POSITIONED HIGHER FOR PERFECT SCREEN FIT */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 my-auto w-full flex flex-col items-center text-center pt-2 sm:pt-4 pb-2"
      >
        {/* GIANT THREE-WORD TYPOGRAPHY WITH GSAP INTERACTION AND PARALLAX */}
        <div className="w-full flex flex-col items-center justify-center space-y-0.5 sm:space-y-1.5 my-1 sm:my-2 select-none overflow-visible [perspective:900px]">
          {/* UNITE. -> Moves RIGHT on Scroll & Tracks Cursor */}
          <div className="w-full overflow-visible">
            <div ref={uniteScrollRef} className="inline-block overflow-visible">
              <div ref={uniteMouseRef} className="inline-block overflow-visible">
                <InteractiveHeroWord word="UNITE." />
              </div>
            </div>
          </div>

          {/* INNOVATE. -> Moves LEFT on Scroll & Opposes Cursor */}
          <div className="w-full overflow-visible">
            <div ref={innovateScrollRef} className="inline-block overflow-visible">
              <div ref={innovateMouseRef} className="inline-block overflow-visible">
                <InteractiveHeroWord word="INNOVATE." isPrimaryBlue={true} />
              </div>
            </div>
          </div>

          {/* DOMINATE. -> Moves RIGHT on Scroll & Tracks Cursor */}
          <div className="w-full overflow-visible">
            <div ref={dominateScrollRef} className="inline-block overflow-visible">
              <div ref={dominateMouseRef} className="inline-block overflow-visible">
                <InteractiveHeroWord word="DOMINATE." />
              </div>
            </div>
          </div>
        </div>

        {/* COMPACT ARCHITECTURAL SUBTEXT */}
        <div className="hero-short-subtext max-w-2xl mx-auto mt-4 sm:mt-5 mb-6 sm:mb-8">
          <p className="font-sans text-sm sm:text-base lg:text-lg text-[#334155] font-normal leading-relaxed text-center">
            We architect and scale digital foundations for small businesses, entrepreneurs, and women founders across India — turning bold visions into enduring digital landmarks.
          </p>
        </div>

        {/* CENTERED ACTION BUTTONS */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
          <Link
            href="/contact"
            className="hero-blue-cta inline-flex items-center gap-2 sm:gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 bg-[#2554E8] hover:bg-[#1d42c0] text-white font-mono text-xs tracking-widest uppercase font-bold rounded-[2px] transition-all duration-300 shadow-xl hover:shadow-[0_8px_30px_rgba(37,84,232,0.4)] hover:scale-105 cursor-pointer"
          >
            <span>START YOUR GROWTH JOURNEY</span>
            <ArrowUpRight size={15} />
          </Link>

          <Link
            href="/services"
            className="hero-blue-cta inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 bg-white/90 hover:bg-white text-[#111827] hover:text-[#2554E8] font-mono text-xs tracking-widest uppercase font-bold border border-black/15 transition-all duration-300 cursor-pointer shadow-sm hover:border-[#2554E8]"
          >
            <span>EXPLORE SERVICES</span>
            <ArrowDown size={14} />
          </Link>
        </div>
      </div>

      {/* BOTTOM CENTERED SCROLL INDICATOR */}
      <div className="relative z-10 max-w-[1350px] mx-auto w-full text-center font-mono text-xs text-neutral-500 uppercase tracking-widest font-semibold pt-1 pb-1">
        <a
          href="#who-we-help"
          className="inline-flex items-center gap-2 hover:text-[#2554E8] transition-colors group"
        >
          <span>SCROLL TO DISCOVER</span>
          <ArrowDown size={13} className="group-hover:translate-y-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}

