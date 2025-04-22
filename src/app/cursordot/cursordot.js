"use client";

import { useEffect } from "react";
import styles from './cursor.module.css';
import { motion, useMotionValue, useSpring } from "framer-motion";

const CursorDot = () => {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  // Smooth animation
  const smoothX = useSpring(cursorX, { stiffness: 150, damping: 20 }); //increase stiffness to make thje dot follow cursor faster
  const smoothY = useSpring(cursorY, { stiffness: 150, damping: 20 }); //Increase damping → Dot slows down and moves smoother.

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    document.addEventListener("mousemove", moveCursor);
    return () => document.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className={styles.cursorDot}
      style={{
        left: smoothX,
        top: smoothY,
      }}
    />
  );
};

export default CursorDot;
