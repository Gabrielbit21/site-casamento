"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import styles from "./StoryTransition.module.css";

export default function StoryTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.1"],
  });

  const panelY = useTransform(scrollYProgress, [0, 1], [150, 0]);
  const panelScaleX = useTransform(scrollYProgress, [0, 1], [0.90, 1]);
  const panelRadius = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0.12, 0.95], [0.45, 1]);
  const contentY = useTransform(scrollYProgress, [0, 0.85], [42, 0]);

  return (
    <section
      ref={sectionRef}
      className={styles.transition}
      data-theme-surface="light"
      style={{ pointerEvents: "none" }}
    >
      <div className={styles.sticky}>
        <motion.section
          className="story-panel"
          data-theme-surface="green"
          style={{
            y: reduceMotion ? 0 : panelY,
            scaleX: reduceMotion ? 1 : panelScaleX,
            borderRadius: reduceMotion ? 0 : panelRadius,
          }}
        >
          <motion.div
            className="story-content"
            style={{
              opacity: reduceMotion ? 1 : contentOpacity,
              y: reduceMotion ? 0 : contentY,
            }}
          >
            <p className="story-label">NOSSA HISTÓRIA</p>
            <h2>
              Um novo capítulo
              <br />
              está prestes a iniciar.
            </h2>
            <p className="story-text" style={{ marginTop: "1.8rem" }}>
              Queremos viver este dia tão especial ao lado de quem faz parte da nossa história.
              Será uma alegria ter você conosco para celebrar o amor e o início da nossa vida a dois.
            </p>
          </motion.div>
        </motion.section>
      </div>
    </section>
  );
}
