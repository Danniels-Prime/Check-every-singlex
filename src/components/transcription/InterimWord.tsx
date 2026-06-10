"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Word } from "@/lib/transcriptTypes";

interface InterimWordProps {
  words: Word[];
}

export function InterimWord({ words }: InterimWordProps) {
  const reduced = useReducedMotion();

  if (words.length === 0) return null;

  return (
    <span className="opacity-50 italic text-foreground">
      {words.map((w) => w.raw).join(" ")}
      <motion.span
        animate={reduced ? {} : { opacity: [1, 0.2, 1] }}
        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        className="ml-0.5 inline-block"
      >
        ▋
      </motion.span>
    </span>
  );
}
