"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import dynamic from "next/dynamic";

import Navbar from "@/components/Navbar";
import LuxuryIntro from "@/components/LuxuryIntro";
import DiningExperience from "@/components/DiningExperience";
import SpaWellness from "@/components/SpaWellness";
import Gallery from "@/components/Gallery";
import ContactFooter from "@/components/ContactFooter";

const HeroCanvas = dynamic(() => import("@/components/HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full" style={{ height: "600vh", background: "#0a0a0a" }}>
      <div
        style={{
          position: "sticky",
          top: "45vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div
          style={{
            width: "160px",
            height: "1px",
            background: "rgba(188,155,106,0.2)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "-60%",
              height: "100%",
              width: "60%",
              background:
                "linear-gradient(90deg, transparent, #D4B483, transparent)",
              animation: "loading-bar-sweep 1.5s ease-in-out infinite",
            }}
          />
        </div>
        <span
          style={{
            color: "rgba(188,155,106,0.5)",
            fontFamily: "sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
          }}
        >
          Palazzo Versace
        </span>
      </div>
    </div>
  ),
});

const RoomsSuites = dynamic(() => import("@/components/RoomsSuites"), {
  ssr: false,
});

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────────────────────
   ParallaxBridge
   A decorative connector placed between major sections.
   • Gradient mask blends the sections' backgrounds together
   • Floats above both sections (negative margins) so they overlap
   • Houses a subtle particle layer & horizontal gold hairline
   • Its own background layer moves at ~35 % of scroll speed for depth
───────────────────────────────────────────────────────────────────────────── */
function ParallaxBridge({
  fromColor = "#0a0a0a",
  toColor   = "#0a0a0a",
  id,
}: {
  fromColor?: string;
  toColor?:   string;
  id:         string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const bg = bgRef.current;
    if (!el || !bg) return;

    /* Parallax: background layer moves at 35 % of scroll speed */
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate(self) {
        const y = self.progress * 40 - 20; // -20 % → +20 %
        gsap.set(bg, { yPercent: y });
      },
    });

    /* Hairline draws in on entry */
    gsap.fromTo(
      `#${id}-line`,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      }
    );

    return () => st.kill();
  }, [id]);

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        height: "30vh",
        marginTop:    "-10vh",
        marginBottom: "-10vh",
        zIndex: 5,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Moving background layer */}
      <div
        ref={bgRef}
        style={{
          position: "absolute",
          inset: "-30%",
          background: `linear-gradient(to bottom, ${fromColor}, ${toColor})`,
          willChange: "transform",
        }}
      />

      {/* Floating gold dust — deterministic values (no hydration mismatch) */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            borderRadius: "50%",
            width:      `${0.8 + (i % 3) * 0.65}px`,
            height:     `${0.8 + (i % 3) * 0.65}px`,
            background: "rgba(188,155,106,0.32)",
            left:  `${8 + i * 11}%`,
            top:   `${28 + (i % 3) * 22}%`,
            animation: `float ${4 + i * 0.5}s ease-in-out ${i * 0.35}s infinite alternate`,
          }}
        />
      ))}

      {/* Centre hairline */}
      <div
        id={`${id}-line`}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: "clamp(80px, 20vw, 240px)",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(188,155,106,0.5), transparent)",
          transformOrigin: "center",
        }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Main page
