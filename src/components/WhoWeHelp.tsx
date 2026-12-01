"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import SmallBusinessPixelArt from "@/components/pixel/SmallBusinessPixelArt";
import WomenEmpowermentPixelArt from "@/components/pixel/WomenEmpowermentPixelArt";
import AspiringEntrepreneurPixelArt from "@/components/pixel/AspiringEntrepreneurPixelArt";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface AudienceRow {
  index: string;
  audience: string;
  headline: string;
  body: string;
  tags: string[];
  artSide: "left" | "right";
  Art: React.ComponentType;
}

const AUDIENCE_ROWS: AudienceRow[] = [
  {
    index: "01",
    audience: "Small businesses",
    headline: "Be found. Be chosen. Keep growing.",
    body: "From a first logo to a website that works, we help local businesses show up online and bring customers through the door.",
    tags: ["Branding", "Website design", "Social media"],
    artSide: "right",
    Art: SmallBusinessPixelArt,
  },
  {
    index: "02",
    audience: "Women empowerment",
    headline: "Built by women. Backed by strategy.",
    body: "We help women founders turn skill and ambition into a business with a clear identity and a confident online presence.",
    tags: ["Digital business setup", "Branding", "Social media"],
    artSide: "left",
    Art: WomenEmpowermentPixelArt,
  },
  {
    index: "03",
    audience: "Aspiring entrepreneurs",
    headline: "From idea to launch.",
    body: "Have an idea but no plan yet? We help you set up the brand, website and digital foundations to start with confidence.",
    tags: ["Digital business setup", "Website design", "AI services"],
    artSide: "right",
    Art: AspiringEntrepreneurPixelArt,
  },
];

const HEADING_WORDS = ["Built", "for", "every", "stage", "of", "growth."];

