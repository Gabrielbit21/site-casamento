"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import styles from "./Gallery.module.css";

import EarthOrnaments from "@/components/EarthOrnaments";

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

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const reduceMotion = useReducedMotion();

  const [selectedPhoto, setSelectedPhoto] =
    useState<number | null>(null);

  const previewPhotos = photos.slice(0, INITIAL_VISIBLE_PHOTOS);
  const remainingPhotos = photos.slice(INITIAL_VISIBLE_PHOTOS);

  const currentPhoto =
    selectedPhoto !== null
      ? photos[selectedPhoto]
      : null;

  const hasMorePhotos =
    photos.length > INITIAL_VISIBLE_PHOTOS;

  const openPhoto = (index: number) => {
    setSelectedPhoto(index);
  };

  const closePhoto = () => {
    setSelectedPhoto(null);
  };

  const showPreviousPhoto = () => {
    if (selectedPhoto === null) {
      return;
    }

    setSelectedPhoto(
      selectedPhoto === 0
        ? photos.length - 1
        : selectedPhoto - 1
    );
  };

  const showNextPhoto = () => {
    if (selectedPhoto === null) {
      return;
    }

    setSelectedPhoto(
      selectedPhoto === photos.length - 1
        ? 0
        : selectedPhoto + 1
    );
  };

  useEffect(() => {
    if (selectedPhoto === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        closePhoto();
      }

      if (event.key === "ArrowLeft") {
        showPreviousPhoto();
      }

      if (event.key === "ArrowRight") {
        showNextPhoto();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow = "";

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [selectedPhoto]);

  return (
    <>
      <section
        className="gallery-section"
        aria-labelledby="pre-wedding-gallery-title"
        style={{ paddingBlock: "clamp(2.5rem, 5vw, 4rem)" }}
      >
        <EarthOrnaments variant="gallery" />
        <div className={styles.content}>
          <h2 id="pre-wedding-gallery-title" className={styles.label}>
            ENSAIO PRÉ-CASAMENTO
          </h2>

          <div className={styles.preview}>
            <div className={styles.mosaic}>
              {previewPhotos.map((photo, index) => (
                <button
                  type="button"
                  className={styles.tile}
                  key={photo.src}
                  onClick={() => openPhoto(index)}
                  aria-label={`Abrir fotografia ${index + 1}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 440px) 50vw, 195px"
                    className="gallery-image"
                  />
                </button>
              ))}
            </div>

            {hasMorePhotos && (
              <button
                type="button"
                className={styles.toggle}
                onClick={() => setShowAll((current) => !current)}
                aria-expanded={showAll}
                aria-controls="pre-wedding-more-photos"
              >
                {showAll ? "Ver menos" : "Ver mais"}
                <span aria-hidden="true">{showAll ? "−" : "+"}</span>
              </button>
            )}
          </div>

          <div id="pre-wedding-more-photos">
            <AnimatePresence initial={false}>
              {showAll && (
                <motion.div
                  key="remaining-photos"
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.48,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ overflow: "hidden" }}
                >
                  <div className={styles.expandedGrid}>
                    {remainingPhotos.map((photo, index) => (
                      <button
                        type="button"
                        className="gallery-item"
                        key={photo.src}
                        onClick={() => openPhoto(index + INITIAL_VISIBLE_PHOTOS)}
                        aria-label={`Abrir fotografia ${index + INITIAL_VISIBLE_PHOTOS + 1}`}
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {currentPhoto && (
        <div
          className="gallery-lightbox"
          onClick={closePhoto}
        >
          <button
            type="button"
            className="gallery-close"
            onClick={closePhoto}
            aria-label="Fechar fotografia"
          >
            ×
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                className="gallery-navigation gallery-navigation-left"
                onClick={(event) => {
                  event.stopPropagation();
                  showPreviousPhoto();
                }}
                aria-label="Fotografia anterior"
              >
                ←
              </button>

              <button
                type="button"
                className="gallery-navigation gallery-navigation-right"
                onClick={(event) => {
                  event.stopPropagation();
                  showNextPhoto();
                }}
                aria-label="Próxima fotografia"
              >
                →
              </button>
            </>
          )}

          <div
            className="gallery-lightbox-image"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <Image
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              fill
              sizes="95vw"
              quality={95}
              className="gallery-image-full"
            />
          </div>

          <div className="gallery-counter">
            {selectedPhoto !== null &&
              `${selectedPhoto + 1} / ${
                photos.length
              }`}
          </div>
        </div>
      )}
    </>
  );
}
