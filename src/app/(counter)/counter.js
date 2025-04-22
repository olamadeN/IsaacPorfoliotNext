"use client";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

const Counter = ({ from = 0o0, to = 100, duration = 50 }) => {
  const count = useMotionValue(from); // Stores the animated number
  const rounded = useTransform(count, (latest) => Math.round(latest)); // Ensures whole numbers

  const [displayNumber, setDisplayNumber] = useState(from);

  useEffect(() => {
    const controls = animate(count, to, { duration: duration, ease: "easeOut" });

    const unsubscribe = rounded.on("change", (latest) => setDisplayNumber(latest)); // Update state

    return () => {
      controls.stop(); // Stop animation when unmounting
      unsubscribe(); // Cleanup
    };
  }, [count, rounded, to, duration]);

  return (
    <motion.span >
      {displayNumber}
    </motion.span>
  );
};

export default Counter;
