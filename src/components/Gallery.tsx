"use client";

import { useEffect, useRef, CSSProperties } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const G = "#BC9B6A";
const PANELS = 6;

const TILE_W  = "29vw";
const TILE_SM = "21.5vw";

/* ─── Image tile ─────────────────────────────────────────────────────────────*/
function CinTile({
  src, alt, title, category, style, reveal = true, pspeed, small = false,
}: {
  src: string; alt: string; title?: string; category?: string;
  style?: CSSProperties; reveal?: boolean; pspeed?: string; small?: boolean;
}) {
  return (
    <div
      className="ct-wrap"
      data-reveal={reveal ? "true" : undefined}
      style={{
        position: "relative",
        width: small ? TILE_SM : TILE_W,
        aspectRatio: "4 / 5",
        flexShrink: 0,
        overflow: "hidden",
        cursor: "pointer",
        ...style,
      }}
    >
      <div className="ct-par" data-pspeed={pspeed} style={{ position: "absolute", inset: 0 }}>
        <div className="ct-scl" style={{ position: "absolute", inset: "-8%" }}>
          <Image src={src} alt={alt} fill className="object-cover"
            sizes="(max-width: 768px) 90vw, 30vw" loading="lazy" />
        </div>
      </div>
      <div className="ct-overlay" />
      {(category || title) && (
        <div className="ct-ov-content">
          {category && <div className="ct-ov-category">{category}</div>}
          {title    && <div className="ct-ov-title">{title}</div>}
        </div>
      )}
      <div className="ct-ring" />
    </div>
  );
}

function GLabel({ children }: { children: React.ReactNode }) {
  return (
    <div data-cin-text style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <div style={{ width: "22px", height: "1px", background: G, flexShrink: 0 }} />
      <span style={{
        fontFamily: "var(--font-body)", fontSize: "0.52rem",
        letterSpacing: "0.32em", textTransform: "uppercase", color: G,
      }}>{children}</span>
    </div>
  );
}

/* ─── Panels ─────────────────────────────────────────────────────────────────*/
function Panel1() {
  return (
    <div className="cin-panel" style={{ width: "100vw", height: "100vh", flexShrink: 0, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: "-6%" }}>
        <Image src="/images/unnamed.webp" alt="Palazzo Versace Dubai"
          fill className="object-cover" sizes="110vw" priority />
      </div>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(108deg, rgba(10,10,10,0.80) 0%, rgba(10,10,10,0.15) 55%, transparent 100%)" }} />
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(to top, rgba(10,10,10,0.88) 0%, transparent 50%)" }} />
      <div data-cin-scale style={{
        position: "absolute", right: "6%", top: "50%", transform: "translateY(-50%)",
        fontFamily: "var(--font-display)", fontSize: "clamp(100px,16vw,220px)",
        fontWeight: 300, color: "transparent",
        WebkitTextStroke: "1px rgba(188,155,106,0.11)",
        lineHeight: 1, userSelect: "none", letterSpacing: "-0.04em", pointerEvents: "none",
      }}>01</div>
      <div style={{ position: "absolute", bottom: "10%", left: "8%", maxWidth: "480px" }}>
        <GLabel>Chapter I — Opening</GLabel>
        <h3 data-cin-text style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(3.8rem, 8vw, 9rem)",
          fontWeight: 300, color: "var(--color-text)", lineHeight: 0.88,
          marginTop: "14px", marginBottom: "18px", letterSpacing: "0.005em",
        }}>
          A World<br /><em style={{ fontStyle: "italic", color: G }}>Apart</em>
        </h3>
        <p data-cin-text style={{
          fontFamily: "var(--font-body)", fontSize: "clamp(0.62rem, 0.78vw, 0.76rem)",
          letterSpacing: "0.16em", textTransform: "uppercase",
          color: "rgba(245,240,232,0.38)", lineHeight: 1.9,
        }}>Where beauty transcends the ordinary</p>
      </div>
    </div>
  );
}

