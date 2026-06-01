"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_INFO = {
  address: {
    label: "Address",
    lines: [
      "Jaddaf Waterfront",
      "Al Jaddaf",
      "Dubai — UAE",
    ],
  },
  phone: {
    label: "Main Line",
    value: "+971 4 556 8888",
    href: "tel:+97145568888",
  },
  email: {
    label: "Enquiries",
    value: "info@palazzoversace.ae",
    href: "mailto:info@palazzoversace.ae",
  },
  tollFree: [
    { country: "USA & Canada", number: "1 800 738 4823" },
    { country: "Kingdom of Saudi Arabia", number: "800 844 9989" },
    { country: "United Kingdom", number: "0800 032 4800" },
    { country: "Australia", number: "1 800 766 564" },
  ],
};

const FOOTER_LINKS = [
  { label: "Rooms & Suites", href: "#rooms" },
  { label: "Dining", href: "#dining" },
  { label: "Spa & Wellness", href: "#spa" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#" },
  { label: "Press", href: "#" },
];

export default function ContactFooter() {
  const sectionRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Divider lines animate in
      const lines = dividerRef.current?.querySelectorAll(".divider-line");
      if (lines) {
        gsap.fromTo(
          lines,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.5,
            stagger: 0.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: dividerRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      // Content reveal
      if (contentRef.current) {
        const blocks = contentRef.current.querySelectorAll(".contact-block");
        gsap.fromTo(
          blocks,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(188,155,106,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(188,155,106,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.5) 20%, rgba(0,0,0,0.5) 80%, transparent)",
        }}
      />

      {/* Top section — Contact CTA */}
      <div
        className="contact-top-section"
        style={{
          padding: "clamp(380px, 30vw, 520px) clamp(20px, 6vw, 80px) clamp(260px, 22vw, 380px)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Top gold line */}
          <div
            ref={dividerRef}
            style={{ marginBottom: "clamp(48px, 6vh, 80px)" }}
          >
            <div
              className="divider-line origin-left h-px"
              style={{
                background:
                  "linear-gradient(90deg, var(--color-gold), transparent)",
              }}
            />
          </div>

          {/* Heading area */}
          <div
            className="flex flex-col lg:flex-row justify-between items-start"
            style={{
              gap: "clamp(40px, 6vw, 80px)",
              marginBottom: "clamp(80px, 10vh, 120px)",
            }}
          >
            <div>
              {/* Begin Your Journey label */}
              <div
                className="flex items-center gap-6"
                style={{ marginBottom: "clamp(28px, 4vh, 48px)" }}
              >
                <div
                  className="w-10 h-px"
                  style={{ background: "var(--color-gold)" }}
                />
                <span className="text-label">Begin Your Journey</span>
              </div>

              {/* Reserve Your Stay heading */}
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(3rem, 7vw, 8rem)",
                  fontWeight: 300,
                  color: "var(--color-text)",
                  lineHeight: 0.95,
                  letterSpacing: "0.01em",
                }}
              >
                Reserve
                <br />
                <span style={{ color: "var(--color-gold)" }}>Your Stay</span>
              </h2>
            </div>

            {/* Description + buttons */}
            <div
              className="max-w-md"
              style={{ paddingTop: "clamp(32px, 5vh, 64px)" }}
            >
              <p
                style={{
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(0.875rem, 1.1vw, 1rem)",
                  lineHeight: 1.9,
                  letterSpacing: "0.04em",
                  marginBottom: "clamp(36px, 5vh, 56px)",
                }}
              >
                Every visit to Palazzo Versace Dubai is a chapter in your
                personal story of extraordinary living. Our dedicated
                reservations team stands ready to craft your perfect escape.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`tel:${CONTACT_INFO.phone.value.replace(/\s/g, "")}`}
                  className="lux-btn-primary"
                >
                  <span className="lux-btn-shimmer" />
                  <span className="lux-btn-text">Call Now</span>
                </a>
                <a
                  href={CONTACT_INFO.email.href}
                  className="lux-btn-secondary"
                >
                  <span className="lux-btn-shimmer" />
                  <span className="lux-btn-text">Email Us</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Info Grid — each category in its own column */}
          <div
            ref={contentRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            style={{
              borderTop: "1px solid var(--color-border)",
              paddingTop: "clamp(48px, 7vh, 80px)",
              gap: "clamp(36px, 4vw, 56px)",
            }}
          >
            {/* Address */}
            <div className="contact-block">
              <div
                className="text-label"
                style={{
                  color: "var(--color-gold)",
                  marginBottom: "clamp(20px, 3vh, 32px)",
                }}
              >
                {CONTACT_INFO.address.label}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {CONTACT_INFO.address.lines.map((line) => (
                  <p
                    key={line}
                    style={{
                      color: "var(--color-text-secondary)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.875rem",
                      lineHeight: 1.85,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Phone — its own column */}
            <div className="contact-block">
              <div
                className="text-label"
                style={{
                  color: "var(--color-gold)",
                  marginBottom: "clamp(20px, 3vh, 32px)",
                }}
              >
                {CONTACT_INFO.phone.label}
              </div>
              <a
                href={CONTACT_INFO.phone.href}
                className="block transition-colors duration-300"
                style={{
                  color: "var(--color-text)",
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1rem, 1.5vw, 1.3rem)",
                  fontWeight: 300,
                  letterSpacing: "0.05em",
                  lineHeight: 1.4,
                }}
              >
                {CONTACT_INFO.phone.value}
              </a>
            </div>

            {/* Email — its own column */}
            <div className="contact-block">
              <div
                className="text-label"
                style={{
                  color: "var(--color-gold)",
                  marginBottom: "clamp(20px, 3vh, 32px)",
                }}
              >
                {CONTACT_INFO.email.label}
              </div>
              <a
                href={CONTACT_INFO.email.href}
                className="block transition-colors duration-300"
                style={{
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.82rem",
                  letterSpacing: "0.04em",
                  lineHeight: 1.6,
                  wordBreak: "break-all",
                }}
              >
                {CONTACT_INFO.email.value}
              </a>
            </div>

            {/* Toll Free — all countries in one column */}
            <div className="contact-block">
              <div
                className="text-label"
                style={{
                  color: "var(--color-gold)",
                  marginBottom: "clamp(20px, 3vh, 32px)",
                }}
              >
                Toll Free
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {CONTACT_INFO.tollFree.map((tf) => (
                  <div key={tf.country}>
                    <div
                      style={{
                        color: "var(--color-text-muted)",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.58rem",
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        marginBottom: "5px",
                      }}
                    >
                      {tf.country}
                    </div>
                    <div
                      style={{
                        color: "var(--color-text-secondary)",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.85rem",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {tf.number}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div
        style={{
          borderTop: "1px solid var(--color-border)",
          padding: "clamp(40px, 6vw, 60px) clamp(20px, 6vw, 80px)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            {/* Logo */}
            <div>
              <Image
                src="/logo/palazzo-versace-logo-simple.svg"
                alt="Palazzo Versace Dubai"
                width={160}
                height={56}
                className="w-32 lg:w-40 h-auto"
                style={{ filter: "brightness(0) invert(1)", opacity: 0.6 }}
              />
            </div>

            {/* Footer nav */}
            <nav>
              <ul className="flex flex-wrap justify-center lg:justify-end gap-6">
                {FOOTER_LINKS.map((link, i) => (
                  <li key={`${link.label}-${i}`}>
                    <a
                      href={link.href}
                      className="transition-colors duration-300 hover:text-gold"
                      style={{
                        color: "var(--color-text-muted)",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Gold separator */}
          <div
            className="my-8 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--color-border), transparent)",
            }}
          />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p
              style={{
                color: "var(--color-text-muted)",
                fontFamily: "var(--font-body)",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
              }}
            >
              &copy; {new Date().getFullYear()} Palazzo Versace Dubai. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="transition-colors duration-300"
                    style={{
                      color: "var(--color-text-muted)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.65rem",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Versace signature */}
          <div className="text-center mt-12">
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(0.6rem, 1vw, 0.75rem)",
                color: "rgba(188,155,106,0.3)",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
              }}
            >
              Gianni Versace — Making Dreams Reality Since 1978
            </p>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 767px) {
          #contact .contact-top-section {
            padding-top: clamp(100px, 18vh, 160px) !important;
            padding-bottom: clamp(60px, 10vh, 100px) !important;
          }
        }

        /* ── Luxury button base ── */
        .lux-btn-primary,
        .lux-btn-secondary {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 36px;
          overflow: hidden;
          cursor: pointer;
          text-decoration: none;
          transition: transform 0.38s cubic-bezier(0.25,0.1,0.25,1),
                      box-shadow 0.38s cubic-bezier(0.25,0.1,0.25,1);
        }

        /* Shimmer sweep */
        .lux-btn-shimmer {
          position: absolute;
          top: 0; left: -75%;
          width: 55%; height: 100%;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255,255,255,0.10) 50%,
            transparent 100%
          );
          transform: skewX(-18deg);
          transition: left 0.55s ease;
          pointer-events: none;
        }
        .lux-btn-primary:hover  .lux-btn-shimmer,
        .lux-btn-secondary:hover .lux-btn-shimmer {
          left: 120%;
        }

        /* Text */
        .lux-btn-text {
          position: relative;
          font-family: var(--font-body);
          font-size: 0.62rem;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        /* Primary: filled gold */
        .lux-btn-primary {
          background: #BC9B6A;
          border: 1px solid #BC9B6A;
        }
        .lux-btn-primary .lux-btn-text { color: #0a0a0a; font-weight: 500; }
        .lux-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(188,155,106,0.30),
                      0 0 0 1px rgba(188,155,106,0.55);
        }

        /* Secondary: outlined gold */
        .lux-btn-secondary {
          background: transparent;
          border: 1px solid rgba(188,155,106,0.55);
        }
        .lux-btn-secondary .lux-btn-text { color: #BC9B6A; }
        .lux-btn-secondary:hover {
          transform: translateY(-2px);
          background: rgba(188,155,106,0.07);
          border-color: rgba(188,155,106,0.85);
          box-shadow: 0 10px 32px rgba(188,155,106,0.14),
                      0 0 0 1px rgba(188,155,106,0.40);
        }
      `}</style>
    </footer>
  );
}
