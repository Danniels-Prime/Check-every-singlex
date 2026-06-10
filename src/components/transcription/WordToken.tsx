"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import type { Word } from "@/lib/transcriptTypes";

interface WordTokenProps {
  word: Word;
  isSelected: boolean;
  onSelect: (id: string, text: string) => void;
}

export function WordToken({ word, isSelected, onSelect }: WordTokenProps) {
  const reduced = useReducedMotion();

  if (!word.text) {
    return <span className="text-foreground">{word.raw} </span>;
  }

  return (
    <motion.span
      layout={reduced ? false : "position"}
      onClick={() => onSelect(word.id, word.text)}
      aria-label={`Look up "${word.text}"`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect(word.id, word.text);
      }}
      className={cn(
        "inline-block cursor-pointer rounded px-0.5 py-0.5 transition-colors duration-150 select-none",
        "hover:bg-primary/20 hover:text-primary",
        isSelected
          ? "bg-primary/30 text-primary font-semibold ring-1 ring-primary/60"
          : "text-foreground"
      )}
    >
      {word.raw}
    </motion.span>
  );
}