function Panel2() {
  return (
    <div className="cin-panel" style={{ width: "100vw", height: "100vh", flexShrink: 0, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
      <div style={{
        position: "absolute", top: "clamp(24px,4vh,44px)", left: "50%",
        transform: "translateX(-50%)", zIndex: 5,
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
      }}>
        <GLabel>Chapter II — Interiors</GLabel>
        <p data-cin-text style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem,2.2vw,2.6rem)",
          fontWeight: 300, color: "var(--color-text)", textAlign: "center",
          letterSpacing: "0.01em", lineHeight: 1, marginTop: "6px",
        }}>
          Crafted <em style={{ fontStyle: "italic", color: G }}>Perfection</em>
        </p>
      </div>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center",
        justifyContent: "center", gap: "2vw",
      }}>
        <CinTile src="/images/unnamed (2).webp" alt="Suite Interior"
          title="Suite Interior" category="Interiors" pspeed="-0.04" />
        <CinTile src="/images/unnamed (3).webp" alt="Versace Details"
          title="Versace Details" category="Details" />
        <CinTile src="/images/unnamed (4).webp" alt="Pool View"
          title="Pool View" category="Outdoor" pspeed="0.04" />
      </div>
      <div data-cin-scale style={{
        position: "absolute", right: "3%", top: "45%", transform: "translateY(-50%)",
        fontFamily: "var(--font-display)", fontSize: "clamp(80px,12vw,160px)",
        fontWeight: 300, color: "transparent",
        WebkitTextStroke: "1px rgba(188,155,106,0.07)",
        lineHeight: 1, userSelect: "none", pointerEvents: "none",
      }}>02</div>
    </div>
  );
}

function Panel3() {
  return (
    <div className="cin-panel" style={{ width: "100vw", height: "100vh", flexShrink: 0, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center",
        justifyContent: "center", gap: "3vw",
      }}>
        <CinTile src="/images/unnamed (5).webp" alt="Palazzo Suite"
          title="Palazzo Suite" category="Suites" pspeed="-0.05" />
        <div style={{ width: "18vw", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: "14px" }}>
          <div data-cin-scale style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(60px,8vw,100px)",
            fontWeight: 300, color: "transparent",
            WebkitTextStroke: "1px rgba(188,155,106,0.12)",
            lineHeight: 1, userSelect: "none", letterSpacing: "-0.03em",
          }}>03</div>
          <GLabel>Chapter III — Suites</GLabel>
          <p data-cin-text style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem,2.4vw,2.8rem)",
            fontWeight: 300, color: "var(--color-text)", lineHeight: 0.98,
          }}>
            Elevated<br />
            <em style={{ fontStyle: "italic", color: G }}>Living</em>
          </p>
          <p data-cin-text style={{
            fontFamily: "var(--font-body)", fontSize: "clamp(0.62rem,0.75vw,0.72rem)",
            letterSpacing: "0.12em", color: "rgba(245,240,232,0.38)",
            lineHeight: 1.85, textTransform: "uppercase",
          }}>A world where every detail is a Versace signature</p>
        </div>
        <CinTile src="/images/unnamed (6).webp" alt="Suite Detail"
          title="Suite Detail" category="Detail" pspeed="0.05" />
      </div>
      <div style={{
        position: "absolute", bottom: "8%", left: "50%", transform: "translateX(-50%)",
        width: "60px", height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(188,155,106,0.3), transparent)",
        pointerEvents: "none",
      }} />
    </div>
  );
}

