"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 240;
const BATCH_SIZE = 20;

const getFramePath = (index: number) =>
  `/frame/First-${String(index + 1).padStart(4, "0")}.webp`;

export default function HeroCanvas() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const loadingTextRef = useRef<HTMLDivElement>(null);

  const framesRef = useRef<(ImageBitmap | HTMLImageElement | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const currentFrameRef = useRef<number>(0);
  const loadedCountRef = useRef<number>(0);
  const isRenderingRef = useRef<boolean>(false);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [useImageBitmap, setUseImageBitmap] = useState(true);

  // Render a specific frame to canvas
  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const frame = framesRef.current[index];
    if (!frame) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (isRenderingRef.current) return;
    isRenderingRef.current = true;

    requestAnimationFrame(() => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (canvas.width !== vw * dpr || canvas.height !== vh * dpr) {
        canvas.width = vw * dpr;
        canvas.height = vh * dpr;
        canvas.style.width = `${vw}px`;
        canvas.style.height = `${vh}px`;
        ctx.scale(dpr, dpr);
      }

      // Cover-fit the frame
      const fw = frame instanceof ImageBitmap ? frame.width : (frame as HTMLImageElement).naturalWidth;
      const fh = frame instanceof ImageBitmap ? frame.height : (frame as HTMLImageElement).naturalHeight;

      const scale = Math.max(vw / fw, vh / fh);
      const drawW = fw * scale;
      const drawH = fh * scale;
      const drawX = (vw - drawW) / 2;
      const drawY = (vh - drawH) / 2;

      ctx.drawImage(frame, drawX, drawY, drawW, drawH);
      isRenderingRef.current = false;
    });
  }, []);

  // Load frames in batches
  const loadFrames = useCallback(async () => {
    const supportsBitmap =
      typeof createImageBitmap !== "undefined" && useImageBitmap;

    const loadSingleFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        if (supportsBitmap) {
          fetch(getFramePath(index))
            .then((r) => r.blob())
            .then((blob) =>
              createImageBitmap(blob, {
                resizeQuality: "medium",
                colorSpaceConversion: "none",
              })
            )
            .then((bitmap) => {
              framesRef.current[index] = bitmap;
              loadedCountRef.current++;
              const progress = Math.round(
                (loadedCountRef.current / FRAME_COUNT) * 100
              );
              setLoadingProgress(progress);
              resolve();
            })
            .catch(() => {
              // Fallback to img element
              const img = new window.Image();
              img.onload = () => {
                framesRef.current[index] = img;
                loadedCountRef.current++;
                const progress = Math.round(
                  (loadedCountRef.current / FRAME_COUNT) * 100
                );
                setLoadingProgress(progress);
                resolve();
              };
              img.onerror = () => resolve();
              img.src = getFramePath(index);
            });
        } else {
          const img = new window.Image();
          img.onload = () => {
            framesRef.current[index] = img;
            loadedCountRef.current++;
            const progress = Math.round(
              (loadedCountRef.current / FRAME_COUNT) * 100
            );
            setLoadingProgress(progress);
            resolve();
          };
          img.onerror = () => resolve();
          img.src = getFramePath(index);
        }
      });
    };

    // Load first batch immediately (priority frames)
    const priorityFrames = [0, 1, 2, 3, 4];
    await Promise.all(priorityFrames.map(loadSingleFrame));

    // Render first frame immediately
    if (framesRef.current[0]) {
      renderFrame(0);
      setCanvasReady(true);
    }

    // Load remaining in batches
    for (let i = 5; i < FRAME_COUNT; i += BATCH_SIZE) {
      const batch = [];
      for (let j = i; j < Math.min(i + BATCH_SIZE, FRAME_COUNT); j++) {
        batch.push(loadSingleFrame(j));
      }
      await Promise.all(batch);
    }

    setIsLoaded(true);
    // All frames loaded — hero section height is now final.
    // Refresh so downstream ScrollTriggers (Rooms, Dining, etc.) recalculate.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [renderFrame, useImageBitmap]);

  // Setup canvas size
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      // Re-render current frame after resize
      renderFrame(currentFrameRef.current);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, [renderFrame]);

  // Check ImageBitmap support
  useEffect(() => {
    setUseImageBitmap(typeof createImageBitmap !== "undefined");
  }, []);

  // Load all frames
  useEffect(() => {
    loadFrames();
  }, [loadFrames]);

  // GSAP ScrollTrigger for frame animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Frame scrubbing
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          const frameIndex = Math.min(
            Math.floor(self.progress * (FRAME_COUNT - 1)),
            FRAME_COUNT - 1
          );
          if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            if (framesRef.current[frameIndex]) {
              renderFrame(frameIndex);
            } else {
              // Find nearest loaded frame
              for (let offset = 1; offset < 20; offset++) {
                const before = frameIndex - offset;
                const after = frameIndex + offset;
                if (before >= 0 && framesRef.current[before]) {
                  renderFrame(before);
                  break;
                }
                if (after < FRAME_COUNT && framesRef.current[after]) {
                  renderFrame(after);
                  break;
                }
              }
            }
          }
        },
      });

      // Hero text — fade out on scroll
      gsap.to(overlayRef.current, {
        opacity: 0,
        y: -60,
        ease: "power2.in",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "20% top",
          scrub: true,
        },
      });

      // Scroll indicator fade
      gsap.to(scrollIndicatorRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "5% top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [renderFrame]);

  // Hero text entrance animation (after loading)
  useEffect(() => {
    if (!isLoaded) return;

    const tl = gsap.timeline({ delay: 0.2 });

    if (logoRef.current) {
      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1.8, ease: "power3.out" }
      );
    }

    if (titleRef.current) {
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.4, ease: "power3.out" },
        "-=1.2"
      );
    }

    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
        "-=1"
      );
    }

    if (scrollIndicatorRef.current) {
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.6"
      );
    }
  }, [isLoaded]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative"
      style={{ height: "600vh" }}
    >
      {/* Sticky canvas viewport */}
      <div
        className="sticky top-0 w-full overflow-hidden"
        style={{ height: "100vh" }}
      >
        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{
            willChange: "transform",
            opacity: canvasReady ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}
        />

        {/* Gradient overlay — bottom fade */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.1) 0%, transparent 20%, transparent 60%, rgba(10,10,10,0.8) 85%, rgba(10,10,10,1) 100%)",
          }}
        />

        {/* Top gradient for nav */}
        <div
          className="absolute top-0 left-0 right-0 pointer-events-none"
          style={{
            height: "200px",
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.7) 0%, transparent 100%)",
          }}
        />

        {/* Loading Screen */}
        {!isLoaded && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center z-20"
            style={{ background: "rgba(10, 10, 10, 0.92)" }}
          >
            {/* Logo during load */}
            <div className="mb-12 opacity-80">
              <Image
                src="/logo/PalazzoVersaceDubai_id01WnOJwe_2.svg"
                alt="Palazzo Versace Dubai"
                width={180}
                height={80}
                className="w-44 h-auto"
                style={{ filter: "brightness(0) invert(1)" }}
                priority
              />
            </div>

            {/* Progress bar */}
            <div className="w-48 flex flex-col items-center gap-4">
              <div
                className="w-full h-px bg-opacity-20"
                style={{ background: "rgba(188,155,106,0.2)" }}
              >
                <div
                  ref={progressBarRef}
                  className="h-full transition-all duration-300"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--color-gold-dark), var(--color-gold-light))",
                    width: `${loadingProgress}%`,
                  }}
                />
              </div>
              <div
                ref={loadingTextRef}
                className="text-xs tracking-widest uppercase"
                style={{
                  color: "var(--color-gold)",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.3em",
                }}
              >
                {loadingProgress < 100 ? `${loadingProgress}%` : "Entering"}
              </div>
            </div>
          </div>
        )}

        {/* Hero Overlay Content */}
        <div
          ref={overlayRef}
          className="absolute inset-0 flex flex-col items-center justify-end pb-20 z-10"
          style={{ opacity: isLoaded ? 1 : 0 }}
        >
          {/* Center content */}
          <div className="flex flex-col items-center text-center px-6">
            {/* Logo */}
            <div ref={logoRef} className="mb-8 opacity-0">
              <Image
                src="/logo/PalazzoVersaceDubai_id01WnOJwe_2.svg"
                alt="Palazzo Versace Dubai"
                width={220}
                height={80}
                className="w-48 md:w-64 h-auto mx-auto"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </div>

            {/* Gold divider */}
            <div
              ref={titleRef}
              className="opacity-0 flex flex-col items-center gap-6"
            >
              <div className="flex items-center gap-4 w-full max-w-xs">
                <div
                  className="flex-1 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, var(--color-gold))",
                  }}
                />
                <div
                  className="text-xs tracking-widest"
                  style={{
                    color: "var(--color-gold)",
                    fontFamily: "var(--font-body)",
                    letterSpacing: "0.3em",
                  }}
                >
                  DUBAI
                </div>
                <div
                  className="flex-1 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--color-gold), transparent)",
                  }}
                />
              </div>

              <h1
                className="text-display-xl"
                style={{
                  color: "var(--color-text)",
                  textShadow: "0 2px 40px rgba(0,0,0,0.8)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 300,
                  fontSize: "clamp(2.5rem, 6vw, 7rem)",
                  letterSpacing: "0.06em",
                  lineHeight: 1,
                }}
              >
                PALAZZO VERSACE
              </h1>
            </div>

            {/* Subtitle */}
            <div ref={subtitleRef} className="opacity-0 mt-6">
              <p
                className="text-sm md:text-base tracking-widest uppercase"
                style={{
                  color: "rgba(245, 240, 232, 0.7)",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.3em",
                  textShadow: "0 1px 20px rgba(0,0,0,0.8)",
                }}
              >
                An Experience Beyond Imagination
              </p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10 opacity-0"
        >
          <span
            className="text-xs tracking-widest uppercase"
            style={{
              color: "rgba(188,155,106,0.7)",
              fontFamily: "var(--font-body)",
              letterSpacing: "0.3em",
            }}
          >
            Scroll
          </span>
          <div className="relative w-px h-12 overflow-hidden">
            <div
              className="absolute top-0 left-0 w-full h-full"
              style={{ background: "rgba(188,155,106,0.3)" }}
            />
            <div
              className="absolute w-full animate-bounce"
              style={{
                background: "var(--color-gold)",
                height: "40%",
                animation: "scrollDown 1.5s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollDown {
          0% {
            top: -40%;
            opacity: 0;
          }
          30% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
