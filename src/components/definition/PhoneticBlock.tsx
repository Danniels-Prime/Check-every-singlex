"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { playAudio } from "@/lib/audioUtils";
import type { DictionaryEntry } from "@/lib/dictionaryTypes";

interface PhoneticBlockProps {
  entry: DictionaryEntry;
}

export function PhoneticBlock({ entry }: PhoneticBlockProps) {
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();

  const phonetic =
    entry.phonetic ??
    entry.phonetics.find((p) => p.text)?.text;

  const audioUrl = entry.phonetics.find((p) => p.audio && p.audio.trim())?.audio;

  async function handlePlay() {
    if (!audioUrl || playing) return;
    setPlaying(true);
    await playAudio(audioUrl);
    setTimeout(() => setPlaying(false), 800);
  }

  if (!phonetic && !audioUrl) return null;

  return (
    <div className="flex items-center gap-2 mt-1">
      {phonetic && (
        <span className="text-sm font-mono text-muted-foreground">{phonetic}</span>
      )}
      {audioUrl && (
        <motion.button
          onClick={handlePlay}
          aria-label="Play pronunciation"
          animate={playing && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }}
          transition={{ duration: 0.3 }}
          className="p-1 rounded-full text-primary hover:bg-primary/10 transition-colors"
        >
          <Volume2 className="h-4 w-4" />
        </motion.button>
      )}
    </div>
  );
}