───────────────────────────────────────────────────────────────────────────── */
export default function Home() {
  const lenisRef      = useRef<Lenis | null>(null);
  const cursorRef     = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  /* ── Lenis smooth scroll + GSAP ticker sync ──────────────────────────────── */
  useEffect(() => {
    // autoRaf: false — GSAP ticker drives Lenis; without this, Lenis runs its
    // own RAF loop AND the ticker loop, double-advancing scroll each frame and
    // corrupting scrubbed ScrollTrigger timelines (like Rooms & Suites).
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, syncTouch: false, autoRaf: false });
    lenisRef.current = lenis;

    // Drive ScrollTrigger from Lenis scroll position on every tick
    const tick = (time: number) => {
      lenis.raf(time * 1000);
      ScrollTrigger.update();
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh all ScrollTrigger positions once dynamic components have mounted
    // Double-RAF ensures React has committed and painted all async components
    let r1: number, r2: number;
    r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });

    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  /* ── Global parallax system ──────────────────────────────────────────────── */
  /*
    Every element with  data-parallax-speed="N"  moves at N × (scroll velocity).
    This is set up once after mount so all sections' backgrounds and decorative
    layers get depth without individual component coupling.
  */
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      /* Collect all parallax layers declared in child components */
      const layers = gsap.utils.toArray<HTMLElement>("[data-parallax-speed]");

      layers.forEach((el) => {
        const speed  = parseFloat(el.dataset.parallaxSpeed ?? "0.2");
        const parent = el.closest<HTMLElement>("[data-parallax-host]") ?? el.parentElement;

        gsap.to(el, {
          yPercent: -speed * 25,
          ease: "none",
          scrollTrigger: {
            trigger: parent ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      /*
        Section "lift-in" transitions:
        As each major section enters the viewport it rises 40 px → 0
        giving the impression that sections slide up from beneath each other.
      */
      gsap.utils.toArray<HTMLElement>(".section-lift").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 58%",
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  /* ── Custom gold cursor (desktop only) ───────────────────────────────────── */
  useEffect(() => {
    const cursor = cursorRef.current;
    const ring   = cursorRingRef.current;
    if (!cursor || !ring) return;

    if (window.matchMedia("(pointer: coarse)").matches) {
      cursor.style.display = "none";
      ring.style.display   = "none";
      return;
    }

    let mX = 0, mY = 0, rX = 0, rY = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mX = e.clientX; mY = e.clientY;
      gsap.to(cursor, { x: mX, y: mY, duration: 0.07, ease: "none" });
    };

    const animRing = () => {
      rX += (mX - rX) * 0.10;
      rY += (mY - rY) * 0.10;
      gsap.set(ring, { x: rX, y: rY });
      raf = requestAnimationFrame(animRing);
    };
    raf = requestAnimationFrame(animRing);

    const grow  = () => { gsap.to(cursor, { scale: 2.6, duration: 0.28, ease: "power2.out" }); gsap.to(ring, { scale: 1.9, opacity: 0.28, duration: 0.36, ease: "power2.out" }); };
    const shrink = () => { gsap.to(cursor, { scale: 1,   duration: 0.28, ease: "power2.out" }); gsap.to(ring, { scale: 1,   opacity: 0.60, duration: 0.36, ease: "power2.out" }); };

    const bindLinks = () => {
      document.querySelectorAll("a, button").forEach((el) => {
        el.removeEventListener("mouseenter", grow);
        el.removeEventListener("mouseleave", shrink);
        el.addEventListener("mouseenter", grow);
        el.addEventListener("mouseleave", shrink);
      });
    };

    const observer = new MutationObserver(bindLinks);
    observer.observe(document.body, { childList: true, subtree: true });
    bindLinks();
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Custom cursor */}
      <div ref={cursorRef}     className="custom-cursor" />
      <div ref={cursorRingRef} className="custom-cursor-ring" />

      <Navbar />

      <main>
        {/* ── 1. Cinematic hero frame sequence ─────────────────────────── */}
        <HeroCanvas />

        {/* ── Bridge: hero → intro ─────────────────────────────────────── */}
        <ParallaxBridge id="bridge-hero-intro" fromColor="#0a0a0a" toColor="#0a0a0a" />

        {/* ── 2. Cinematic sticky text reveal ──────────────────────────── */}
        <div className="section-lift">
          <LuxuryIntro />
        </div>

        {/* ── Bridge: intro → rooms ─────────────────────────────────────── */}
        <ParallaxBridge id="bridge-intro-rooms" fromColor="#0a0a0a" toColor="#080808" />

        {/* ── 3. Rooms & Suites ─────────────────────────────────────────── */}
        <div className="section-lift">
          <RoomsSuites />
        </div>

        {/* ── Bridge: rooms → dining ───────────────────────────────────── */}
        <ParallaxBridge id="bridge-rooms-dining" fromColor="#080808" toColor="#0a0a0a" />

        {/* ── 4. Dining experience (with PALAZZOVERSACE intro) ─────────── */}
        <div className="section-lift">
          <DiningExperience />
        </div>

        {/* ── Bridge: dining → spa ─────────────────────────────────────── */}
        <ParallaxBridge id="bridge-dining-spa" fromColor="#0a0a0a" toColor="#0d0b09" />

        {/* ── 5. Spa & Wellness ────────────────────────────────────────── */}
        <div className="section-lift">
          <SpaWellness />
        </div>

        {/* ── Bridge: spa → gallery ────────────────────────────────────── */}
        <ParallaxBridge id="bridge-spa-gallery" fromColor="#0d0b09" toColor="#0a0a0a" />

        {/* ── 6. Gallery ───────────────────────────────────────────────── */}
        <div className="section-lift">
          <Gallery />
        </div>
      </main>

      {/* ── 7. Contact & footer ──────────────────────────────────────────── */}
      <ParallaxBridge id="bridge-gallery-footer" fromColor="#0a0a0a" toColor="#060606" />
      <ContactFooter />

      <style jsx global>{`
        @keyframes loading-bar-sweep {
          0%   { left: -60%; }
          100% { left: 100%; }
        }
      `}</style>
    </>
  );
}
