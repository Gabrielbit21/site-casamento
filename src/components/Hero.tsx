"use client";

import Image from "next/image";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import {
  useEffect,
  useRef,
  useState,
} from "react";

const VIDEO_SRC = "/videos/pre-wedding-teste.mp4";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [videoAvailable, setVideoAvailable] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  // Preserve the approved photo until the local video can play.
  useEffect(() => {
    if (reduceMotion) return;
    const controller = new AbortController();
    fetch(VIDEO_SRC, {
      method: "HEAD",
      cache: "no-cache",
      signal: controller.signal,
    }).then((response) => {
      const contentType = response.headers.get("content-type") ?? "";
      if (response.ok && (contentType.includes("video/") || contentType.includes("application/octet-stream"))) {
        setVideoAvailable(true);
      }
    }).catch(() => {
      // The original photo remains visible if the file is unavailable.
    });
    return () => controller.abort();
  }, [reduceMotion]);

  const heroRef =
    useRef<HTMLElement>(
      null
    );

  const { scrollY } =
    useScroll();

  const {
    scrollYProgress,
  } = useScroll({
    target: heroRef,
    offset: [
      "start start",
      "end end",
    ],
  });

  const [
    experienceStarted,
    setExperienceStarted,
  ] =
    useState(false);

  const [
    headerVisible,
    setHeaderVisible,
  ] =
    useState(false);

  useMotionValueEvent(
    scrollY,
    "change",
    (latest) => {
      setExperienceStarted(
        latest > 10
      );
    }
  );

  useMotionValueEvent(
    scrollYProgress,
    "change",
    (latest) => {
      setHeaderVisible(
        latest >= 0.22 &&
          latest < 0.93
      );
    }
  );

  const mediaScale =
    useTransform(
      scrollYProgress,
      [0.04, 0.9],
      [1, 0.82]
    );

  const mediaRadius =
    useTransform(
      scrollYProgress,
      [0.04, 0.9],
      [
        "0px",
        "26px",
      ]
    );

  const overlayOpacity =
    useTransform(
      scrollYProgress,
      [0, 0.15, 0.9],
      [1, 0.82, 0]
    );

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="hero-scroll"
      style={{
        height: "142svh",
        pointerEvents: "none",
      }}
    >
      <div className="hero-sticky">
        <motion.div
          className="hero-media"
          style={{
            scale:
              reduceMotion ? 1 : mediaScale,

            borderRadius:
              reduceMotion ? 0 : mediaRadius,
          }}
        >
          <div className="hero-background">
            <Image
              src="/images/testes/casal-jardim.jpg"
              alt="Gabriel e Luana"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="hero-image"
            />
            {videoAvailable && !reduceMotion && (
              <video
                src={VIDEO_SRC}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                onPlaying={() => setVideoPlaying(true)}
                onError={() => {
                  setVideoPlaying(false);
                  setVideoAvailable(false);
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  display: "block",
                  objectFit: "cover",
                  objectPosition: "center center",
                  transform: "scale(1.04)",
                  opacity: videoPlaying ? 1 : 0,
                  transition: "opacity 240ms ease",
                  pointerEvents: "none",
                }}
              />
            )}
          </div>

          <motion.div
            className="hero-overlay"
            style={{
              opacity:
                overlayOpacity,
            }}
          />
        </motion.div>

        <motion.header
          className="wedding-header"
          initial={false}
          animate={{
            opacity:
              headerVisible
                ? 1
                : 0,

            y:
              headerVisible
                ? 0
                : -14,
          }}
          transition={{
            duration: 0.45,
            ease: [
              0.22,
              1,
              0.36,
              1,
            ],
          }}
        >
          <div className="header-names">
            Gabriel{" "}
            <span>
              &
            </span>{" "}
            Luana
          </div>

          <div className="header-date">
            28 · 08 · 2027
          </div>
        </motion.header>

        <div className="hero-center">
          <motion.div
            className="hero-teaser"
            initial={false}
            animate={{
              opacity:
                experienceStarted
                  ? 0
                  : 1,

              y:
                experienceStarted
                  ? -28
                  : 0,

              scale:
                experienceStarted
                  ? 0.97
                  : 1,
            }}
            transition={{
              duration: 0.42,

              ease: [
                0.22,
                1,
                0.36,
                1,
              ],
            }}
          >
            <h1>
              Em breve
            </h1>

            <span className="hero-teaser-small">
              GABRIEL & LUANA
            </span>

            <span className="hero-teaser-date">
              28 · 08 · 2027
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
