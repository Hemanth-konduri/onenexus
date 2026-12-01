"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (isCoarse || mqReduced.matches) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const frame = frameRef.current;
    if (!root || !dot || !frame) return;

    let isInitialized = false;
    let isHovered = false;
    let isExcluded = false;

    document.body.classList.add("custom-cursor-active");

    const setDotX = gsap.quickSetter(dot, "x", "px");
    const setDotY = gsap.quickSetter(dot, "y", "px");
    const toFrameX = gsap.quickTo(frame, "x", { duration: 0.16, ease: "power3.out" });
    const toFrameY = gsap.quickTo(frame, "y", { duration: 0.16, ease: "power3.out" });

    const setInteractiveState = (hovered: boolean) => {
      if (isHovered === hovered) return;
      isHovered = hovered;
      frame.dataset.hover = hovered ? "true" : "false";
      dot.dataset.hover = hovered ? "true" : "false";
    };

    const setExcludedState = (excluded: boolean) => {
      if (isExcluded === excluded) return;
      isExcluded = excluded;
      root.style.opacity = excluded ? "0" : isInitialized ? "1" : "0";
    };

    const checkInteractive = (target: HTMLElement | null) => {
      if (!target) {
        setExcludedState(false);
        setInteractiveState(false);
        return;
      }

      const excludedZone =
        Boolean(target.closest("#nexus-chatbot-window")) ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable;

      setExcludedState(excludedZone);
      if (excludedZone) {
        setInteractiveState(false);
        return;
      }

      const interactive = Boolean(
        target.closest(
          'a, button, [role="button"], [tabindex]:not([tabindex="-1"]), .cursor-pointer'
        )
      );
      setInteractiveState(interactive);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isInitialized) {
        isInitialized = true;
        gsap.set(frame, { x: e.clientX, y: e.clientY });
        if (!isExcluded) root.style.opacity = "1";
      }

      setDotX(e.clientX);
      setDotY(e.clientY);
      toFrameX(e.clientX);
      toFrameY(e.clientY);

      checkInteractive(e.target as HTMLElement | null);
    };

    const handleMouseDown = () => {
      gsap.to(frame, { scale: 0.78, duration: 0.12, ease: "power2.out", overwrite: "auto" });
      gsap.to(dot, { scale: 0.75, duration: 0.12, ease: "power2.out", overwrite: "auto" });
    };

    const handleMouseUp = () => {
      gsap.to(frame, { scale: 1, duration: 0.22, ease: "back.out(2)", overwrite: "auto" });
      gsap.to(dot, { scale: isHovered ? 1.25 : 1, duration: 0.22, ease: "back.out(2)", overwrite: "auto" });
    };

    const handleMouseLeaveWindow = () => {
      root.style.opacity = "0";
    };

    const handleMouseEnterWindow = () => {
      if (isInitialized && !isExcluded) {
        root.style.opacity = "1";
      }
    };

    const handleReducedChange = () => {
      if (mqReduced.matches) {
        document.body.classList.remove("custom-cursor-active");
        root.style.opacity = "0";
      } else {
        document.body.classList.add("custom-cursor-active");
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeaveWindow);
    document.documentElement.addEventListener("mouseenter", handleMouseEnterWindow);
    mqReduced.addEventListener("change", handleReducedChange);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeaveWindow);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnterWindow);
      mqReduced.removeEventListener("change", handleReducedChange);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden select-none transition-opacity duration-150"
    >
      {/* Crisp Pixel Corner Bracket Reticle (adaptive contrast + blue hover lock) */}
      <div
        ref={frameRef}
        data-hover="false"
        className="group fixed top-0 left-0 -ml-3.5 -mt-3.5 w-7 h-7 transition-[width,height,margin] duration-200 ease-out data-[hover=true]:-ml-4.5 data-[hover=true]:-mt-4.5 data-[hover=true]:w-9 data-[hover=true]:h-9 mix-blend-difference data-[hover=true]:mix-blend-normal will-change-transform"
      >
        <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#EFECE6] group-data-[hover=true]:border-[#2554E8] transition-colors duration-150" />
        <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#EFECE6] group-data-[hover=true]:border-[#2554E8] transition-colors duration-150" />
        <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#EFECE6] group-data-[hover=true]:border-[#2554E8] transition-colors duration-150" />
        <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#EFECE6] group-data-[hover=true]:border-[#2554E8] transition-colors duration-150" />
      </div>

      {/* Exact 1:1 Pixel Core Point (High-Contrast Ink + Cream Ring, Electric Blue on Hover) */}
      <div
        ref={dotRef}
        data-hover="false"
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 bg-[#151412] ring-1 ring-[#EFECE6] transition-colors duration-150 data-[hover=true]:bg-[#2554E8] will-change-transform"
      />
    </div>
  );
}
