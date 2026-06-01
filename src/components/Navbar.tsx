"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  forwardRef,
} from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Nav config ─────────────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "Rooms", href: "#rooms" },
  { label: "Dining", href: "#dining" },
  { label: "Spa", href: "#spa" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-component: NavLink
   Magnetic hover + gold glow underline + letter-spacing pulse
───────────────────────────────────────────────────────────────────────────── */
function NavLink({
  link,
  onClick,
}: {
  link: { label: string; href: string };
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const aRef     = useRef<HTMLAnchorElement>(null);
  const lineRef  = useRef<HTMLSpanElement>(null);
  const glowRef  = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    gsap.to(aRef.current, {
      color: "#D4B483",
      letterSpacing: "0.26em",
      duration: 0.45,
      ease: "power2.out",
    });
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 0.4, ease: "power3.out" }
    );
    gsap.fromTo(
      glowRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: "power2.out" }
    );
  };

  const onLeave = () => {
    gsap.to(aRef.current, {
      color: "rgba(245,240,232,0.72)",
      letterSpacing: "0.22em",
      duration: 0.5,
      ease: "power2.out",
    });
    gsap.to(lineRef.current, {
      scaleX: 0,
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
    });
    gsap.to(glowRef.current, { opacity: 0, duration: 0.25, ease: "power2.in" });
  };

  /* Magnetic move — subtle displacement toward cursor */
  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    gsap.to(aRef.current, { x, y, duration: 0.4, ease: "power2.out" });
  };

  const onOut = () => {
    gsap.to(aRef.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.55)" });
  };

  return (
    <a
      ref={aRef}
      href={link.href}
      onClick={(e) => onClick(e, link.href)}
      onMouseEnter={onEnter}
      onMouseLeave={() => { onLeave(); onOut(); }}
      onMouseMove={onMove}
      style={{
        position: "relative",
        display: "inline-block",
        padding: "6px 2px 8px",
        fontFamily: "var(--font-body)",
        fontSize: "clamp(0.53rem, 0.78vw, 0.67rem)",
        fontWeight: 500,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "rgba(245,240,232,0.72)",
        textDecoration: "none",
        willChange: "transform",
      }}
    >
      {link.label}

      {/* Glow halo behind text */}
      <span
        ref={glowRef}
        aria-hidden
        style={{
          position: "absolute",
          inset: "-4px -8px",
          borderRadius: "4px",
          background:
            "radial-gradient(ellipse at center, rgba(188,155,106,0.10) 0%, transparent 70%)",
          opacity: 0,
          pointerEvents: "none",
        }}
      />

      {/* Gold hairline that draws from centre */}
      <span
        ref={lineRef}
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          bottom: 2,
          width: "100%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, #BC9B6A 40%, #D4B483 50%, #BC9B6A 60%, transparent)",
          boxShadow: "0 0 6px rgba(188,155,106,0.5)",
          opacity: 0,
          transform: "scaleX(0)",
          transformOrigin: "center",
          pointerEvents: "none",
        }}
      />
    </a>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-component: CTAButton
   Animated gold border · shimmer sweep on hover · idle pulse · magnetic
───────────────────────────────────────────────────────────────────────────── */
const CTAButton = forwardRef<
  HTMLAnchorElement,
  {
    href: string;
    onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  }
