"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const G = "#BC9B6A";

/*
  PALAZZO VERSACE — scroll-driven typography portal.

  Structure (CSS sticky):
    section (300vh) — provides the scroll space
      sticky div (100vh)
        Layer 1: bg-video (opacity 0 → 1, revealed at end)
        Layer 2: scale group (everything that zooms in on scroll)
          mix-blend-mode: multiply div
            black background
            video (same src — shows through white letter shapes)
            white text (PALAZZO / VERSACE)
          gold outline text (fades out mid-scroll)
*/

export default function CinematicTitle() {
  const sectionRef     = useRef<HTMLDivElement>(null);
  const scaleGroupRef  = useRef<HTMLDivElement>(null);
  const outlineRef     = useRef<HTMLDivElement>(null);
  const blendLayerRef  = useRef<HTMLDivElement>(null);
  const bgVideoRef     = useRef<HTMLVideoElement>(null);
  const scrollHintRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.8,
        },
      });

      /* Phase 1 (0 → 0.55): Camera zooms into typography */
      tl.to(scaleGroupRef.current, {
        scale: 5.5,
        ease: "power1.in",
        duration: 0.55,
      }, 0);

      /* Phase 2 (0.28 → 0.62): Gold outline dissolves */
      tl.to(outlineRef.current, {
        opacity: 0,
        ease: "power1.inOut",
        duration: 0.34,
      }, 0.28);

      /* Phase 3 (0.36 → 0.66): Letter-video blend fades */
      tl.to(blendLayerRef.current, {
        opacity: 0,
        ease: "power2.in",
        duration: 0.3,
      }, 0.36);

      /* Phase 4 (0.44 → 0.78): Full bg-video fades in */
      tl.to(bgVideoRef.current, {
        opacity: 1,
        ease: "power2.out",
        duration: 0.34,
      }, 0.44);

      /* Scroll hint fades immediately */
      tl.to(scrollHintRef.current, {
        opacity: 0,
        duration: 0.12,
      }, 0.05);

    }, section);

    return () => ctx.revert();
  }, []);

  const textStyle = {
    fontFamily: "var(--font-display)",
    fontSize: "clamp(14vw, 17vw, 19vw)",
    fontWeight: 300,
    letterSpacing: "0.12em",
    lineHeight: 1,
    userSelect: "none" as const,
    display: "block",
    textAlign: "center" as const,
    whiteSpace: "nowrap" as const,
  };

  return (
    <div
      ref={sectionRef}
      style={{ height: "300vh", background: "#0a0a0a", position: "relative" }}
    >
      {/* ── Sticky container ─────────────────────────────────────── */}
      <div style={{
        position: "sticky", top: 0, height: "100vh",
        overflow: "hidden", background: "#0a0a0a",
      }}>

        {/* Layer 1: Full background video (revealed at end) */}
        <video
          ref={bgVideoRef}
          autoPlay muted loop playsInline preload="metadata"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", opacity: 0,
            willChange: "opacity",
          }}
        >
          <source src="/videos/video1 (1).mp4" type="video/mp4" />
        </video>

        {/* Layer 2: Scale group */}
        <div
          ref={scaleGroupRef}
          style={{
            position: "absolute", inset: 0,
            transformOrigin: "50% 50%",
            willChange: "transform",
          }}
        >
          {/* 2a: mix-blend-mode: multiply — video visible through white letters */}
          <div
            ref={blendLayerRef}
            style={{
              position: "absolute", inset: 0,
              mixBlendMode: "multiply",
              willChange: "opacity",
            }}
          >
            {/* Pure black base — outside letters becomes black */}
            <div style={{ position: "absolute", inset: 0, background: "#000000" }} />

            {/* Video — shows through the white letter shapes */}
            <video
              autoPlay muted loop playsInline preload="metadata"
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover",
              }}
            >
              <source src="/videos/video1 (1).mp4" type="video/mp4" />
            </video>

            {/* White text — the "mask" that reveals the video */}
            <div style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              gap: "0.06em",
              pointerEvents: "none",
            }}>
              <span style={{ ...textStyle, color: "#ffffff" }}>PALAZZO</span>
              <span style={{ ...textStyle, color: "#ffffff" }}>VERSACE</span>
            </div>
          </div>

          {/* 2b: Gold outline letters */}
          <div
            ref={outlineRef}
            style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              gap: "0.06em",
              pointerEvents: "none",
              willChange: "opacity",
            }}
          >
            <span style={{
              ...textStyle,
              color: "transparent",
              WebkitTextStroke: `1px ${G}`,
            }}>PALAZZO</span>
            <span style={{
              ...textStyle,
              color: "transparent",
              WebkitTextStroke: `1px ${G}`,
            }}>VERSACE</span>
          </div>
        </div>

        {/* Vignette edges */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2,
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(10,10,10,0.55) 100%)",
        }} />

        {/* Scroll hint */}
        <div
          ref={scrollHintRef}
          style={{
            position: "absolute", bottom: "clamp(24px,4vh,44px)",
            left: "50%", transform: "translateX(-50%)",
            zIndex: 10, pointerEvents: "none",
            display: "flex", flexDirection: "column", alignItems: "center", gap: "10px",
          }}
        >
          <span style={{
            fontFamily: "var(--font-body)", fontSize: "0.5rem",
            letterSpacing: "0.32em", textTransform: "uppercase",
            color: "rgba(188,155,106,0.45)",
          }}>Scroll</span>
          <div style={{
            width: "1px", height: "36px",
            background: `linear-gradient(to bottom, ${G}, transparent)`,
            animation: "ct-line 1.8s ease-in-out infinite",
          }} />
        </div>

      </div>

      <style>{`
        @keyframes ct-line {
          0%   { transform: scaleY(0); transform-origin: top; opacity: 1; }
          100% { transform: scaleY(1); transform-origin: top; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