function Panel4() {
  return (
    <div className="cin-panel" style={{ width: "100vw", height: "100vh", flexShrink: 0, position: "relative", overflow: "hidden" }}>
      <video autoPlay muted loop playsInline preload="metadata" style={{
        position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
      }}>
        <source src="/videos/video1 (2).mp4" type="video/mp4" />
      </video>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, transparent 25%, transparent 72%, rgba(10,10,10,0.90) 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "9vh", background: "rgba(10,10,10,0.62)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "9vh", background: "rgba(10,10,10,0.62)", pointerEvents: "none" }} />
      <div data-cin-scale style={{
        position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)",
        fontFamily: "var(--font-display)", fontSize: "clamp(80px,12vw,160px)",
        fontWeight: 300, color: "transparent",
        WebkitTextStroke: "1px rgba(188,155,106,0.09)",
        lineHeight: 1, userSelect: "none", pointerEvents: "none",
      }}>04</div>
      <div style={{ position: "absolute", bottom: "13%", left: "8%", maxWidth: "420px" }}>
        <GLabel>Chapter IV — Experience</GLabel>
        <h3 data-cin-text style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(2.8rem, 5.5vw, 6.5rem)",
          fontWeight: 300, color: "var(--color-text)", lineHeight: 0.9,
          marginTop: "14px", marginBottom: "14px",
        }}>
          Living<br /><em style={{ fontStyle: "italic", color: G }}>the Dream</em>
        </h3>
        <p data-cin-text style={{
          fontFamily: "var(--font-body)", fontSize: "clamp(0.62rem, 0.78vw, 0.76rem)",
          letterSpacing: "0.14em", textTransform: "uppercase",
          color: "rgba(245,240,232,0.40)", lineHeight: 1.85,
        }}>Every moment is a scene written in gold</p>
      </div>
    </div>
  );
}

function Panel5() {
  return (
    <div className="cin-panel" style={{ width: "100vw", height: "100vh", flexShrink: 0, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
      <div style={{
        position: "absolute", bottom: "clamp(20px,3.5vh,38px)", left: "50%",
        transform: "translateX(-50%)", zIndex: 5, textAlign: "center",
      }}>
        <GLabel>Chapter V — Spaces</GLabel>
      </div>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center",
        justifyContent: "center", gap: "2vw",
      }}>
        <CinTile src="/images/unnamed (7).webp" alt="Room Interior"
          title="Room Interior" category="Room" pspeed="-0.04" />
        <CinTile src="/images/unnamed (8).webp" alt="Architecture"
          title="Architecture" category="Architecture" />
        <CinTile src="/images/unnamed (9).webp" alt="City View"
          title="City View" category="Cityview" pspeed="0.04" />
      </div>
      <div data-cin-scale style={{
        position: "absolute", right: "3%", bottom: "15%",
        fontFamily: "var(--font-display)", fontSize: "clamp(70px,10vw,130px)",
        fontWeight: 300, color: "transparent",
        WebkitTextStroke: "1px rgba(188,155,106,0.07)",
        lineHeight: 1, userSelect: "none", pointerEvents: "none",
      }}>05</div>
      <div style={{ position: "absolute", right: "4%", top: "50%", transform: "translateY(-50%)", textAlign: "right" }}>
        <p data-cin-text style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem,2.2vw,2.6rem)",
          fontWeight: 300, color: "var(--color-text)", lineHeight: 0.98,
        }}>
          Pure<br /><em style={{ fontStyle: "italic", color: G }}>Luxury</em>
        </p>
      </div>
    </div>
  );
}

function Panel6() {
  const tiles = [
    { src: "/images/unnamed (10).webp", alt: "Pool Terrace",  title: "Pool Terrace",  category: "Terrace", pspeed: "-0.03" },
    { src: "/images/unnamed (11).webp", alt: "Lobby",         title: "Grand Lobby",   category: "Lobby",   pspeed: "-0.01" },
    { src: "/images/unnamed (12).webp", alt: "Suite Details", title: "Suite Details", category: "Details", pspeed:  "0.01" },
    { src: "/images/unnamed (13).webp", alt: "Evening View",  title: "Evening View",  category: "Evening", pspeed:  "0.04" },
  ];
  return (
    <div className="cin-panel" style={{ width: "100vw", height: "100vh", flexShrink: 0, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
      <div style={{
        position: "absolute", top: "clamp(22px,3.5vh,40px)", left: "50%",
        transform: "translateX(-50%)", zIndex: 5,
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
      }}>
        <GLabel>Chapter VI — Eternal</GLabel>
        <p data-cin-text style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem,2.2vw,2.6rem)",
          fontWeight: 300, color: "var(--color-text)", textAlign: "center",
          lineHeight: 1, marginTop: "6px",
        }}>
          Eternal <em style={{ fontStyle: "italic", color: G }}>Elegance</em>
        </p>
      </div>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center",
        justifyContent: "center", gap: "1.5vw",
      }}>
        {tiles.map((t) => (
          <CinTile key={t.src} small
            src={t.src} alt={t.alt}
            title={t.title} category={t.category}
            pspeed={t.pspeed}
          />
        ))}
      </div>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(to right, transparent 85%, rgba(10,10,10,0.7) 100%)",
      }} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Gallery