>(function CTAButton({ href, onClick }, _ref) {
  const btnRef    = useRef<HTMLAnchorElement>(null);
  const shimRef   = useRef<HTMLSpanElement>(null);
  const borderRef = useRef<HTMLSpanElement>(null);
  const pulseRef  = useRef<gsap.core.Tween | null>(null);

  /* Idle pulse */
  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;

    pulseRef.current = gsap.to(el, {
      boxShadow:
        "0 0 26px rgba(188,155,106,0.22), 0 0 0 1px rgba(188,155,106,0.35)",
      duration: 2.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1.8,
    });

    return () => { pulseRef.current?.kill(); };
  }, []);

  const onEnter = () => {
    pulseRef.current?.pause();
    gsap.to(btnRef.current, {
      scale: 1.03,
      boxShadow:
        "0 0 40px rgba(188,155,106,0.35), 0 0 0 1px rgba(188,155,106,0.7)",
      duration: 0.4,
      ease: "power2.out",
    });
    /* Shimmer sweep across the face */
    gsap.fromTo(
      shimRef.current,
      { x: "-120%", opacity: 0.7 },
      { x: "220%", opacity: 0, duration: 0.65, ease: "power1.inOut" }
    );
    /* Border glow brightens */
    gsap.to(borderRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const onLeave = () => {
    pulseRef.current?.resume();
    gsap.to(btnRef.current, {
      scale: 1,
      boxShadow:
        "0 0 26px rgba(188,155,106,0.22), 0 0 0 1px rgba(188,155,106,0.35)",
      duration: 0.55,
      ease: "power2.out",
    });
    gsap.to(borderRef.current, {
      opacity: 0.5,
      duration: 0.4,
      ease: "power2.out",
    });
    /* Magnetic reset */
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.55)",
    });
  };

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    gsap.to(btnRef.current, { x, y, duration: 0.4, ease: "power2.out" });
  };

  return (
    <a
      ref={btnRef}
      href={href}
      onClick={(e) => onClick(e, href)}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseMove={onMove}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px 26px",
        fontFamily: "var(--font-body)",
        fontSize: "clamp(0.52rem, 0.75vw, 0.64rem)",
        fontWeight: 500,
        letterSpacing: "0.30em",
        textTransform: "uppercase",
        color: "#BC9B6A",
        textDecoration: "none",
        overflow: "hidden",
        border: "1px solid rgba(188,155,106,0.45)",
        borderRadius: "2px",
        cursor: "pointer",
        willChange: "transform, box-shadow",
      }}
    >
      {/* Animated border overlay that glows brighter on hover */}
      <span
        ref={borderRef}
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          border: "1px solid rgba(188,155,106,0.4)",
          borderRadius: "2px",
          boxShadow: "inset 0 0 12px rgba(188,155,106,0.08)",
          opacity: 0.5,
          pointerEvents: "none",
          transition: "box-shadow 0.4s ease",
        }}
      />

      {/* Shimmer element */}
      <span
        ref={shimRef}
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "40%",
          height: "100%",
          background:
            "linear-gradient(105deg, transparent 0%, rgba(212,180,131,0.28) 50%, transparent 100%)",
          transform: "translateX(-120%) skewX(-15deg)",
          pointerEvents: "none",
        }}
      />

      {/* Label */}
      <span style={{ position: "relative", zIndex: 1 }}>Reserve Now</span>
    </a>
  );
});

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-component: MobileMenuBtn
   Two gold lines that morph into an animated X
───────────────────────────────────────────────────────────────────────────── */
const MobileMenuBtn = forwardRef<
  HTMLButtonElement,
  { open: boolean; onToggle: () => void }
>(function MobileMenuBtn({ open, onToggle }, ref) {
  return (
    <button
      ref={ref}
      onClick={onToggle}
      className="lg:hidden"
      aria-label={open ? "Close menu" : "Open menu"}
      style={{
        background: "none",
        border: "1px solid rgba(188,155,106,0.25)",
        borderRadius: "50%",
        width: "44px",
        height: "44px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "7px",
        cursor: "pointer",
        padding: 0,
        willChange: "transform",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: open ? "0 0 16px rgba(188,155,106,0.2)" : "none",
      }}
    >
      <span
        style={{
          display: "block",
          width: "18px",
          height: "1px",
          background: "#BC9B6A",
          transformOrigin: "center",
          transition: "transform 0.4s cubic-bezier(0.87,0,0.13,1), opacity 0.3s ease",
          transform: open ? "rotate(45deg) translate(0, 4px)" : "none",
        }}
      />
      <span
        style={{
          display: "block",
          width: "12px",
          height: "1px",
          background: "#BC9B6A",
          alignSelf: "flex-end",
          marginRight: "4px",
          transition: "transform 0.4s cubic-bezier(0.87,0,0.13,1), opacity 0.3s ease, width 0.3s ease",
          opacity: open ? 0 : 1,
          transform: open ? "translateX(8px)" : "none",
        }}
      />
      <span
        style={{
          display: "block",
          width: "18px",
          height: "1px",
          background: "#BC9B6A",
          transformOrigin: "center",
          transition: "transform 0.4s cubic-bezier(0.87,0,0.13,1), opacity 0.3s ease",
          transform: open ? "rotate(-45deg) translate(0, -4px)" : "none",
        }}
      />
    </button>
  );
});

