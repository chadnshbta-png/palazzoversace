"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const G = "#BC9B6A";

const ROOMS = [
  {
    id: 1,
    category: "Deluxe Collection",
    name: "Premier\nRoom",
    num: "01",
    size: "56 m²",
    view: "Creek View",
    desc: "Immerse yourself in pure Versace aesthetics. A canvas of intricate patterns, rich fabrics, and bespoke furnishings — your private world of Italian luxury overlooking Dubai Creek.",
    features: ["Private Balcony", "Versace Amenities", "Butler Service", "Marble Bathroom"],
    image: "/images/Premier room details - 4.webp",
    alt: "Premier Room",
  },
  {
    id: 2,
    category: "Signature Suites",
    name: "Versace\nClub Room",
    num: "02",
    size: "72 m²",
    view: "Creek & City View",
    desc: "Floor-to-ceiling windows frame panoramic vistas while every surface speaks the language of Versace's iconic Medusa motif. Hospitality elevated to an art form.",
    features: ["Club Lounge Access", "Panoramic Views", "Evening Turndown", "Pillow Menu"],
    image: "/images/Premier Versace Club Room (Creek View).webp",
    alt: "Versace Club Room",
  },
  {
    id: 3,
    category: "Signature Suites",
    name: "Club Room\nLiving Suite",
    num: "03",
    size: "95 m²",
    view: "City Panorama",
    desc: "A separate living area transforms your stay into a residential experience. The grandeur of a private palazzo — walls adorned with signature Versace prints, a lounge for intimate gatherings.",
    features: ["Separate Living Room", "Dining Area", "Walk-in Wardrobe", "Premium Minibar"],
    image: "/images/Premier Versace Club Room City View - Living Area.webp",
    alt: "Club Room Living Suite",
  },
  {
    id: 4,
    category: "Royal Villa",
    name: "The Palazzo\nVilla Suite",
    num: "04",
    size: "340 m²",
    view: "Creek & Pool View",
    desc: "The crown jewel of Palazzo Versace Dubai. A sprawling private sanctuary where Donatella Versace's vision reaches its pinnacle — three bedrooms, private pool, and every indulgence imaginable.",
    features: ["Private Pool", "3 Bedrooms", "Dedicated Butler", "Airport Transfer"],
    image: "/images/_PVH0747.webp",
    alt: "Palazzo Villa Suite",
  },
];

