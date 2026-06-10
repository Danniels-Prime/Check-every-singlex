"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TranscriptSegment } from "./TranscriptSegment";
import { InterimWord } from "./InterimWord";
import { useTranscriptStore } from "@/hooks/useTranscriptStore";

export function TranscriptDisplay() {
  const { state, dispatch } = useTranscriptStore();
  const { segments, interimWords, selectedWordId } = state;
  const bottomRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  }, [segments.length, interimWords.length, reduced]);

  if (segments.length === 0 && interimWords.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground text-sm text-center px-8">
          Tap the microphone to start transcribing.
          <br />
          <span className="text-xs opacity-60">Tap any word for its definition.</span>
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 leading-relaxed">
      <p className="text-lg leading-8 text-foreground">
        <AnimatePresence initial={false}>
          {segments.map((segment) => (
            <motion.span
              key={segment.id}
              initial={reduced ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <TranscriptSegment
                segment={segment}
                selectedWordId={selectedWordId}
                onSelectWord={(id, text) =>
                  dispatch({ type: "SELECT_WORD", id, text })
                }
              />
            </motion.span>
          ))}
        </AnimatePresence>
        <InterimWord words={interimWords} />
      </p>
      <div ref={bottomRef} className="h-4" />
    </div>
  );
}