─────────────────────────────────────────────────────────────────────────────*/
export default function Gallery() {
  const sectionRef    = useRef<HTMLElement>(null);
  const introRef      = useRef<HTMLDivElement>(null);
  const galleryWrapRef = useRef<HTMLDivElement>(null);
  const trackRef      = useRef<HTMLDivElement>(null);
  const barRef        = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section     = sectionRef.current;
    const galleryWrap = galleryWrapRef.current;
    const track       = trackRef.current;
    if (!section || !galleryWrap || !track) return;

    const ctx = gsap.context(() => {

      // Skip horizontal scroll GSAP on mobile
      if (window.innerWidth < 768) return;

      /* ── Intro title entrance ──────────────────────────────────── */
      gsap.fromTo(".g-hdr",
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, stagger: 0.14, duration: 1.3, ease: "power3.out",
          scrollTrigger: { trigger: introRef.current, start: "top 78%", once: true },
        }
      );

      /* ── Horizontal scroll — trigger on the gallery wrapper, not the whole section ── */
      const hScroll = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: galleryWrap,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.4,
          invalidateOnRefresh: true,
          onUpdate(self) {
            if (barRef.current) gsap.set(barRef.current, { scaleX: self.progress });
          },
        },
      });

      /* ── Per-panel animations ─────────────────────────────────── */
      gsap.utils.toArray<HTMLElement>(".cin-panel").forEach((panel) => {

        panel.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
          gsap.fromTo(el,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.5, ease: "expo.inOut", delay: i * 0.12,
              scrollTrigger: {
                trigger: panel, containerAnimation: hScroll,
                start: "left 80%", toggleActions: "play none none none",
              },
            }
          );
        });

        panel.querySelectorAll<HTMLElement>("[data-cin-text]").forEach((el, i) => {
          gsap.fromTo(el,
            { opacity: 0, y: 16 },
            {
              opacity: 1, y: 0, duration: 1.0, ease: "power3.out", delay: 0.45 + i * 0.1,
              scrollTrigger: {
                trigger: panel, containerAnimation: hScroll,
                start: "left 78%", toggleActions: "play none none none",
              },
            }
          );
        });

        panel.querySelectorAll<HTMLElement>("[data-cin-scale]").forEach((el) => {
          gsap.fromTo(el,
            { opacity: 0, scale: 0.88 },
            {
              opacity: 1, scale: 1, duration: 1.4, ease: "power2.out",
              scrollTrigger: {
                trigger: panel, containerAnimation: hScroll,
                start: "left 88%", toggleActions: "play none none none",
              },
            }
          );
        });
      });

      /* ── Horizontal parallax on tiles ─────────────────────────── */
      gsap.utils.toArray<HTMLElement>("[data-pspeed]").forEach((el) => {
        const speed = parseFloat(el.dataset.pspeed ?? "0");
        if (speed === 0) return;
        gsap.to(el, {
          x: () => (track.scrollWidth - window.innerWidth) * speed * 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: galleryWrap, start: "top top", end: "bottom bottom",
            scrub: 1, invalidateOnRefresh: true,
          },
        });
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      style={{
        height: `${(PANELS + 1) * 100}vh`,
        background: "#0a0a0a",
        position: "relative",
      }}
    >
      {/* ── INTRO — dedicated full-screen title area ─────────────── */}
      <div
        ref={introRef}
        style={{
          height: "100vh",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 clamp(22px, 4.5vw, 68px) clamp(72px, 10vh, 110px)",
          overflow: "hidden",
        }}
      >
        {/* Subtle top vignette to separate from previous section */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "30%",
          background: "linear-gradient(to bottom, rgba(10,10,10,0.6), transparent)",
          pointerEvents: "none",
        }} />

        {/* Label */}
        <div
          className="g-hdr"
          style={{
            display: "flex", alignItems: "center", gap: "12px",
            marginBottom: "clamp(20px, 3vh, 32px)",
          }}
        >
          <div style={{ width: "30px", height: "1px", background: G }} />
          <span style={{
            fontFamily: "var(--font-body)", fontSize: "0.54rem",
            letterSpacing: "0.34em", textTransform: "uppercase", color: G,
          }}>
            Visual Journey
          </span>
        </div>

        {/* Main heading */}
        <h2
          className="g-hdr"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(4.5rem, 10vw, 12rem)",
            fontWeight: 300,
            color: "var(--color-text)",
            lineHeight: 0.88,
            letterSpacing: "0.01em",
            marginBottom: "clamp(28px, 4vh, 48px)",
          }}
        >
          Gallery
        </h2>

        {/* Supporting line */}
        <p
          className="g-hdr"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.72rem, 0.85vw, 0.85rem)",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(245,240,232,0.32)",
            lineHeight: 1,
          }}
        >
          A visual story of extraordinary living
        </p>

        {/* Scroll cue — bottom right */}
        <div style={{
          position: "absolute",
          right: "clamp(22px, 4.5vw, 68px)",
          bottom: "clamp(28px, 4vh, 48px)",
          display: "flex", alignItems: "center", gap: "10px",
          pointerEvents: "none",
        }}>
          <span style={{
            fontFamily: "var(--font-body)", fontSize: "0.48rem",
            letterSpacing: "0.3em", textTransform: "uppercase",
            color: "rgba(188,155,106,0.36)",
          }}>Scroll to Explore</span>
          <div style={{
            width: "34px", height: "1px", overflow: "hidden",
            background: "rgba(188,155,106,0.14)", position: "relative",
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0, height: "100%",
              width: "36%", background: G,
              animation: "g-sweep 2s ease-in-out infinite",
            }} />
          </div>
        </div>
      </div>

      {/* ── Mobile gallery — shown only on small screens ─────────── */}
      <div className="gallery-mobile">
        <div style={{ padding: "clamp(40px, 6vh, 60px) clamp(20px, 5vw, 40px) clamp(80px, 10vh, 120px)", background: "#0a0a0a" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(8px, 2vw, 16px)" }}>
            {[
              { src: "/images/unnamed (2).webp", title: "Suite Interior", category: "Interiors" },
              { src: "/images/unnamed (3).webp", title: "Versace Details", category: "Details" },
              { src: "/images/unnamed (4).webp", title: "Pool View", category: "Outdoor" },
              { src: "/images/unnamed (5).webp", title: "Palazzo Suite", category: "Suites" },
              { src: "/images/unnamed (6).webp", title: "Suite Detail", category: "Detail" },
              { src: "/images/unnamed (7).webp", title: "Room Interior", category: "Room" },
              { src: "/images/unnamed (8).webp", title: "Architecture", category: "Architecture" },
              { src: "/images/unnamed (9).webp", title: "City View", category: "Cityview" },
              { src: "/images/unnamed (10).webp", title: "Pool Terrace", category: "Terrace" },
              { src: "/images/unnamed (11).webp", title: "Grand Lobby", category: "Lobby" },
              { src: "/images/unnamed (12).webp", title: "Suite Details", category: "Details" },
              { src: "/images/unnamed (13).webp", title: "Evening View", category: "Evening" },
            ].map((item) => (
              <div key={item.src} style={{ position: "relative", aspectRatio: "4/5", overflow: "hidden" }}>
                <Image src={item.src} alt={item.title} fill className="object-cover" sizes="50vw" loading="lazy" />
                {/* Always-visible subtle overlay on mobile */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(10,10,10,0.80) 0%, rgba(10,10,10,0.2) 40%, transparent 70%)",
                  pointerEvents: "none",
                }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 10px" }}>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "0.44rem", letterSpacing: "0.26em", textTransform: "uppercase", color: "#BC9B6A", marginBottom: "4px" }}>{item.category}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(0.8rem, 3.5vw, 1.1rem)", fontWeight: 300, color: "rgba(245,240,232,0.88)", lineHeight: 1.1 }}>{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── GALLERY — sticky horizontal scroll area ───────────────── */}
      <div className="gallery-desktop">
      <div
        ref={galleryWrapRef}
        style={{ height: `${PANELS * 100}vh`, position: "relative" }}
      >
        {/* Progress bar */}
        <div style={{
          position: "sticky", top: 0, height: "1px",
          background: "rgba(188,155,106,0.08)", zIndex: 30, pointerEvents: "none",
        }}>
          <div ref={barRef} style={{
            height: "100%", background: G,
            transformOrigin: "left center", transform: "scaleX(0)", willChange: "transform",
          }} />
        </div>

        {/* Sticky viewport */}
        <div style={{
          position: "sticky", top: 0, height: "100vh",
          overflow: "hidden", marginTop: "-1px",
        }}>
          {/* Horizontal track */}
          <div ref={trackRef} style={{ display: "flex", height: "100vh", willChange: "transform" }}>
            <Panel1 />
            <Panel2 />
            <Panel3 />
            <Panel4 />
            <Panel5 />
            <Panel6 />
          </div>
        </div>
      </div>
      </div>{/* end gallery-desktop */}

      <style>{`
        @media (max-width: 767px) {
          #gallery { height: auto !important; }
          .gallery-mobile { display: block !important; }
          .gallery-desktop { display: none !important; }
        }
        @media (min-width: 768px) {
          .gallery-mobile { display: none !important; }
        }

        @keyframes g-sweep {
          0%   { transform: translateX(-120%); }
          100% { transform: translateX(380%); }
        }

        .ct-scl {
          transition: transform 1.2s cubic-bezier(0.25, 0.1, 0.25, 1);
          will-change: transform;
        }
        .ct-wrap:hover .ct-scl { transform: scale(1.07) !important; }

        .ct-overlay {
          position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(
            to top,
            rgba(10,10,10,0.90) 0%,
            rgba(10,10,10,0.50) 40%,
            rgba(10,10,10,0.12) 100%
          );
          opacity: 0;
          transition: opacity 0.55s ease;
        }
        .ct-wrap:hover .ct-overlay { opacity: 1; }

        .ct-ov-content {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: clamp(18px, 2vw, 28px) clamp(16px, 1.8vw, 24px);
          pointer-events: none;
        }

        .ct-ov-category {
          font-family: var(--font-body);
          font-size: 0.5rem;
          letter-spacing: 0.30em;
          text-transform: uppercase;
          color: #BC9B6A;
          margin-bottom: 7px;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.42s ease 0.06s, transform 0.42s ease 0.06s;
        }
        .ct-wrap:hover .ct-ov-category { opacity: 1; transform: translateY(0); }

        .ct-ov-title {
          font-family: var(--font-display);
          font-size: clamp(1.05rem, 1.7vw, 1.55rem);
          font-weight: 300;
          color: rgba(245,240,232,0.92);
          letter-spacing: 0.015em;
          line-height: 1.05;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.42s ease 0.15s, transform 0.42s ease 0.15s;
        }
        .ct-wrap:hover .ct-ov-title { opacity: 1; transform: translateY(0); }

        .ct-ring {
          position: absolute; inset: 0; pointer-events: none;
          border: 1px solid transparent;
          transition: border-color 0.55s ease;
        }
        .ct-wrap:hover .ct-ring { border-color: rgba(188,155,106,0.38); }

        .ct-par { will-change: transform; }
      `}</style>
    </section>
  );
}
