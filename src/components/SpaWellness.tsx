"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Content ─────────────────────────────────────────────────────────────── */
const CHAPTERS = [
  {
    num: "01",
    title: "Versace Signature Rituals",
    subtitle: "Ancient rites, reimagined for the extraordinary.",
    body: "Ancient techniques married to the finest Versace beauty formulations. Each ritual is a bespoke journey — a narrative of scent, touch, and transformation that awakens every sense.",
  },
  {
    num: "02",
    title: "Thermal Experience",
    subtitle: "The eternal dialogue between heat and stillness.",
    body: "Eight distinct thermal journeys guide you through cycles of heat and cold, steam and silence — an ancient practice elevated to contemporary art within halls of pure Italian marble.",
  },
  {
    num: "03",
    title: "The Versace Pool",
    subtitle: "Where artistry becomes sanctuary.",
    body: "The iconic Versace-mosaic pool — a visual marvel of handcrafted Mediterranean tiles. A sanctuary of languid leisure beneath the Dubai sun, where every surface is a work of art.",
  },
];

/* ─── Particle type ───────────────────────────────────────────────────────── */
interface Particle {
  x: number; y: number; r: number;
  base: number; speed: number; drift: number; phase: number;
}

/* ─────────────────────────────────────────────────────────────────────────────
   ChapterCard — glass morphism card for each wellness chapter
───────────────────────────────────────────────────────────────────────────── */
function ChapterCard({
  chapter,
  align = "left",
}: {
  chapter: (typeof CHAPTERS)[number];
  align?: "left" | "right" | "center";
}) {
  const isCenter = align === "center";
  const isRight  = align === "right";

  return (
    <div>
      {/* Ghost number — large, faded */}
      <div
        aria-hidden
        style={{
          fontFamily:    "var(--font-display)",
          fontSize:      "clamp(4.5rem, 11vw, 10rem)",
          fontWeight:    300,
          color:         "rgba(188,155,106,0.07)",
          lineHeight:    1,
          marginBottom:  "-0.28em",
          userSelect:    "none",
          letterSpacing: "0.02em",
          textAlign:     align,
        }}
      >
        {chapter.num}
      </div>

      {/* Glass card */}
      <div
        style={{
          background:         "rgba(7,5,3,0.65)",
          backdropFilter:     "blur(28px) saturate(160%)",
          WebkitBackdropFilter: "blur(28px) saturate(160%)",
          border:             "1px solid rgba(188,155,106,0.16)",
          padding:            "clamp(22px, 3.5vw, 38px) clamp(20px, 3vw, 34px)",
          position:           "relative",
          overflow:           "hidden",
        }}
      >
        {/* Gold corner accent — top-left */}
        <span aria-hidden style={{
          position: "absolute", top: 0, left: 0,
          width: "36px", height: "1px",
          background: "rgba(188,155,106,0.65)",
        }} />
        <span aria-hidden style={{
          position: "absolute", top: 0, left: 0,
          width: "1px", height: "36px",
          background: "rgba(188,155,106,0.65)",
        }} />

        {/* Gold corner accent — bottom-right */}
        <span aria-hidden style={{
          position: "absolute", bottom: 0, right: 0,
          width: "36px", height: "1px",
          background: "rgba(188,155,106,0.35)",
        }} />
        <span aria-hidden style={{
          position: "absolute", bottom: 0, right: 0,
          width: "1px", height: "36px",
          background: "rgba(188,155,106,0.35)",
        }} />

        {/* Title */}
        <h3
          style={{
            fontFamily:    "var(--font-display)",
            fontSize:      "clamp(1.35rem, 2.6vw, 2.1rem)",
            fontWeight:    300,
            color:         "rgba(245,240,232,0.96)",
            letterSpacing: "0.04em",
            lineHeight:    1.1,
            marginBottom:  "10px",
            textAlign:     align,
          }}
        >
          {chapter.title}
        </h3>

        {/* Italic subtitle */}
        <p
          style={{
            fontFamily:    "var(--font-display)",
            fontStyle:     "italic",
            fontSize:      "clamp(0.88rem, 1.3vw, 1.06rem)",
            fontWeight:    300,
            color:         "rgba(188,155,106,0.72)",
            letterSpacing: "0.02em",
            lineHeight:    1.4,
            marginBottom:  "16px",
            textAlign:     align,
          }}
        >
          {chapter.subtitle}
        </p>

        {/* Gold hairline */}
        <div
          style={{
            width:       "38px",
            height:      "1px",
            background:  "linear-gradient(90deg, rgba(188,155,106,0.65), transparent)",
            marginBottom: "16px",
            marginLeft:  isRight || isCenter ? "auto" : undefined,
            marginRight: isCenter ? "auto" : undefined,
          }}
        />

        {/* Body */}
        <p
          style={{
            fontFamily:    "var(--font-body)",
            fontSize:      "clamp(0.75rem, 1.02vw, 0.88rem)",
            color:         "rgba(175,165,150,0.88)",
            lineHeight:    1.88,
            letterSpacing: "0.055em",
            textAlign:     align,
          }}
        >
          {chapter.body}
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SpaWellness — Cinematic 4-phase scroll journey
   Section height: 450vh  |  Viewport: 100vh sticky
   Actual scroll distance: 350vh across 4 phases
───────────────────────────────────────────────────────────────────────────── */
export default function SpaWellness() {
  const sectionRef  = useRef<HTMLElement>(null);
  const stickyRef   = useRef<HTMLDivElement>(null);
  const videoRef    = useRef<HTMLVideoElement>(null);
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const fog1Ref     = useRef<HTMLDivElement>(null);    // bottom warm mist
  const fog2Ref     = useRef<HTMLDivElement>(null);    // top cool mist
  const leak1Ref    = useRef<HTMLDivElement>(null);    // diagonal light beam 1
  const leak2Ref    = useRef<HTMLDivElement>(null);    // diagonal light beam 2
  const titleRef    = useRef<HTMLDivElement>(null);    // phase-1 title block
  const ch1Ref      = useRef<HTMLDivElement>(null);    // chapter card 1
  const ch2Ref      = useRef<HTMLDivElement>(null);    // chapter card 2
  const ch3Ref      = useRef<HTMLDivElement>(null);    // chapter card 3 (centered)
  const ctaRef      = useRef<HTMLDivElement>(null);    // CTA + final frame
  const barInnerRef = useRef<HTMLDivElement>(null);    // progress bar fill

  /* ── Ambient warm-gold particle canvas ──────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    const sticky = stickyRef.current;
    if (!canvas || !sticky) return;

    let W = sticky.offsetWidth;
    let H = sticky.offsetHeight;
    canvas.width  = W;
    canvas.height = H;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: Particle[] = Array.from({ length: 50 }, () => ({
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * 1.7 + 0.3,
      base:  Math.random() * 0.13 + 0.03,
      speed: Math.random() * 0.20 + 0.04,
      drift: (Math.random() - 0.5) * 0.14,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf: number;
    let active = false;
    let t = 0;

    const draw = () => {
      if (!active) return;
      ctx.clearRect(0, 0, W, H);
      t += 0.003;
      for (const p of particles) {
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
        if (p.x < -4)   p.x = W + 4;
        if (p.x > W + 4) p.x = -4;
        const a = p.base * (0.4 + 0.6 * Math.sin(t + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,178,128,${a.toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    // Only run the RAF loop while the section is in the viewport
    const observer = new IntersectionObserver((entries) => {
      active = entries[0].isIntersecting;
      if (active) raf = requestAnimationFrame(draw);
    }, { threshold: 0 });
    observer.observe(sticky);

    const onResize = () => {
      W = sticky.offsetWidth;
      H = sticky.offsetHeight;
      canvas.width  = W;
      canvas.height = H;
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  /* ── GSAP scroll-driven timeline ────────────────────────────────────────── */
  useEffect(() => {
    const section = sectionRef.current;
    const sticky  = stickyRef.current;
    if (!section || !sticky) return;

    const ctx = gsap.context(() => {

      /* ───── Initial hidden states ───── */
      gsap.set(videoRef.current,   { opacity: 0, scale: 1.0 });
      gsap.set(fog1Ref.current,    { opacity: 0 });
      gsap.set(fog2Ref.current,    { opacity: 0 });
      gsap.set(leak1Ref.current,   { opacity: 0, x: "-6vw" });
      gsap.set(leak2Ref.current,   { opacity: 0, x: "6vw" });
      gsap.set(".sw-word",         { opacity: 0, y: 70, filter: "blur(22px)" });
      gsap.set(".sw-label-line",   { opacity: 0, scaleX: 0 });
      gsap.set(".sw-label-text",   { opacity: 0 });
      gsap.set(".sw-sub",          { opacity: 0, y: 18 });
      gsap.set(barInnerRef.current, { scaleX: 0 });

      /* ───── Main scrubbed timeline ─────
         Section:  450 vh tall
         Sticky:   100 vh
         Scroll:   350 vh (= 100% of timeline)

         scrub: 2.8  →  silky-slow luxury catch-up
      ──────────────────────────────────── */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start:   "top top",
          end:     "bottom bottom",
          scrub:   2.8,
          invalidateOnRefresh: true,
        },
      });

      /* ══════════════════════════════════════════════════════════
         PHASE 1 — "AWAKENING"   (tl 0.00 → 0.22)
         Dark atmosphere. Title surfaces from total darkness.
      ══════════════════════════════════════════════════════════ */

      // Video fades in from black, begins slow Ken Burns
      tl.to(videoRef.current,
        { opacity: 0.52, scale: 1.04, duration: 0.22, ease: "power2.inOut" }, 0);

      // Bottom fog rolls in — warm cinematic base
      tl.to(fog1Ref.current,
        { opacity: 1, duration: 0.18, ease: "power2.out" }, 0.02);

      // Progress bar begins
      tl.to(barInnerRef.current,
        { scaleX: 0.24, duration: 0.22, ease: "none" }, 0);

      // Label hairlines draw inward from both sides
      tl.to(".sw-label-line",
        { opacity: 1, scaleX: 1, duration: 0.16, ease: "power3.out", stagger: 0.06 }, 0.04);
      tl.to(".sw-label-text",
        { opacity: 1, duration: 0.12, ease: "power2.out" }, 0.12);

      // Title words surface — each with individual blur-clear + y rise
      const titleWords = sticky.querySelectorAll<HTMLElement>(".sw-word");
      titleWords.forEach((word, i) => {
        const pos = 0.06 + i * 0.06;           // "THE" at 0.06, "SPA" at 0.12
        tl.to(word, {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 0.20, ease: "power4.out",
        }, pos);
      });

      // Subtitle drifts up into place
      tl.to(".sw-sub",
        { opacity: 1, y: 0, duration: 0.16, ease: "power3.out" }, 0.17);

      /* ══════════════════════════════════════════════════════════
         PHASE 1 → 2 DISSOLVE   (tl 0.20 → 0.29)
         Title fades upward — video brightens — atmosphere shifts.
      ══════════════════════════════════════════════════════════ */

      // Title drifts up and dissolves into the darkness above
      tl.to(titleRef.current, {
        y: "-14vh", opacity: 0, scale: 0.90,
        filter: "blur(12px)",
        duration: 0.11, ease: "power2.inOut",
      }, 0.21);

      // Video grows more vivid — Ken Burns continues
      tl.to(videoRef.current,
        { opacity: 0.80, scale: 1.09, duration: 0.22, ease: "none" }, 0.22);

      // Top fog rolls in — creates sense of enclosed sanctuary
      tl.to(fog2Ref.current,
        { opacity: 1, duration: 0.14, ease: "power2.out" }, 0.24);

      // First light leak drifts in from the left
      tl.to(leak1Ref.current,
        { opacity: 1, x: 0, duration: 0.18, ease: "power2.out" }, 0.26);

      /* ══════════════════════════════════════════════════════════
         PHASE 2 — "THE RITUAL"  (tl 0.29 → 0.50)
         Chapter 1 card appears at left. Atmosphere alive.
      ══════════════════════════════════════════════════════════ */

      tl.fromTo(ch1Ref.current,
        { opacity: 0, y: 56, filter: "blur(18px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.20, ease: "power4.out" },
        0.30
      );

      tl.to(barInnerRef.current,
        { scaleX: 0.50, duration: 0.22, ease: "none" }, 0.30);

      // Card 1 exits: slides left and blurs
      tl.to(ch1Ref.current, {
        opacity: 0, x: "-7vw", filter: "blur(10px)",
        duration: 0.10, ease: "power2.in",
      }, 0.47);

      // Leak 1 retreats as phase ends
      tl.to(leak1Ref.current,
        { opacity: 0, x: "-4vw", duration: 0.08, ease: "power2.in" }, 0.47);

      /* ══════════════════════════════════════════════════════════
         PHASE 3 — "THERMAL"     (tl 0.52 → 0.72)
         Chapter 2 card at right. Video shifts (parallax drift).
         Second light leak appears from the opposite side.
      ══════════════════════════════════════════════════════════ */

      // Video drifts slightly — feels like the world is breathing
      tl.to(videoRef.current,
        { scale: 1.14, y: "4%", duration: 0.30, ease: "none" }, 0.50);

      // Second light leak — right side this time
      tl.to(leak2Ref.current,
        { opacity: 1, x: 0, duration: 0.18, ease: "power2.out" }, 0.50);

      tl.fromTo(ch2Ref.current,
        { opacity: 0, y: 56, filter: "blur(18px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.20, ease: "power4.out" },
        0.52
      );

      tl.to(barInnerRef.current,
        { scaleX: 0.75, duration: 0.24, ease: "none" }, 0.52);

      // Card 2 exits right
      tl.to(ch2Ref.current, {
        opacity: 0, x: "7vw", filter: "blur(10px)",
        duration: 0.10, ease: "power2.in",
      }, 0.69);

      tl.to(leak2Ref.current,
        { opacity: 0, x: "4vw", duration: 0.08, ease: "power2.in" }, 0.69);

      /* ══════════════════════════════════════════════════════════
         PHASE 4 — "SANCTUARY"   (tl 0.73 → 1.00)
         Chapter 3 centered. Full immersion. CTA rises.
         Video at peak Ken Burns scale.
      ══════════════════════════════════════════════════════════ */

      tl.to(videoRef.current,
        { scale: 1.20, y: "6%", opacity: 0.88, duration: 0.28, ease: "none" }, 0.72);

      tl.fromTo(ch3Ref.current,
        { opacity: 0, y: 56, filter: "blur(18px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.22, ease: "power4.out" },
        0.73
      );

      tl.to(barInnerRef.current,
        { scaleX: 1, duration: 0.27, ease: "none" }, 0.73);

      // Card 3 ascends softly — gives room for CTA
      tl.to(ch3Ref.current, {
        y: "-10vh", opacity: 0.28, filter: "blur(6px)",
        duration: 0.11, ease: "power2.inOut",
      }, 0.86);

      // CTA rises from below
      tl.fromTo(ctaRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.18, ease: "power4.out" },
        0.88
      );

    }, section);

    return () => ctx.revert();
  }, []);

  /* ── Markup ──────────────────────────────────────────────────────────────── */
  return (
    <section
      ref={sectionRef}
      id="spa"
      style={{ height: "450vh", position: "relative" }}
    >
      {/* ────────────────── STICKY CINEMATIC VIEWPORT ─────────────────── */}
      <div
        ref={stickyRef}
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          background: "#040302",
        }}
      >
        {/* ── VIDEO — primary atmospheric layer ─────────────────────── */}
        {/*    Oversized so Ken Burns scale never shows edges            */}
        <video
          ref={videoRef}
          style={{
            position:   "absolute",
            top:        "-16%",
            left:       "-10%",
            width:      "120%",
            height:     "132%",
            objectFit:  "cover",
            willChange: "transform, opacity",
          }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/videos/video1 (2).mp4" type="video/mp4" />
        </video>

        {/* ── CINEMATIC VIGNETTE — permanent radial darkening ───────── */}
        <div
          style={{
            position:   "absolute",
            inset:       0,
            background:
              "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 18%, rgba(2,1,0,0.52) 58%, rgba(2,1,0,0.94) 100%)",
            pointerEvents: "none",
            zIndex:       2,
          }}
        />

        {/* ── FOG 1 — bottom warm mist (phase 1+) ───────────────────── */}
        <div
          ref={fog1Ref}
          style={{
            position:       "absolute",
            bottom:          0,
            left:            0,
            right:           0,
            height:          "52vh",
            background:
              "linear-gradient(to top, rgba(8,6,3,0.92) 0%, rgba(8,6,3,0.35) 55%, transparent 100%)",
            pointerEvents:  "none",
            zIndex:          3,
          }}
        />

        {/* ── FOG 2 — top cool mist (phase 2+) ──────────────────────── */}
        <div
          ref={fog2Ref}
          style={{
            position:       "absolute",
            top:             0,
            left:            0,
            right:           0,
            height:          "38vh",
            background:
              "linear-gradient(to bottom, rgba(4,3,2,0.82) 0%, rgba(4,3,2,0.22) 65%, transparent 100%)",
            pointerEvents:  "none",
            zIndex:          3,
          }}
        />

        {/* ── LIGHT LEAK 1 — left diagonal shaft (phase 2) ─────────── */}
        <div
          ref={leak1Ref}
          style={{
            position:   "absolute",
            top:         "-30%",
            left:        "-18%",
            width:        "46%",
            height:       "165%",
            background:
              "linear-gradient(120deg, transparent 0%, rgba(212,178,128,0.044) 35%, rgba(212,178,128,0.068) 50%, rgba(212,178,128,0.044) 65%, transparent 100%)",
            transform:   "rotate(-17deg)",
            pointerEvents: "none",
            willChange:  "transform, opacity",
            zIndex:       4,
          }}
        />

        {/* ── LIGHT LEAK 2 — right diagonal shaft (phase 3) ────────── */}
        <div
          ref={leak2Ref}
          style={{
            position:   "absolute",
            top:         "15%",
            right:       "-22%",
            width:        "40%",
            height:       "145%",
            background:
              "linear-gradient(250deg, transparent 0%, rgba(212,178,128,0.050) 40%, rgba(212,178,128,0.072) 50%, transparent 82%)",
            transform:   "rotate(13deg)",
            pointerEvents: "none",
            willChange:  "transform, opacity",
            zIndex:       4,
          }}
        />

        {/* ── AMBIENT PARTICLES canvas ──────────────────────────────── */}
        <canvas
          ref={canvasRef}
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }}
        />

        {/* ──────────────────────────────────────────────────────────────
            PHASE 1 — TITLE BLOCK
            Centred on the viewport, disappears at phase transition.
        ────────────────────────────────────────────────────────────── */}
        <div
          ref={titleRef}
          style={{
            position:   "absolute",
            inset:       0,
            display:    "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign:  "center",
            padding:    "0 clamp(24px, 8vw, 100px)",
            zIndex:      10,
            willChange: "transform, opacity, filter",
          }}
        >
          {/* Label row — two hairlines + centred text */}
          <div
            style={{
              display:       "flex",
              alignItems:    "center",
              justifyContent: "center",
              gap:            "18px",
              marginBottom:  "clamp(18px, 3.5vh, 36px)",
            }}
          >
            <div
              className="sw-label-line"
              style={{
                width:           "clamp(28px, 7vw, 80px)",
                height:          "1px",
                background:      "linear-gradient(90deg, transparent, rgba(188,155,106,0.72))",
                transformOrigin: "right center",
              }}
            />
            <span
              className="sw-label-text"
              style={{
                fontFamily:    "var(--font-body)",
                fontSize:      "clamp(0.50rem, 0.78vw, 0.64rem)",
                letterSpacing: "0.40em",
                textTransform: "uppercase",
                color:         "rgba(188,155,106,0.72)",
                whiteSpace:    "nowrap",
              }}
            >
              Spa & Wellness
            </span>
            <div
              className="sw-label-line"
              style={{
                width:           "clamp(28px, 7vw, 80px)",
                height:          "1px",
                background:      "linear-gradient(90deg, rgba(188,155,106,0.72), transparent)",
                transformOrigin: "left center",
              }}
            />
          </div>

          {/* THE SPA — massive display */}
          <div style={{ marginBottom: "clamp(10px, 2vh, 20px)", lineHeight: 0.9 }}>
            {(["THE", "SPA"] as const).map((word, i) => (
              <span
                key={i}
                className="sw-word"
                style={{
                  display:       "inline-block",
                  fontFamily:    "var(--font-display)",
                  fontSize:      "clamp(3.2rem, 15vw, 18rem)",
                  fontWeight:    300,
                  color:         "rgba(245,240,232,0.94)",
                  letterSpacing: i === 0 ? "0.08em" : "0.14em",
                  willChange:    "transform, opacity, filter",
                  marginRight:   i === 0 ? "0.15em" : 0,
                  textShadow:    "0 0 140px rgba(188,155,106,0.10)",
                }}
              >
                {word}
              </span>
            ))}
          </div>

          {/* Subtitle */}
          <p
            className="sw-sub"
            style={{
              fontFamily:    "var(--font-body)",
              fontSize:      "clamp(0.68rem, 1.05vw, 0.90rem)",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color:         "rgba(188,155,106,0.60)",
              willChange:    "transform, opacity",
            }}
          >
            A Sanctuary of Pure Indulgence
          </p>
        </div>

        {/* ──────────────────────────────────────────────────────────────
            PHASE 2 — CHAPTER 1  (left side)
        ────────────────────────────────────────────────────────────── */}
        <div
          ref={ch1Ref}
          style={{
            position:   "absolute",
            left:        "clamp(28px, 7vw, 100px)",
            top:         "50%",
            transform:   "translateY(-50%)",
            maxWidth:    "min(440px, 82vw)",
            zIndex:       10,
            willChange:  "transform, opacity, filter",
          }}
        >
          <ChapterCard chapter={CHAPTERS[0]} align="left" />
        </div>

        {/* ──────────────────────────────────────────────────────────────
            PHASE 3 — CHAPTER 2  (right side)
        ────────────────────────────────────────────────────────────── */}
        <div
          ref={ch2Ref}
          style={{
            position:   "absolute",
            right:       "clamp(28px, 7vw, 100px)",
            top:         "50%",
            transform:   "translateY(-48%)",
            maxWidth:    "min(440px, 82vw)",
            textAlign:   "right",
            zIndex:       10,
            willChange:  "transform, opacity, filter",
          }}
        >
          <ChapterCard chapter={CHAPTERS[1]} align="right" />
        </div>

        {/* ──────────────────────────────────────────────────────────────
            PHASE 4a — CHAPTER 3  (centred, larger)
        ────────────────────────────────────────────────────────────── */}
        <div
          ref={ch3Ref}
          style={{
            position:   "absolute",
            left:        "50%",
            top:         "46%",
            transform:   "translate(-50%, -50%)",
            maxWidth:    "min(560px, 88vw)",
            textAlign:   "center",
            zIndex:       10,
            willChange:  "transform, opacity, filter",
          }}
        >
          <ChapterCard chapter={CHAPTERS[2]} align="center" />
        </div>

        {/* ──────────────────────────────────────────────────────────────
            PHASE 4b — CTA BLOCK
            Rises from bottom of viewport at the end of the journey.
        ────────────────────────────────────────────────────────────── */}
        <div
          ref={ctaRef}
          style={{
            position:       "absolute",
            bottom:          "clamp(56px, 9vh, 90px)",
            left:            "50%",
            transform:       "translateX(-50%)",
            display:        "flex",
            flexDirection:  "column",
            alignItems:     "center",
            gap:             "18px",
            zIndex:          10,
            willChange:     "transform, opacity",
            textAlign:      "center",
          }}
        >
          {/* CTA headline */}
          <p style={{
            fontFamily:    "var(--font-display)",
            fontStyle:     "italic",
            fontSize:      "clamp(1.1rem, 2vw, 1.6rem)",
            fontWeight:    300,
            color:         "rgba(245,240,232,0.80)",
            letterSpacing: "0.04em",
            marginBottom:  "4px",
          }}>
            Begin your journey to tranquillity.
          </p>

          {/* CTA button */}
          <a
            href="#contact"
            style={{
              fontFamily:    "var(--font-body)",
              fontSize:      "clamp(0.52rem, 0.80vw, 0.66rem)",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color:         "#BC9B6A",
              padding:       "13px 38px",
              border:        "1px solid rgba(188,155,106,0.42)",
              textDecoration: "none",
              display:       "inline-block",
              position:      "relative",
              overflow:      "hidden",
              willChange:    "box-shadow",
            }}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, {
                boxShadow: "0 0 32px rgba(188,155,106,0.28), 0 0 0 1px rgba(188,155,106,0.65)",
                duration: 0.42, ease: "power2.out",
              });
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, {
                boxShadow: "none",
                duration: 0.42, ease: "power2.out",
              });
            }}
          >
            Book a Treatment
          </a>

          {/* Meta line */}
          <span style={{
            fontFamily:    "var(--font-body)",
            fontSize:      "0.52rem",
            letterSpacing: "0.26em",
            textTransform: "uppercase",
            color:         "rgba(188,155,106,0.32)",
          }}>
            3,000 m² · 8 Treatment Rooms · Versace Mosaic Pool
          </span>
        </div>

        {/* ── SCROLL PROGRESS BAR — thin hairline at bottom centre ──── */}
        <div
          style={{
            position:   "absolute",
            bottom:      "clamp(22px, 3.2vh, 32px)",
            left:        "50%",
            transform:   "translateX(-50%)",
            width:       "clamp(70px, 12vw, 120px)",
            height:      "1px",
            background:  "rgba(188,155,106,0.12)",
            zIndex:       10,
            overflow:    "hidden",
          }}
        >
          <div
            ref={barInnerRef}
            style={{
              position:        "absolute",
              inset:            0,
              background:      "linear-gradient(90deg, transparent, rgba(188,155,106,0.75), #BC9B6A)",
              transformOrigin: "left center",
              willChange:      "transform",
            }}
          />
        </div>

        {/* ── BOTTOM-LEFT SECTION LABEL ─────────────────────────────── */}
        <div
          style={{
            position:   "absolute",
            bottom:      "clamp(20px, 3vh, 30px)",
            left:        "clamp(20px, 4vw, 52px)",
            display:    "flex",
            alignItems: "center",
            gap:         "10px",
            zIndex:      10,
          }}
        >
          <div style={{ width: "20px", height: "1px", background: "rgba(188,155,106,0.35)" }} />
          <span style={{
            fontFamily:    "var(--font-body)",
            fontSize:      "0.48rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color:         "rgba(188,155,106,0.35)",
          }}>
            Palazzo Versace · The Spa
          </span>
        </div>

        {/* ── TOP GRADIENT — blend from previous section ────────────── */}
        <div
          style={{
            position:       "absolute",
            top: 0, left: 0, right: 0,
            height:          "22vh",
            background:      "linear-gradient(to bottom, #0a0a0a 0%, transparent 100%)",
            pointerEvents:  "none",
            zIndex:           8,
          }}
        />

        {/* ── BOTTOM GRADIENT — blend into next section ─────────────── */}
        <div
          style={{
            position:       "absolute",
            bottom: 0, left: 0, right: 0,
            height:          "22vh",
            background:      "linear-gradient(to top, #0a0a0a 0%, transparent 100%)",
            pointerEvents:  "none",
            zIndex:           8,
          }}
        />
      </div>
    </section>
  );
}
