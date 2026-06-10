export type RecognitionState = "idle" | "listening" | "paused" | "error";

export interface Word {
  id: string;
  text: string;
  raw: string;
  isFinal: boolean;
}

export interface TranscriptSegment {
  id: string;
  words: Word[];
  isFinal: boolean;
  timestamp: number;
}
