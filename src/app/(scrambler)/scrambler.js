"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ScrambleText = ({ text, duration = 2 }) => {
  const [scrambledText, setScrambledText] = useState("");
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

  useEffect(() => {
    let currentText = text.split("");
    let scrambled = currentText.map(() => characters[Math.floor(Math.random() * characters.length)]);
    
    let index = 0;
    const interval = setInterval(() => {
      scrambled[index] = currentText[index]; // Gradually replace random characters with actual letters
      setScrambledText(scrambled.join(""));
      
      index++;
      if (index >= currentText.length) clearInterval(interval);
    }, (duration * 1000) / text.length);

    return () => clearInterval(interval);
  }, [text, duration]);

  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="text-3xl font-bold"
    >
      {scrambledText}
    </motion.p>
  );
};

export default ScrambleText;
