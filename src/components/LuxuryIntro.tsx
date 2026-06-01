"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Content ──────────────────────────────────────────────────────────────── */
const TITLE_WORDS = ["WHERE", "ITALIAN", "ELEGANCE", "MEETS", "DUBAI", "OPULENCE"];

const SUBTITLE =
  "A sanctuary crafted for those who demand the extraordinary — where every detail whispers of another world, and luxury is the only language spoken.";

const TAGS = [
  "215 Rooms & Suites",
  "Dubai Creek",
  "Since 2008",
  "World's First Fashion Hotel",
];

/* ─── Ambient particle type ─────────────────────────────────────────────────── */
interface Particle {
  x: number;
  y: number;
  r: number;
  base: number;
  speed: number;
  drift: number;
  phase: number;
}

export default function LuxuryIntro() {
  const sectionRef  = useRef<HTMLElement>(null);
  const stickyRef   = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const glowRef     = useRef<HTMLDivElement>(null);
  const canvasRef   = useRef<HTMLCanvasElement>(null);

  /* ── Ambient floating particle canvas ─────────────────────────────────────── */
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

    /* 65 particles — very lightweight, gold dust feel */
    const particles: Particle[] = Array.from({ length: 65 }, () => ({
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * 1.5 + 0.25,
      base:  Math.random() * 0.11 + 0.02,
      speed: Math.random() * 0.28 + 0.06,
      drift: (Math.random() - 0.5) * 0.18,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf: number;
    let active = false;
    let t = 0;

    const draw = () => {
      if (!active) return;
      ctx.clearRect(0, 0, W, H);
      t += 0.004;

      for (const p of particles) {
        p.y -= p.speed;
        p.x += p.drift;

        if (p.y < -4)     { p.y = H + 4; p.x = Math.random() * W; }
        if (p.x < -4)       p.x = W + 4;
        if (p.x > W + 4)    p.x = -4;

        const a = p.base * (0.4 + 0.6 * Math.sin(t + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(188,155,106,${a.toFixed(3)})`;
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

  /* ── GSAP scroll-driven cinematic timeline ────────────────────────────────── */
  useEffect(() => {
    const section = sectionRef.current;
    const sticky  = stickyRef.current;
    if (!section || !sticky) return;

    const ctx = gsap.context(() => {

      const isMobile = window.innerWidth < 768;

      /* ---- Set initial hidden states ---- */
      gsap.set(".ci-label",       { opacity: 0, y: 16 });
      gsap.set(".ci-div-top",     { scaleX: 0 });
      /* words: blur removed from initial set so GSAP doesn't fight browser paint;
         will be animated via tween below */
      gsap.set(".ci-word",        { opacity: 0, y: 72, filter: "blur(22px)" });
      gsap.set(headlineRef.current, { letterSpacing: isMobile ? "0.15em" : "0.46em" });
      gsap.set(glowRef.current,   { opacity: 0, scale: 0.72 });
      gsap.set(".ci-sub-word",    { opacity: 0, y: 20 });
      gsap.set(".ci-tag",         { opacity: 0 });
      gsap.set(".ci-div-bottom",  { scaleX: 0, opacity: 0 });

      /* ---- Main scroll-driven timeline ---- */
      /*
        scrub: 2.5  →  very slow, luxurious catch-up feel.
        Timeline positions (0–1) are mapped across the full 150 vh of scroll
        that exists between "section top = viewport top" and "section bottom = viewport bottom".
      */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start:   "top top",
          end:     "bottom bottom",
          scrub:   2.5,
        },
      });

      /* [0.00] Label + top hairlines ─────────────────────────────────────── */
      tl.to(".ci-label",   { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }, 0);
      tl.to(".ci-div-top", {
        scaleX: 1, duration: 0.38, ease: "power3.out",
        stagger: { each: 0.05, from: "center" },
      }, 0.02);

      /* [0.02] Headline letter-spacing normalises across the full reveal ─── */
      tl.to(headlineRef.current, {
        letterSpacing: "0.055em",
        duration: 0.70,
        ease: "power2.inOut",
      }, 0.02);

      /* [0.06–0.60] Words surface one by one ─────────────────────────────── */
      const wordEls = sticky.querySelectorAll<HTMLElement>(".ci-word");
      const nWords  = wordEls.length;

      wordEls.forEach((el, i) => {
        const pos = 0.06 + (i / nWords) * 0.50;
        tl.to(el, {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.28,
          ease: "power3.out",
        }, pos);
      });

      /* [0.22] Radial gold glow blooms behind the text ───────────────────── */
      tl.to(glowRef.current, {
        opacity: 1, scale: 1,
        duration: 0.35, ease: "power2.out",
      }, 0.22);

      /* [0.60] Glow softens as attention shifts to subtitle ──────────────── */
      tl.to(glowRef.current, {
        opacity: 0.45,
        duration: 0.20, ease: "power1.inOut",
      }, 0.62);

      /* [0.60–0.80] Subtitle words emerge word by word ───────────────────── */
      const subEls = sticky.querySelectorAll<HTMLElement>(".ci-sub-word");
      const nSub   = subEls.length;

      subEls.forEach((el, i) => {
        const pos = 0.61 + (i / nSub) * 0.17;
        tl.to(el, {
          opacity: 1, y: 0,
          duration: 0.14, ease: "power2.out",
        }, pos);
      });

      /* [0.75] Tags fade in with micro-stagger ───────────────────────────── */
      tl.to(".ci-tag", {
        opacity: 1, duration: 0.13,
        stagger: 0.04, ease: "power2.out",
      }, 0.76);

      /* [0.83] Bottom hairline draws from centre ─────────────────────────── */
      tl.to(".ci-div-bottom", {
        scaleX: 1, opacity: 1,
        duration: 0.20, ease: "power3.out",
      }, 0.83);

      /* [0.87–1.00] Exit — entire panel drifts up and dissolves ────────────
         This is the "parallax out" — the sticky content leaves before the
         next section arrives, creating a seamless cinematic handoff.       */
      tl.to(sticky, {
        y: -80,
        opacity: 0,
        duration: 0.13,
        ease: "power2.in",
      }, 0.87);

    }, section);

    return () => ctx.revert();
  }, []);

  /* ── Markup ────────────────────────────────────────────────────────────────── */
  const subtitleWords = SUBTITLE.split(" ");

  return (
    <section
      ref={sectionRef}
      style={{ height: "250vh", position: "relative" }}
    >
      {/* ── Sticky viewport ─────────────────────────────────────────────── */}
      <div
        ref={stickyRef}
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: "var(--color-bg)",
          willChange: "transform, opacity",
        }}
      >
        {/* Ambient particle canvas */}
        <canvas
          ref={canvasRef}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        />

        {/* Radial gold glow — sits behind all text */}
        <div
          ref={glowRef}
          style={{
            position: "absolute",
            width:  "min(90vw, 960px)",
            height: "min(70vh, 680px)",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(188,155,106,0.16) 0%, rgba(188,155,106,0.05) 42%, transparent 70%)",
            pointerEvents: "none",
            willChange: "transform, opacity",
          }}
        />

        {/* Decorative vertical hairlines */}
        {(["left", "right"] as const).map((side) => (
          <div
            key={side}
            style={{
              position: "absolute",
              [side]: "clamp(18px, 4.5vw, 72px)",
              top: 0,
              bottom: 0,
              width: "1px",
              background:
                "linear-gradient(to bottom, transparent 0%, rgba(188,155,106,0.20) 35%, rgba(188,155,106,0.20) 65%, transparent 100%)",
              pointerEvents: "none",
            }}
          />
        ))}

        {/* ── Centred content ─────────────────────────────────────────────── */}
        <div
          style={{
            position: "relative",
            textAlign: "center",
            padding: "0 clamp(22px, 6vw, 96px)",
            maxWidth: "1240px",
            width: "100%",
            zIndex: 1,
          }}
        >
          {/* ── Label row ─────────────────────────────────────────────────── */}
          <div
            className="ci-label"
            style={{
              marginBottom: "clamp(28px, 5vh, 56px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "22px",
            }}
          >
            <div
              className="ci-div-top"
              style={{
                height: "1px",
                width: "clamp(40px, 9vw, 110px)",
                background: "linear-gradient(90deg, transparent, #BC9B6A)",
                transformOrigin: "right center",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.55rem, 0.82vw, 0.68rem)",
                letterSpacing: "0.38em",
                textTransform: "uppercase",
                color: "var(--color-gold)",
              }}
            >
              The Versace Legacy
            </span>
            <div
              className="ci-div-top"
              style={{
                height: "1px",
                width: "clamp(40px, 9vw, 110px)",
                background: "linear-gradient(90deg, #BC9B6A, transparent)",
                transformOrigin: "left center",
              }}
            />
          </div>

          {/* ── Cinematic headline ────────────────────────────────────────── */}
          {/*
            - letterSpacing is animated by GSAP on this container (0.46em → 0.055em)
            - Each .ci-word inside has its own blur + y + opacity animation
            The combination feels like the text "focuses in" from an extreme
            wide-track dissolve, one word at a time.
          */}
          <div
            ref={headlineRef}
            style={{
              marginBottom: "clamp(20px, 3.5vh, 40px)",
              lineHeight: 1.06,
              willChange: "letter-spacing",
            }}
          >
            {TITLE_WORDS.map((word, i) => (
              <span
                key={i}
                className="ci-word"
                style={{
                  display: "inline-block",
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.4rem, 6.2vw, 7.8rem)",
                  fontWeight: 300,
                  color: "var(--color-text)",
                  marginRight: "0.22em",
                  marginBottom: "0.08em",
                  willChange: "transform, opacity, filter",
                }}
              >
                {word}
              </span>
            ))}
          </div>

          {/* ── Subtitle ──────────────────────────────────────────────────── */}
          <div
            style={{
              maxWidth: "640px",
              margin: "0 auto clamp(28px, 4vh, 48px)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.78rem, 1.05vw, 0.94rem)",
                color: "var(--color-text-secondary)",
                lineHeight: 1.90,
                letterSpacing: "0.06em",
              }}
            >
              {subtitleWords.map((w, i) => (
                <span
                  key={i}
                  className="ci-sub-word"
                  style={{
                    display: "inline-block",
                    marginRight: "0.3em",
                    willChange: "transform, opacity",
                  }}
                >
                  {w}
                </span>
              ))}
            </p>
          </div>

          {/* ── Attribute tags ────────────────────────────────────────────── */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "clamp(10px, 1.8vw, 24px)",
              flexWrap: "wrap",
            }}
          >
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="ci-tag"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(0.48rem, 0.68vw, 0.60rem)",
                  letterSpacing: "0.30em",
                  textTransform: "uppercase",
                  color: "var(--color-text-muted)",
                  padding: "7px 20px",
                  border: "1px solid rgba(188,155,106,0.18)",
                  willChange: "opacity",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* ── Bottom hairline ───────────────────────────────────────────── */}
          <div
            className="ci-div-bottom"
            style={{
              marginTop: "clamp(32px, 5.5vh, 60px)",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(188,155,106,0.45), transparent)",
              width: "clamp(100px, 22vw, 260px)",
              marginLeft: "auto",
              marginRight: "auto",
              transformOrigin: "center",
            }}
          />
        </div>
      </div>
    </section>
  );
}
