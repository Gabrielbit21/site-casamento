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
    offset: ["start end", "start center"],
  });

  const panelY = useTransform(scrollYProgress, [0, 1], [64, 0]);
  const panelScaleX = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const panelRadius = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [0.75, 1]);
  const contentY = useTransform(scrollYProgress, [0, 0.85], [20, 0]);

  return (
    <section
      ref={sectionRef}
      className={styles.transition}
      style={{ pointerEvents: "none" }}
    >
      <div className={styles.sticky}>
        <motion.section
          className="story-panel"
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
          </motion.div>
        </motion.section>
      </div>
    </section>
  );
}
