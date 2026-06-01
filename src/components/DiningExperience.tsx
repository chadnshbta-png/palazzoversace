"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const G = "#BC9B6A";

const VENUES = [
  {
    name: "Vanitas",
    type: "Italian Fine Dining",
    description:
      "Named after Versace's iconic perfume, Vanitas is the jewel of Palazzo Versace's dining constellation. Authentic Italian cuisine elevated to haute cuisine — where each dish is a composition of flavors as intricate as Versace's designs.",
    details: ["Dress Code: Smart Elegant", "Open: 7pm – 11pm", "Indoor & Terrace"],
    accent: "01",
    image: "/images/unnamed (4).webp",
    video: null as string | null,
  },
  {
    name: "Mosaico",
    type: "All-Day Dining",
    description:
      "A mosaic of Mediterranean flavors, Mosaico brings together the finest seasonal ingredients in a setting of breathtaking beauty. Breakfast through dinner — each meal a celebration of life's simple, exquisite pleasures.",
    details: ["Breakfast: 7am – 11am", "Lunch: 1pm – 3:30pm", "Dinner: 7pm – 11pm"],
    accent: "02",
    image: "/images/unnamed (7).webp",
    video: null as string | null,
  },
  {
    name: "Enigma",
    type: "Private Dining",
    description:
      "For those moments that demand absolute perfection, Enigma offers an intimate private dining experience unlike any other. A curated menu, a dedicated team, and a setting that exists solely to make your moment unforgettable.",
    details: ["By Reservation", "Capacity: 2 – 12", "Custom Menus"],
    accent: "03",
    image: "/images/unnamed (10).webp",
    video: null as string | null,
  },
  {
    name: "Q's Bar & Lounge",
    type: "Cocktail Bar",
    description:
      "Where Dubai's discerning socialites gather as the sun sets over the Creek. Q's serves inventive cocktails and light bites in an atmosphere that's equal parts drama and effortless cool — the perfect prelude to any evening.",
    details: ["Daily: 6pm – 2am", "Live Entertainment", "Private Events"],
    accent: "04",
    image: null as string | null,
    video: "/videos/video1 (2).mp4",
  },
];

