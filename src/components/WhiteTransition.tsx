"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import EarthOrnaments from "@/components/EarthOrnaments";
import styles from "./WhiteTransition.module.css";

export default function WhiteTransition() {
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
      data-theme-surface="green"
      style={{ pointerEvents: "none" }}
    >
      <div className={styles.sticky}>
        <motion.section
          className={styles.panel}
          data-theme-surface="light"
          style={{
            y: reduceMotion ? 0 : panelY,
            scaleX: reduceMotion ? 1 : panelScaleX,
            borderRadius: reduceMotion ? 0 : panelRadius,
          }}
        >
          <EarthOrnaments variant="transition" />
          <motion.div
            className={styles.content}
            style={{
              opacity: reduceMotion ? 1 : contentOpacity,
              y: reduceMotion ? 0 : contentY,
            }}
          >
            <p className={styles.label}>MURAL</p>
            <h2>
              O casamento pelo olhar
              <br />
              de quem viveu com a gente.
            </h2>
          </motion.div>
        </motion.section>
      </div>
    </section>
  );
}