export default function WhoWeHelp() {
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const section = sectionRef.current;
        if (!section) return;

        // 1. Section heading: split into words, fade + rise (y: 40 -> 0)
        const headingWords = section.querySelectorAll(".who-heading-word");
        if (headingWords.length > 0) {
          gsap.fromTo(
            headingWords,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: "#who-we-help-heading",
                start: "top 80%",
                once: true,
              },
            }
          );
        }

        // 2. Divider lines: scaleX 0 -> 1 from left origin on scroll
        const dividers = section.querySelectorAll(".who-divider");
        dividers.forEach((divider) => {
          gsap.fromTo(
            divider,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.85,
              ease: "power3.out",
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: divider,
                start: "top 85%",
                once: true,
              },
            }
          );
        });

        // 3. Per-row reveal timeline + subtle scrub parallax
        const rows = section.querySelectorAll<HTMLElement>(".who-row");
        rows.forEach((row) => {
          const artSide = row.dataset.artSide;
          const artParallax = row.querySelector(".who-art-parallax");
          const artReveal = row.querySelector(".who-art-reveal");
          const contentParallax = row.querySelector(".who-content-parallax");
          const contentItems = row.querySelectorAll(".who-content-item");
          const tags = row.querySelectorAll(".who-tag");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 70%",
              once: true,
            },
          });

          if (artReveal) {
            const slideX = artSide === "right" ? 80 : -80;
            tl.fromTo(
              artReveal,
              {
                x: slideX,
                opacity: 0,
                clipPath: "inset(0 0 100% 0)",
              },
              {
                x: 0,
                opacity: 1,
                clipPath: "inset(0 0 0% 0)",
                duration: 1,
                ease: "power3.out",
              },
              0
            );
          }

          if (contentItems.length > 0) {
            tl.fromTo(
              contentItems,
              { opacity: 0, y: 28 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.12,
                ease: "power3.out",
              },
              0.2
            );
          }

          if (tags.length > 0) {
            tl.fromTo(
              tags,
              { opacity: 0, scale: 0.9 },
              {
                opacity: 1,
                scale: 1,
                duration: 0.45,
                stagger: 0.05,
                ease: "power3.out",
              },
              0.56
            );
          }

          // Subtle scroll parallax: art -24 -> +24, content -10 -> +10
          if (artParallax) {
            gsap.fromTo(
              artParallax,
              { y: -24 },
              {
                y: 24,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          if (contentParallax) {
            gsap.fromTo(
              contentParallax,
              { y: -10 },
              {
                y: 10,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="who-we-help"
      ref={sectionRef}
      aria-labelledby="who-we-help-heading"
      className="relative z-10 w-full bg-[#EFECE6] text-[#151412] overflow-hidden border-t border-[#151412]/10 py-[clamp(64px,12vh,140px)] px-4 sm:px-8 lg:px-12 selection:bg-[#2554E8] selection:text-white"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Heading + One-line Intro */}
        <header className="mb-12 md:mb-16">
          <p className="font-mono text-xs tracking-[0.2em] uppercase font-bold text-[#2554E8] mb-4">
            WHO WE POWER
          </p>
          <h2
            id="who-we-help-heading"
            className="font-sans text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95] text-[#151412] max-w-3xl"
          >
            {HEADING_WORDS.map((word, idx) => (
              <span key={idx}>
                <span className="who-heading-word inline-block will-change-[transform,opacity]">
                  {word}
                </span>
                {idx < HEADING_WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#282D3B] leading-relaxed max-w-2xl mt-4">
            Focused branding, web design, and digital foundations tailored to where you are starting from.
          </p>
        </header>

        {/* Three Alternating Full-Width Audience Rows */}
        <div>
          {AUDIENCE_ROWS.map((row) => {
            const ArtComponent = row.Art;
            const isArtRight = row.artSide === "right";

            return (
              <div key={row.index}>
                {/* Thin animated divider */}
                <div
                  aria-hidden="true"
                  className="who-divider h-px w-full bg-[#151412]/15 will-change-transform"
                />

                <article
                  data-art-side={row.artSide}
                  className="who-row grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12 lg:gap-16 xl:gap-20 py-[clamp(64px,12vh,140px)]"
                >
                  {/* Pixel Art Column: always first on mobile (<768px), alternates on desktop */}
                  <div
                    className={`order-1 ${
                      isArtRight ? "md:order-2" : "md:order-1"
                    } w-full`}
                  >
                    <div className="who-art-parallax w-full will-change-transform">
                      <div className="who-art-reveal w-full aspect-video overflow-hidden will-change-[transform,opacity,clip-path]">
                        <ArtComponent />
                      </div>
                    </div>
                  </div>

                  {/* Content Column: second on mobile (<768px), alternates on desktop */}
                  <div
                    className={`order-2 ${
                      isArtRight ? "md:order-1" : "md:order-2"
                    } w-full`}
                  >
                    <div className="who-content-parallax space-y-5 will-change-transform">
                      <div className="who-content-item flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase will-change-[transform,opacity]">
                        <span
                          aria-hidden="true"
                          className="font-bold text-[#2554E8]"
                        >
                          {row.index}
                        </span>
                        <span aria-hidden="true" className="text-[#151412]/30">
                          /
                        </span>
                        <span className="font-semibold text-[#282D3B]">
                          {row.audience}
                        </span>
                      </div>

                      <h3 className="who-content-item font-sans text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight leading-[1.05] text-[#151412] will-change-[transform,opacity]">
                        {row.headline}
                      </h3>

                      <p className="who-content-item font-sans text-base sm:text-lg text-[#282D3B] leading-relaxed max-w-xl will-change-[transform,opacity]">
                        {row.body}
                      </p>

                      <ul
                        aria-label={`${row.audience} capabilities`}
                        className="who-content-item flex flex-wrap gap-2.5 pt-2 will-change-[transform,opacity]"
                      >
                        {row.tags.map((tag) => (
                          <li
                            key={tag}
                            className="who-tag font-mono text-xs tracking-wide text-[#151412] bg-[#151412]/[0.06] px-3 py-1.5 will-change-[transform,opacity]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}

          {/* Closing thin divider */}
          <div
            aria-hidden="true"
            className="who-divider h-px w-full bg-[#151412]/15 will-change-transform"
          />
        </div>
      </div>
    </section>
  );
}
