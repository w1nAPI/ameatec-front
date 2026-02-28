import React, { ReactNode } from "react";
import styles from "./GradientBackend.module.css";

type GradientBackendProps = {
  children: ReactNode;
};

export default function GradientBackend({ children }: GradientBackendProps) {
  return (
    <div className={`${styles.gradientBackend} fade-in-up`}>
      <div className={styles.animatedGradient}></div>
      <div className={styles.accent}></div>
      <div className={styles.accent}></div>
      <div className={styles.accent}></div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
