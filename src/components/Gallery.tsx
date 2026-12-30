"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import EarthOrnaments from "@/components/EarthOrnaments";
import styles from "./Gallery.module.css";

const photos = [
  {
    src: "/images/testes/foto1.jpeg",
    alt: "Gabriel e Luana juntos",
  },
  {
    src: "/images/testes/foto2.jpeg",
    alt: "Gabriel e Luana em um momento especial",
  },
  {
    src: "/images/testes/foto3.jpeg",
    alt: "Gabriel e Luana sorrindo juntos",
  },
  {
    src: "/images/testes/foto4.jpeg",
    alt: "Gabriel e Luana em um momento descontraído",
  },
  {
    src: "/images/testes/foto5.jpeg",
    alt: "Gabriel e Luana juntos em mais uma memória especial",
  },

  /*
   * Quando adicionarmos novas fotos,
   * continuaremos colocando aqui.
   *
   * Exemplo:
   *
   * {
   *   src: "/images/testes/foto6.jpeg",
   *   alt: "Gabriel e Luana",
   * },
   */
];

const INITIAL_VISIBLE_PHOTOS = 4;

function GalleryIcon({ name }: { name: "previous" | "next" | "close" | "plus" | "minus" }) {
  const paths = {
    previous: "M19 12H5m7-7-7 7 7 7",
    next: "M5 12h14m-7-7 7 7-7 7",
    close: "m6 6 12 12M18 6 6 18",
    plus: "M12 5v14M5 12h14",
    minus: "M5 12h14",
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const shouldReturnToPreview = useRef(false);
  const previewPhotos = photos.slice(0, INITIAL_VISIBLE_PHOTOS);
  const hiddenCount = Math.max(0, photos.length - INITIAL_VISIBLE_PHOTOS);
  const currentPhoto = selectedPhoto === null ? null : photos[selectedPhoto];
  const lightboxOpen = currentPhoto !== null;

  const openPhoto = (index: number) => setSelectedPhoto(index);
  const closePhoto = () => setSelectedPhoto(null);
  const showPreviousPhoto = () =>
    setSelectedPhoto((current) => current === null ? null : (current + photos.length - 1) % photos.length);
  const showNextPhoto = () =>
    setSelectedPhoto((current) => current === null ? null : (current + 1) % photos.length);

  const collapseGallery = () => {
    shouldReturnToPreview.current = true;
    setShowAll(false);
  };

  useEffect(() => {
    if (!showAll && shouldReturnToPreview.current) {
      shouldReturnToPreview.current = false;
      headingRef.current?.scrollIntoView({ block: "start", behavior: reduceMotion ? "instant" : "smooth" });
      toggleRef.current?.focus({ preventScroll: true });
    }
  }, [showAll, reduceMotion]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedPhoto((current) => current === null ? null : (current + photos.length - 1) % photos.length);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedPhoto((current) => current === null ? null : (current + 1) % photos.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [lightboxOpen]);

  return (
    <>
      <section
        className="gallery-section"
        data-theme-surface="light"
        aria-labelledby="pre-wedding-gallery-title"
        style={{ paddingBlock: "clamp(2.5rem, 5vw, 4rem)" }}
      >
        <EarthOrnaments variant="gallery" />
        <div className={styles.content}>
          <h2 ref={headingRef} id="pre-wedding-gallery-title" className={styles.label}>
            ENSAIO PRÉ-CASAMENTO
          </h2>

          {!showAll && (
            <div className={styles.preview}>
              <div className={styles.mosaic}>
                {previewPhotos.map((photo, index) => {
                  const moreTile = hiddenCount > 0 && index === INITIAL_VISIBLE_PHOTOS - 1;
                  return (
                    <button
                      type="button"
                      className={styles.tile}
                      key={photo.src}
                      onClick={() => moreTile ? setShowAll(true) : openPhoto(index)}
                      aria-label={moreTile ? `Ver todas as ${photos.length} fotografias, mais ${hiddenCount}` : `Abrir fotografia ${index + 1}`}
                      aria-expanded={moreTile ? showAll : undefined}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 440px) 50vw, 195px"
                        className="gallery-image"
                      />
                      {moreTile && (
                        <span className={styles.moreOverlay} aria-hidden="true">
                          <span className={styles.moreCount}>+{hiddenCount}</span>
                          <span className={styles.moreLabel}>{hiddenCount === 1 ? "foto" : "fotos"}</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {hiddenCount > 0 && (
                <button
                  ref={toggleRef}
                  type="button"
                  className={`${styles.toggle} ${styles.previewToggle}`}
                  onClick={() => setShowAll(true)}
                  aria-expanded={false}
                  aria-controls="pre-wedding-more-photos"
                >
                  <span>Ver mais</span><GalleryIcon name="plus" />
                </button>
              )}
            </div>
          )}

          <div id="pre-wedding-more-photos">
            {showAll && (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0.65, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.expandedGrid}>
                  {photos.map((photo, index) => (
                    <button
                      type="button"
                      className="gallery-item"
                      key={photo.src}
                      onClick={() => openPhoto(index)}
                      aria-label={`Abrir fotografia ${index + 1}`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 440px) 90vw, 390px"
                        className="gallery-image"
                      />
                      <span className="gallery-hover"><span>Ver foto</span></span>
                    </button>
                  ))}
                </div>
                <div className={styles.collapseRow}>
                  <button type="button" className={styles.toggle} onClick={collapseGallery}
                    aria-expanded={true} aria-controls="pre-wedding-more-photos">
                    <span>Ver menos</span><GalleryIcon name="minus" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {currentPhoto && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="Galeria de fotografias" onClick={closePhoto}>
          <div className={styles.lightboxTop}>
            <button ref={closeRef} type="button" className={styles.lightboxButton}
              onClick={(event) => { event.stopPropagation(); closePhoto(); }} aria-label="Fechar fotografia">
              <GalleryIcon name="close" />
            </button>
          </div>

          <div className={styles.lightboxStage} onClick={(event) => event.stopPropagation()}>
            <Image src={currentPhoto.src} alt={currentPhoto.alt} fill sizes="95vw" quality={95} className="gallery-image-full" />
          </div>

          <div className={styles.lightboxControls} onClick={(event) => event.stopPropagation()}>
            {photos.length > 1 && (
              <button type="button" className={styles.lightboxButton} onClick={showPreviousPhoto} aria-label="Fotografia anterior">
                <GalleryIcon name="previous" />
              </button>
            )}
            <span className={styles.counter} aria-live="polite">{(selectedPhoto ?? 0) + 1} / {photos.length}</span>
            {photos.length > 1 && (
              <button type="button" className={styles.lightboxButton} onClick={showNextPhoto} aria-label="Próxima fotografia">
                <GalleryIcon name="next" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