/* ─────────────────────────────────────────────────────────────────────────────
   Main: Navbar
───────────────────────────────────────────────────────────────────────────── */
export default function Navbar() {
  const navPillRef       = useRef<HTMLDivElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);
  const menuBtnRef       = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  /* ── Entrance animation ──────────────────────────────────────────────────── */
  useEffect(() => {
    const pill = navPillRef.current;
    if (!pill) return;

    gsap.set(pill, { y: -56, opacity: 0, scale: 0.97 });
    gsap.to(pill, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.8,
      ease: "power4.out",
      delay: 0.5,
    });
  }, []);

  /* ── Scroll-driven glass intensity + expansion ───────────────────────────── */
  useEffect(() => {
    const pill = navPillRef.current;
    if (!pill) return;

    let pending = false;
    let rafId: number;

    const update = () => {
      const y        = window.scrollY;
      const t        = Math.min(y / 320, 1); // ease to 1 over 320 px
      const eased    = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // ease-in-out

      /* ── Values interpolated between scroll=0 and scroll=320px ── */
      const bgA      = 0.14 + eased * 0.60;    // 0.14 → 0.74  (glass opacity)
      const blurPx   = 12  + eased * 28;        // 12px → 40px
      const satPct   = 140 + eased * 70;        // 140% → 210%
      const borderA  = 0.09 + eased * 0.36;    // 0.09 → 0.45
      const padH     = 26  + eased * 22;        // 26px → 48px
      const padV     = 14  + eased * 5;         // 14px → 19px
      const shadowY  = 6   + eased * 22;        // 6 → 28px
      const shadowB  = 28  + eased * 50;        // 28px → 78px
      const shadowA  = 0.22 + eased * 0.48;    // 0.22 → 0.70
      const glowA    = eased * 0.14;            // 0 → 0.14
      const radius   = 16  + eased * 6;         // 16px → 22px

      pill.style.background             = `rgba(8,7,5,${bgA.toFixed(3)})`;
      pill.style.backdropFilter         = `blur(${blurPx.toFixed(1)}px) saturate(${satPct.toFixed(0)}%)`;
      (pill.style as CSSStyleDeclaration & { WebkitBackdropFilter: string }).WebkitBackdropFilter =
        `blur(${blurPx.toFixed(1)}px) saturate(${satPct.toFixed(0)}%)`;
      pill.style.borderColor            = `rgba(188,155,106,${borderA.toFixed(3)})`;
      pill.style.borderRadius           = `${radius.toFixed(1)}px`;
      pill.style.paddingLeft            = `${padH.toFixed(1)}px`;
      pill.style.paddingRight           = `${padH.toFixed(1)}px`;
      pill.style.paddingTop             = `${padV.toFixed(1)}px`;
      pill.style.paddingBottom          = `${padV.toFixed(1)}px`;
      pill.style.boxShadow              = [
        `0 ${shadowY.toFixed(0)}px ${shadowB.toFixed(0)}px rgba(0,0,0,${shadowA.toFixed(2)})`,
        `0 0 70px rgba(188,155,106,${glowA.toFixed(3)})`,
        `inset 0 1px 0 rgba(255,255,255,${(0.03 + eased * 0.04).toFixed(3)})`,
      ].join(", ");

      pending = false;
    };

    const onScroll = () => {
      if (!pending) {
        pending = true;
        rafId = requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  /* ── Smooth scroll navigation ────────────────────────────────────────────── */
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const top =
          (target as HTMLElement).getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: "smooth" });
      }
      if (menuOpen) closeMenu();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [menuOpen]
  );

  /* ── Mobile overlay — GSAP-driven open / close ───────────────────────────── */
  const openMenu = useCallback(() => {
    const overlay = mobileOverlayRef.current;
    if (!overlay) return;

    setMenuOpen(true);
    overlay.style.display      = "flex";
    overlay.style.pointerEvents = "all";

    const tl = gsap.timeline();

    tl.fromTo(overlay,
      { opacity: 0 },
      { opacity: 1, duration: 0.48, ease: "power2.out" }
    )
    .fromTo(".mob-hairline",
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 0.55, ease: "power3.out", stagger: 0.10 },
      "-=0.22"
    )
    .fromTo(".mob-num",
      { opacity: 0, x: -14 },
      { opacity: 1, x: 0, duration: 0.45, ease: "power2.out", stagger: 0.07 },
      "-=0.40"
    )
    .fromTo(".mob-link-text",
      { y: 64, opacity: 0, filter: "blur(10px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.75,
        stagger: 0.08,
        ease: "power4.out",
      },
      "-=0.42"
    )
    .fromTo(".mob-reserve",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
      "-=0.35"
    );
  }, []);

  const closeMenu = useCallback(() => {
    const overlay = mobileOverlayRef.current;
    if (!overlay) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setMenuOpen(false);
        overlay.style.display       = "none";
        overlay.style.pointerEvents = "none";
      },
    });

    tl.to(".mob-link-text",
      { y: -52, opacity: 0, filter: "blur(8px)", duration: 0.45, stagger: 0.05, ease: "power2.in" }
    )
    .to(".mob-hairline",
      { scaleX: 0, opacity: 0, duration: 0.35, ease: "power2.in" }, "<"
    )
    .to(".mob-reserve",
      { y: -20, opacity: 0, duration: 0.30, ease: "power2.in" }, "<+0.05"
    )
    .to(overlay,
      { opacity: 0, duration: 0.38, ease: "power2.in" }, "-=0.12"
    );
  }, []);

  const handleMenuToggle = () => {
    if (menuOpen) closeMenu();
    else openMenu();
  };

  return (
    <>
      {/* ────────────────────────────────────────────────────────────────────
          FLOATING HEADER SHELL
          pointer-events: none on the wrapper so the canvas / sections beneath
          remain interactive; pointer-events: auto restored on the pill.
      ──────────────────────────────────────────────────────────────────────── */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "clamp(12px, 1.8vh, 20px) clamp(10px, 2vw, 24px) 0",
          pointerEvents: "none",
        }}
      >
        {/* ── Glass pill ─────────────────────────────────────────────────── */}
        <div
          ref={navPillRef}
          style={{
            width: "100%",
            maxWidth: "1480px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            /* defaults — overridden imperatively by scroll handler */
            background: "rgba(8,7,5,0.14)",
            backdropFilter: "blur(12px) saturate(140%)",
            border: "1px solid rgba(188,155,106,0.09)",
            borderRadius: "16px",
            padding: "14px 26px",
            boxShadow: "0 6px 28px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.03)",
            pointerEvents: "auto",
            willChange: "transform, opacity, box-shadow",
            /* invisible until entrance anim */
            opacity: 0,
          }}
        >
          {/* ── Logo ───────────────────────────────────────────────────── */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{
              display: "block",
              flexShrink: 0,
              willChange: "transform",
              transition: "opacity 0.3s ease",
              opacity: 0.9,
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
          >
            <Image
              src="/logo/palazzo-versace-logo-simple.svg"
              alt="Palazzo Versace Dubai"
              width={130}
              height={48}
              style={{
                width: "clamp(88px, 8.5vw, 126px)",
                height: "auto",
                filter: "brightness(0) invert(1)",
              }}
              priority
            />
          </a>

          {/* ── Desktop nav ────────────────────────────────────────────── */}
          <nav className="hidden lg:block" style={{ flex: 1 }}>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "clamp(18px, 2.5vw, 42px)",
              }}
            >
              {NAV_LINKS.map((link, i) => (
                <li key={i} style={{ willChange: "transform" }}>
                  <NavLink link={link} onClick={handleNavClick} />
                </li>
              ))}
            </ul>
          </nav>

          {/* ── CTA ────────────────────────────────────────────────────── */}
          <div className="hidden lg:block" style={{ flexShrink: 0 }}>
            <CTAButton href="#contact" onClick={handleNavClick} />
          </div>

          {/* ── Mobile toggle ──────────────────────────────────────────── */}
          <MobileMenuBtn
            ref={menuBtnRef}
            open={menuOpen}
            onToggle={handleMenuToggle}
          />
        </div>
      </header>

      {/* ────────────────────────────────────────────────────────────────────
          MOBILE FULLSCREEN OVERLAY
          GSAP controls display, opacity, and child animations.
      ──────────────────────────────────────────────────────────────────────── */}
      <div
        ref={mobileOverlayRef}
        className="lg:hidden"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 999,
          display: "none",        // GSAP sets to "flex" on open
          pointerEvents: "none",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: "rgba(5, 4, 3, 0.97)",
          backdropFilter: "blur(48px) saturate(180%)",
          WebkitBackdropFilter: "blur(48px) saturate(180%)",
          opacity: 0,
        }}
      >
        {/* Ambient radial glow */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            width: "min(70vw, 500px)",
            height: "min(70vw, 500px)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(188,155,106,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* ── Close button ────────────────────────────────────────────── */}
        <button
          onClick={closeMenu}
          aria-label="Close menu"
          style={{
            position: "absolute",
            top: "clamp(18px, 3.5vh, 28px)",
            right: "clamp(18px, 4.5vw, 30px)",
            background: "none",
            border: "1px solid rgba(188,155,106,0.25)",
            borderRadius: "50%",
            width: "44px",
            height: "44px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            flexShrink: 0,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <line x1="1" y1="1" x2="13" y2="13" stroke="#BC9B6A" strokeWidth="1" strokeLinecap="round" />
            <line x1="13" y1="1" x2="1"  y2="13" stroke="#BC9B6A" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </button>

        {/* ── Top hairline ────────────────────────────────────────────── */}
        <div
          className="mob-hairline"
          style={{
            position: "absolute",
            top: "clamp(72px, 11vh, 96px)",
            left: "8%",
            right: "8%",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(188,155,106,0.4) 30%, rgba(188,155,106,0.4) 70%, transparent)",
            transformOrigin: "center",
            opacity: 0,
          }}
        />

        {/* ── Nav list ────────────────────────────────────────────────── */}
        <nav style={{ position: "relative", zIndex: 1, width: "100%", padding: "0 10vw" }}>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "clamp(14px, 2.8vh, 28px)",
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <li key={i} style={{ display: "flex", alignItems: "baseline", gap: "20px", overflow: "hidden" }}>
                {/* Index number */}
                <span
                  className="mob-num"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(0.5rem, 1.5vw, 0.6rem)",
                    letterSpacing: "0.18em",
                    color: "rgba(188,155,106,0.55)",
                    flexShrink: 0,
                    lineHeight: 1,
                    opacity: 0,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Link text */}
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="mob-link-text"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2.4rem, 8vw, 5rem)",
                    fontWeight: 300,
                    color: "var(--color-text)",
                    letterSpacing: "0.03em",
                    lineHeight: 1.0,
                    textDecoration: "none",
                    display: "block",
                    willChange: "transform, opacity, filter",
                    opacity: 0,
                    transition: "color 0.3s ease, letter-spacing 0.4s ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "#BC9B6A";
                    el.style.letterSpacing = "0.07em";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--color-text)";
                    el.style.letterSpacing = "0.03em";
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Bottom hairline ─────────────────────────────────────────── */}
        <div
          className="mob-hairline"
          style={{
            position: "absolute",
            bottom: "clamp(96px, 16vh, 130px)",
            left: "8%",
            right: "8%",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(188,155,106,0.4) 30%, rgba(188,155,106,0.4) 70%, transparent)",
            transformOrigin: "center",
            opacity: 0,
          }}
        />

        {/* ── Reserve + location ──────────────────────────────────────── */}
        <div
          className="mob-reserve"
          style={{
            position: "absolute",
            bottom: "clamp(24px, 4.5vh, 40px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            opacity: 0,
            willChange: "transform, opacity",
          }}
        >
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.56rem, 1.8vw, 0.68rem)",
              letterSpacing: "0.34em",
              textTransform: "uppercase",
              color: "#BC9B6A",
              padding: "11px 32px",
              border: "1px solid rgba(188,155,106,0.38)",
              textDecoration: "none",
              display: "inline-block",
              position: "relative",
              overflow: "hidden",
            }}
          >
            Reserve Now
          </a>

          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.54rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "rgba(188,155,106,0.35)",
            }}
          >
            Jaddaf Waterfront · Dubai
          </span>
        </div>
      </div>
    </>
  );
}