export default function DiningExperience() {
  const sectionRef      = useRef<HTMLElement>(null);
  const wrapRef         = useRef<HTMLDivElement>(null);
  const scaleRef        = useRef<HTMLDivElement>(null);
  const videoRef        = useRef<HTMLVideoElement>(null);
  const venuesPinRef    = useRef<HTMLDivElement>(null);
  const venuesStickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {

      /* ── INTRO: PALAZZOVERSACE zoom → DINING reveal ─────────────── */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.6,
        },
      });

      tl.to(scaleRef.current, { scale: 7, ease: "power1.in", duration: 0.58 }, 0);
      tl.to(videoRef.current, { opacity: 1, ease: "power2.inOut", duration: 0.46 }, 0.06);
      tl.to(".dine-outline", { opacity: 0, ease: "power2.in", duration: 0.30 }, 0.36);
      tl.to(".dine-label",   { opacity: 1, y: 0, filter: "blur(0px)", ease: "power3.out", duration: 0.22 }, 0.70);
      tl.to(".dine-heading", { opacity: 1, y: 0, filter: "blur(0px)", ease: "power3.out", duration: 0.26 }, 0.78);
      tl.to(".dine-desc",    { opacity: 1, y: 0, filter: "blur(0px)", ease: "power3.out", duration: 0.22 }, 0.86);

      /* ── VENUES: fullscreen pinned scroll journey ────────────────── */
      const venuesPin    = venuesPinRef.current;
      const venuesSticky = venuesStickyRef.current;
      if (!venuesPin || !venuesSticky) return;

      const vSlides = Array.from(
        venuesSticky.querySelectorAll<HTMLElement>(".venue-slide")
      );

      // Initial state: slides 1-3 invisible, children pre-staged
      vSlides.slice(1).forEach((slide) => {
        gsap.set(slide, { autoAlpha: 0 });
        const lc = slide.querySelector<HTMLElement>(".v-left-content");
        const rm = slide.querySelector<HTMLElement>(".v-right-media");
        if (lc) gsap.set(lc, { opacity: 0, y: 60, filter: "blur(10px)" });
        if (rm) gsap.set(rm, { opacity: 0, scale: 1.04 });
      });

      const dots = Array.from(
        venuesSticky.querySelectorAll<HTMLElement>(".v-progress-dot")
      );

      const vTl = gsap.timeline({
        scrollTrigger: {
          trigger: venuesPin,
          start: "top top",
          end: "bottom bottom",
          scrub: 2,
          onUpdate(self) {
            const prog   = self.progress * (vSlides.length - 1);
            const active = Math.min(Math.round(prog), vSlides.length - 1);
            dots.forEach((dot, i) => {
              dot.style.background = i === active ? G : "rgba(188,155,106,0.2)";
              dot.style.height     = i === active ? "36px" : "18px";
            });
          },
        },
      });

      for (let i = 0; i < vSlides.length - 1; i++) {
        const from = vSlides[i];
        const to   = vSlides[i + 1];
        const t    = i;

        const fromLC = from.querySelector<HTMLElement>(".v-left-content");
        const fromRM = from.querySelector<HTMLElement>(".v-right-media");
        const toLC   = to.querySelector<HTMLElement>(".v-left-content");
        const toRM   = to.querySelector<HTMLElement>(".v-right-media");

        // ── PHASE 1: EXIT — outgoing clears the stage (t → t+0.44) ──
        // Text exits: drifts up, blurs out, fades
        if (fromLC) vTl.to(fromLC, {
          opacity: 0, y: -48, filter: "blur(8px)",
          duration: 0.40, ease: "power2.in",
        }, t);
        // Image exits: scales slightly, fades
        if (fromRM) vTl.to(fromRM, {
          opacity: 0, scale: 1.06,
          duration: 0.42,
        }, t);
        // Hide the outgoing slide completely — stage is empty
        vTl.set(from, { autoAlpha: 0 }, t + 0.45);

        // ── PHASE 2: ENTER — incoming owns the stage (t+0.53 → t+1.0) ─
        // Reveal the incoming slide (parent becomes visible)
        vTl.set(to, { autoAlpha: 1 }, t + 0.53);
        // Image enters first: fades in, scale settles
        if (toRM) vTl.to(toRM, {
          opacity: 1, scale: 1,
          duration: 0.36, ease: "power2.out",
        }, t + 0.55);
        // Text enters after image: drifts up, blur clears
        if (toLC) vTl.to(toLC, {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 0.36, ease: "power3.out",
        }, t + 0.66);
      }

    }, section);

    return () => ctx.revert();
  }, []);

  const bigTextStyle: React.CSSProperties = {
    fontFamily: "var(--font-display)",
    fontSize: "clamp(15vw, 19vw, 22vw)",
    fontWeight: 300,
    letterSpacing: "0.06em",
    lineHeight: 1,
    userSelect: "none",
    display: "block",
    textAlign: "center",
    whiteSpace: "nowrap",
  };

  return (
    <section ref={sectionRef} id="dining" style={{ background: "#0a0a0a" }}>

      {/* ── INTRO: PALAZZOVERSACE → DINING (unchanged) ─────────────── */}
      <div ref={wrapRef} style={{ height: "400vh", position: "relative" }}>
        <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>

          <video
            ref={videoRef}
            autoPlay muted loop playsInline preload="metadata"
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              objectFit: "cover",
              opacity: 0.10,
              willChange: "opacity",
            }}
          >
            <source src="/videos/video1 (1).mp4" type="video/mp4" />
          </video>

          <div style={{
            position: "absolute", inset: 0, zIndex: 1,
            background: "rgba(10,10,10,0.52)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", inset: 0, zIndex: 2,
            background: "radial-gradient(ellipse at center, transparent 40%, rgba(10,10,10,0.65) 100%)",
            pointerEvents: "none",
          }} />

          <div
            ref={scaleRef}
            style={{
              position: "absolute", inset: 0, zIndex: 4,
              transformOrigin: "50% 50%",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              gap: "0.04em",
              willChange: "transform",
            }}
          >
            <span className="dine-outline" style={{ ...bigTextStyle, color: "transparent", WebkitTextStroke: `1px ${G}` }}>PALAZZO</span>
            <span className="dine-outline" style={{ ...bigTextStyle, color: "transparent", WebkitTextStroke: `1px ${G}` }}>VERSACE</span>
          </div>

          <div style={{
            position: "absolute", inset: 0, zIndex: 5,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            textAlign: "center",
            padding: "clamp(80px,14vh,140px) clamp(20px,6vw,80px) 0",
            pointerEvents: "none",
          }}>
            <div className="dine-label" style={{
              display: "flex", alignItems: "center", gap: "16px",
              marginBottom: "clamp(14px,2vh,26px)",
              opacity: 0, filter: "blur(8px)", transform: "translateY(24px)",
            }}>
              <div style={{ width: "44px", height: "1px", background: G }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.54rem", letterSpacing: "0.34em", textTransform: "uppercase", color: G }}>
                Culinary Excellence
              </span>
              <div style={{ width: "44px", height: "1px", background: G }} />
            </div>

            <h2 className="dine-heading" style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3.5rem,8vw,9rem)",
              fontWeight: 300, color: "var(--color-text)",
              letterSpacing: "0.06em", lineHeight: 1,
              marginBottom: "clamp(14px,2vh,24px)",
              opacity: 0, filter: "blur(10px)", transform: "translateY(28px)",
            }}>
              DINING
            </h2>

            <p className="dine-desc" style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.82rem,1.1vw,1rem)",
              lineHeight: 1.88, letterSpacing: "0.06em",
              color: "rgba(245,240,232,0.6)",
              maxWidth: "480px",
              opacity: 0, filter: "blur(8px)", transform: "translateY(24px)",
            }}>
              A culinary journey through the finest flavors — where every table tells a story of passion and perfection
            </p>
          </div>

          <div style={{
            position: "absolute", bottom: "clamp(22px,4vh,42px)",
            left: "50%", transform: "translateX(-50%)",
            zIndex: 10, pointerEvents: "none",
            display: "flex", flexDirection: "column", alignItems: "center", gap: "10px",
          }}>
            <span style={{ fontFamily: "var(--font-body)", fontSize: "0.5rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "rgba(188,155,106,0.40)" }}>
              Scroll
            </span>
            <div style={{
              width: "1px", height: "32px",
              background: `linear-gradient(to bottom, ${G}, transparent)`,
              animation: "dine-hint 1.8s ease-in-out infinite",
            }} />
          </div>
        </div>
      </div>

      {/* ── VENUES: fullscreen pinned cinematic journey ─────────────── */}
      <div ref={venuesPinRef} style={{ height: "400vh", position: "relative" }}>
        <div
          ref={venuesStickyRef}
          style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}
        >

          {VENUES.map((venue, i) => (
            <div
              key={venue.name}
              className="venue-slide"
              style={{
                position: "absolute", inset: 0,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                opacity: i === 0 ? 1 : 0,
                visibility: i === 0 ? "visible" : "hidden",
              }}
            >
              {/* LEFT: cinematic media */}
              <div style={{ position: "relative", overflow: "hidden" }}>
                {venue.video ? (
                  <video
                    className="v-right-media"
                    autoPlay muted loop playsInline
                    style={{
                      position: "absolute", inset: 0,
                      width: "100%", height: "100%",
                      objectFit: "cover",
                      transformOrigin: "center center",
                    }}
                  >
                    <source src={venue.video} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    className="v-right-media"
                    src={venue.image!}
                    alt={venue.name}
                    style={{
                      position: "absolute", inset: 0,
                      width: "100%", height: "100%",
                      objectFit: "cover",
                      transformOrigin: "center center",
                    }}
                  />
                )}

                {/* Right-edge blend with content panel */}
                <div style={{
                  position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
                  background: "linear-gradient(to left, #0a0a0a 0%, rgba(10,10,10,0.25) 22%, transparent 50%)",
                }} />
                {/* Atmospheric film grade */}
                <div style={{
                  position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
                  background: "rgba(10,10,10,0.20)",
                }} />
                {/* Bottom vignette */}
                <div style={{
                  position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
                  background: "linear-gradient(to top, rgba(10,10,10,0.55) 0%, transparent 55%)",
                }} />
              </div>

              {/* RIGHT: content panel */}
              <div style={{
                position: "relative",
                display: "flex", flexDirection: "column", justifyContent: "center",
                padding: "0 clamp(36px, 6vw, 110px)",
                overflow: "hidden",
                background: "#0a0a0a",
              }}>

                {/* Oversized ghost number */}
                <div style={{
                  position: "absolute",
                  bottom: "-0.14em", left: "-0.04em",
                  fontFamily: "var(--font-display)",
                  fontSize: "42vw",
                  fontWeight: 700,
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(188,155,106,0.065)",
                  lineHeight: 1,
                  userSelect: "none",
                  pointerEvents: "none",
                  zIndex: 0,
                  letterSpacing: "-0.02em",
                }}>
                  {venue.accent}
                </div>

                {/* Editorial content */}
                <div className="v-left-content" style={{ position: "relative", zIndex: 1 }}>

                  {/* Category label */}
                  <div style={{
                    display: "flex", alignItems: "center", gap: "14px",
                    marginBottom: "clamp(18px, 2.5vh, 26px)",
                  }}>
                    <div style={{ width: "26px", height: "1px", background: G, flexShrink: 0 }} />
                    <span style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.52rem",
                      letterSpacing: "0.32em",
                      textTransform: "uppercase",
                      color: G,
                    }}>
                      {venue.type}
                    </span>
                  </div>

                  {/* Restaurant name — the hero */}
                  <h3 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2.2rem, 7vw, 8rem)",
                    fontWeight: 300,
                    color: "var(--color-text)",
                    letterSpacing: "0.01em",
                    lineHeight: 0.88,
                    marginBottom: "clamp(24px, 3.5vh, 38px)",
                  }}>
                    {venue.name}
                  </h3>

                  {/* Description */}
                  <p style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(0.78rem, 0.9vw, 0.9rem)",
                    lineHeight: 1.92,
                    letterSpacing: "0.05em",
                    color: "rgba(245,240,232,0.48)",
                    maxWidth: "340px",
                    marginBottom: "clamp(24px, 3vh, 36px)",
                  }}>
                    {venue.description}
                  </p>

                  {/* Micro details — editorial, no buttons */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                    {venue.details.map((d) => (
                      <span key={d} style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.58rem",
                        letterSpacing: "0.24em",
                        textTransform: "uppercase",
                        color: "rgba(188,155,106,0.42)",
                      }}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Venue progress — vertical tick marks (left edge, over image) */}
          <div style={{
            position: "absolute",
            left: "clamp(22px, 2.8vw, 44px)",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            zIndex: 20,
          }}>
            {VENUES.map((_, i) => (
              <div
                key={i}
                className="v-progress-dot"
                style={{
                  width: "1px",
                  height: i === 0 ? "36px" : "18px",
                  background: i === 0 ? G : "rgba(188,155,106,0.22)",
                  transition: "height 0.35s ease, background 0.35s ease",
                }}
              />
            ))}
          </div>

          {/* Section label — bottom right, inside content panel */}
          <div style={{
            position: "absolute",
            right: "clamp(22px, 2.8vw, 44px)",
            bottom: "clamp(28px, 4vh, 48px)",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}>
            <div style={{ width: "20px", height: "1px", background: "rgba(188,155,106,0.28)" }} />
            <span style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.5rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "rgba(188,155,106,0.32)",
            }}>
              Culinary Excellence
            </span>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes dine-hint {
          0%   { transform: scaleY(0); transform-origin: top; opacity: 1; }
          100% { transform: scaleY(1); transform-origin: top; opacity: 0; }
        }

        @media (max-width: 767px) {
          /* Venues: stack image on top, content below */
          .venue-slide {
            grid-template-columns: 1fr !important;
            grid-template-rows: 52vh 48vh !important;
          }
        }
      `}</style>
    </section>
  );
}
