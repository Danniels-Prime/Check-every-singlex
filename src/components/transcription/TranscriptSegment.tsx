"use client";

import { WordToken } from "./WordToken";
import type { TranscriptSegment as TSegment } from "@/lib/transcriptTypes";

interface TranscriptSegmentProps {
  segment: TSegment;
  selectedWordId: string | null;
  onSelectWord: (id: string, text: string) => void;
}

export function TranscriptSegment({
  segment,
  selectedWordId,
  onSelectWord,
}: TranscriptSegmentProps) {
  return (
    <span className="inline">
      {segment.words.map((word) => (
        <span key={word.id}>
          <WordToken
            word={word}
            isSelected={selectedWordId === word.id}
            onSelect={onSelectWord}
          />{" "}
        </span>
      ))}
    </span>
  );
}