export default function RoomsSuites() {
  const sectionRef  = useRef<HTMLElement>(null);
  const infoLayers  = useRef<(HTMLDivElement | null)[]>([]);
  const imgLayers   = useRef<(HTMLDivElement | null)[]>([]);
  const imgInners   = useRef<(HTMLDivElement | null)[]>([]);
  const dots        = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip all GSAP desktop animations on mobile
    if (typeof window !== "undefined" && window.innerWidth < 768) return;

    const section = sectionRef.current;
    if (!section) return;

    const N = ROOMS.length;

    const ctx = gsap.context(() => {

      /* ── Initial states ─────────────────────────────────────── */
      infoLayers.current.slice(1).forEach(el => el && gsap.set(el, { opacity: 0 }));
      imgLayers.current.slice(1).forEach(el => el && gsap.set(el, { clipPath: "inset(0 0 0 100%)" }));
      imgInners.current.forEach((el, i) => el && gsap.set(el, { scale: i === 0 ? 1.0 : 1.07 }));
      infoLayers.current.forEach((info, i) => {
        if (!info || i === 0) return;
        gsap.set(info.querySelectorAll("[data-rs]"), { opacity: 0, y: 22 });
      });
      dots.current.forEach((d, i) => d && gsap.set(d, {
        width: i === 0 ? "10px" : "4px",
        height: i === 0 ? "10px" : "4px",
        opacity: i === 0 ? 1 : 0.3,
      }));

      /* ── Scrub timeline ─────────────────────────────────────── */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.6,
        },
      });

      for (let i = 0; i < N - 1; i++) {
        const tr = i + 0.68; // transition start within the (N-1)-unit timeline

        /* Current image subtle Ken Burns */
        tl.to(imgInners.current[i]!, { scale: 1.04, ease: "none", duration: 0.7 }, i);

        /* Text exit */
        const curTexts = infoLayers.current[i]!.querySelectorAll("[data-rs]");
        tl.to(curTexts, { opacity: 0, y: -14, stagger: 0.012, duration: 0.14, ease: "power2.in" }, tr);

        /* Progress dots swap */
        if (dots.current[i] && dots.current[i + 1]) {
          tl.to(dots.current[i]!, { width: "4px", height: "4px", opacity: 0.3, duration: 0.18 }, tr);
          tl.to(dots.current[i + 1]!, { width: "10px", height: "10px", opacity: 1, duration: 0.18 }, tr + 0.1);
        }

        /* Image wipe (clip-path from right) */
        tl.fromTo(imgLayers.current[i + 1]!,
          { clipPath: "inset(0 0 0 100%)" },
          { clipPath: "inset(0 0 0 0%)", duration: 0.3, ease: "power3.inOut" },
          tr + 0.05
        );

        /* Info panel swap */
        tl.to(infoLayers.current[i]!, { opacity: 0, duration: 0.14 }, tr + 0.1);
        tl.to(infoLayers.current[i + 1]!, { opacity: 1, duration: 0.1 }, tr + 0.26);

        /* New text enter */
        const nxtTexts = infoLayers.current[i + 1]!.querySelectorAll("[data-rs]");
        tl.to(nxtTexts, { opacity: 1, y: 0, stagger: 0.04, duration: 0.2, ease: "power3.out" }, tr + 0.34);

        /* Next image Ken Burns */
        tl.to(imgInners.current[i + 1]!, { scale: 1.0, ease: "none", duration: 0.65 }, tr + 0.35);
      }

      /* Final room subtle zoom */
      tl.to(imgInners.current[N - 1]!, { scale: 1.04, ease: "none", duration: 0.3 }, N - 0.8);

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="rooms"
      style={{ height: "400vh", background: "#0a0a0a", position: "relative" }}
    >
      {/* ── Mobile layout ─────────────────────────────────────────────── */}
      <div className="rs-mobile">
        <div style={{ paddingTop: "clamp(100px, 14vh, 140px)", paddingBottom: "clamp(60px, 10vh, 100px)", background: "#0a0a0a" }}>

          {/* Section header */}
          <div style={{ padding: "0 clamp(20px, 6vw, 48px)", marginBottom: "clamp(48px, 8vh, 80px)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ width: "24px", height: "1px", background: "#BC9B6A" }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.52rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#BC9B6A" }}>Rooms &amp; Suites</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem, 12vw, 5rem)", fontWeight: 300, color: "var(--color-text)", lineHeight: 0.92, letterSpacing: "0.01em" }}>
              Rooms &amp;<br />Suites
            </h2>
          </div>

          {/* Room cards */}
          {ROOMS.map((room, i) => (
            <div key={room.id} style={{ marginBottom: i < ROOMS.length - 1 ? "clamp(60px, 10vh, 90px)" : 0 }}>
              {/* Full-width image - 4:3 ratio */}
              <div style={{ width: "100%", aspectRatio: "4/3", position: "relative", overflow: "hidden" }}>
                <Image src={room.image} alt={room.alt} fill className="object-cover" sizes="100vw" priority={i === 0} loading={i === 0 ? "eager" : "lazy"} />
                {/* Bottom gradient */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 55%, rgba(10,10,10,0.55))", pointerEvents: "none" }} />
                {/* Ghost room number on image */}
                <div style={{ position: "absolute", bottom: "12px", right: "16px" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem, 10vw, 5rem)", fontWeight: 300, color: "transparent", WebkitTextStroke: "1px rgba(188,155,106,0.35)", lineHeight: 1, userSelect: "none" }}>{room.num}</span>
                </div>
              </div>

              {/* Content below image */}
              <div style={{ padding: "clamp(24px, 4vh, 36px) clamp(20px, 6vw, 48px) 0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                  <div style={{ width: "18px", height: "1px", background: "#BC9B6A", flexShrink: 0 }} />
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.5rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#BC9B6A" }}>{room.category}</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem, 9vw, 3.5rem)", fontWeight: 300, color: "var(--color-text)", lineHeight: 0.92, whiteSpace: "pre-line", letterSpacing: "0.01em", marginBottom: "18px" }}>{room.name}</h3>
                <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "16px" }}>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(245,240,232,0.45)" }}>{room.size}</span>
                  <div style={{ width: "1px", height: "10px", background: "rgba(188,155,106,0.3)" }} />
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(245,240,232,0.45)" }}>{room.view}</span>
                </div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "clamp(0.85rem, 3.5vw, 1rem)", lineHeight: 1.85, letterSpacing: "0.03em", color: "rgba(245,240,232,0.5)", marginBottom: "20px" }}>{room.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {room.features.map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "3px", height: "3px", borderRadius: "50%", background: "#BC9B6A", flexShrink: 0 }} />
                      <span style={{ fontFamily: "var(--font-body)", fontSize: "0.56rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(245,240,232,0.38)" }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Desktop layout ────────────────────────────────────────────── */}
      <div className="rs-desktop">
        {/* ── Sticky viewport — CSS grid guarantees exact 50/50 ────── */}
        <div style={{
          position: "sticky", top: 0, height: "100vh", overflow: "hidden",
          display: "grid", gridTemplateColumns: "1fr 1fr",
        }}>

          {/* ── Left info column ─────────────────────────────────── */}
          <div className="rs-left" style={{
            position: "relative", background: "#0a0a0a",
            zIndex: 10, overflow: "hidden",
          }}>

            {/* Section label */}
            <div style={{
              position: "absolute", top: "clamp(28px,4vh,50px)", left: "clamp(28px,5vw,72px)",
              display: "flex", alignItems: "center", gap: "12px",
            }}>
              <div style={{ width: "26px", height: "1px", background: G }} />
              <span style={{
                fontFamily: "var(--font-body)", fontSize: "0.54rem",
                letterSpacing: "0.34em", textTransform: "uppercase", color: G,
              }}>Rooms &amp; Suites</span>
            </div>

            {/* Progress dots */}
            <div style={{
              position: "absolute", bottom: "clamp(28px,4vh,50px)", left: "clamp(28px,5vw,72px)",
              display: "flex", alignItems: "center", gap: "10px",
            }}>
              {ROOMS.map((_, i) => (
                <div
                  key={i}
                  ref={el => { dots.current[i] = el; }}
                  style={{
                    borderRadius: "50%", background: G, flexShrink: 0,
                    willChange: "transform",
                  }}
                />
              ))}
            </div>

            {/* Room info layers (stacked) */}
            {ROOMS.map((room, i) => (
              <div
                key={room.id}
                ref={el => { infoLayers.current[i] = el; }}
                style={{
                  position: "absolute", inset: 0,
                  display: "flex", flexDirection: "column", justifyContent: "center",
                  padding: "0 clamp(32px,5vw,72px)",
                }}
              >
                {/* Ghost room number */}
                <div data-rs style={{ marginBottom: "8px", lineHeight: 1, userSelect: "none" }}>
                  <span style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(4.5rem,8vw,10rem)",
                    fontWeight: 300, color: "transparent",
                    WebkitTextStroke: "1px rgba(188,155,106,0.15)",
                    letterSpacing: "-0.03em",
                  }}>{room.num}</span>
                </div>

                {/* Category */}
                <div data-rs style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                  <div style={{ width: "20px", height: "1px", background: G, flexShrink: 0 }} />
                  <span style={{
                    fontFamily: "var(--font-body)", fontSize: "0.54rem",
                    letterSpacing: "0.3em", textTransform: "uppercase", color: G,
                  }}>{room.category}</span>
                </div>

                {/* Room name */}
                <h2 data-rs style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.8rem,4.5vw,6rem)",
                  fontWeight: 300, color: "var(--color-text)",
                  lineHeight: 0.92, letterSpacing: "0.01em",
                  whiteSpace: "pre-line", marginBottom: "20px",
                }}>{room.name}</h2>

                {/* Gold rule */}
                <div data-rs style={{ width: "36px", height: "1px", background: G, marginBottom: "18px" }} />

                {/* Size + View */}
                <div data-rs style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "16px" }}>
                  <span style={{
                    fontFamily: "var(--font-body)", fontSize: "0.6rem",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    color: "rgba(245,240,232,0.45)",
                  }}>{room.size}</span>
                  <div style={{ width: "1px", height: "10px", background: "rgba(188,155,106,0.3)" }} />
                  <span style={{
                    fontFamily: "var(--font-body)", fontSize: "0.6rem",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    color: "rgba(245,240,232,0.45)",
                  }}>{room.view}</span>
                </div>

                {/* Description */}
                <p data-rs style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(0.78rem,0.92vw,0.9rem)",
                  lineHeight: 1.88, letterSpacing: "0.03em",
                  color: "rgba(245,240,232,0.5)",
                  marginBottom: "20px",
                }}>{room.desc}</p>

                {/* Features */}
                <div data-rs style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "22px" }}>
                  {room.features.map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "3px", height: "3px", borderRadius: "50%", background: G, flexShrink: 0 }} />
                      <span style={{
                        fontFamily: "var(--font-body)", fontSize: "0.58rem",
                        letterSpacing: "0.18em", textTransform: "uppercase",
                        color: "rgba(245,240,232,0.38)",
                      }}>{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div data-rs style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{
                    fontFamily: "var(--font-body)", fontSize: "0.56rem",
                    letterSpacing: "0.28em", textTransform: "uppercase", color: G,
                    cursor: "pointer",
                  }}>Explore Suite</span>
                  <div style={{ width: "32px", height: "1px", background: G }} />
                </div>
              </div>
            ))}

            {/* Right-edge depth fade (creates separation from image panel) */}
            <div style={{
              position: "absolute", top: 0, right: 0, bottom: 0, width: "80px",
              background: "linear-gradient(to right, transparent, rgba(10,10,10,0.55))",
              zIndex: 12, pointerEvents: "none",
            }} />

            {/* Hairline at the column boundary */}
            <div style={{
              position: "absolute", top: "12%", bottom: "12%", right: 0,
              width: "1px", zIndex: 13, pointerEvents: "none",
              background: "linear-gradient(to bottom, transparent, rgba(188,155,106,0.20) 30%, rgba(188,155,106,0.20) 70%, transparent)",
            }} />
          </div>

          {/* ── Right image column ───────────────────────────────── */}
          <div style={{ position: "relative", overflow: "hidden" }}>
            {ROOMS.map((room, i) => (
              <div
                key={room.id}
                ref={el => { imgLayers.current[i] = el; }}
                style={{ position: "absolute", inset: 0 }}
              >
                {/* Image with Ken Burns */}
                <div
                  ref={el => { imgInners.current[i] = el; }}
                  style={{ position: "absolute", inset: "-7%", willChange: "transform" }}
                >
                  <Image
                    src={room.image} alt={room.alt}
                    fill className="object-cover"
                    sizes="50vw"
                    priority={i === 0}
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                </div>

                {/* Edge gradients */}
                <div style={{
                  position: "absolute", inset: 0, pointerEvents: "none",
                  background: "linear-gradient(to right, rgba(10,10,10,0.4) 0%, transparent 28%)",
                }} />
                <div style={{
                  position: "absolute", inset: 0, pointerEvents: "none",
                  background: "linear-gradient(to bottom, rgba(10,10,10,0.25) 0%, transparent 22%, transparent 78%, rgba(10,10,10,0.25) 100%)",
                }} />
              </div>
            ))}

            {/* Room number watermark on image side */}
            <div ref={counterRef} style={{
              position: "absolute", bottom: "clamp(28px,4vh,50px)", right: "clamp(28px,4vw,56px)",
              zIndex: 5, pointerEvents: "none",
            }}>
              <span style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(4rem,7vw,9rem)",
                fontWeight: 300, color: "transparent",
                WebkitTextStroke: "1px rgba(188,155,106,0.1)",
                lineHeight: 1, letterSpacing: "-0.04em",
                userSelect: "none",
              }}>VERSACE</span>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        /* Desktop layout: hidden on mobile */
        @media (max-width: 767px) {
          #rooms { height: auto !important; }
          .rs-desktop { display: none !important; }
          .rs-mobile { display: block !important; }
        }
        /* Mobile layout: hidden on desktop */
        @media (min-width: 768px) {
          .rs-mobile { display: none !important; }
        }
      `}</style>
    </section>
  );
}
