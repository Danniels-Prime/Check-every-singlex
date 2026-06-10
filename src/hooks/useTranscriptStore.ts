"use client";

import { createContext, useContext, useReducer, Dispatch } from "react";
import type { TranscriptSegment, Word } from "@/lib/transcriptTypes";

interface TranscriptState {
  segments: TranscriptSegment[];
  interimWords: Word[];
  selectedWordId: string | null;
  selectedWordText: string | null;
}

type TranscriptAction =
  | { type: "FINALIZE_SEGMENT"; words: Word[]; segmentId: string }
  | { type: "UPDATE_INTERIM"; words: Word[] }
  | { type: "SELECT_WORD"; id: string; text: string }
  | { type: "CLEAR_SELECTION" }
  | { type: "CLEAR_ALL" };

const initialState: TranscriptState = {
  segments: [],
  interimWords: [],
  selectedWordId: null,
  selectedWordText: null,
};

function reducer(state: TranscriptState, action: TranscriptAction): TranscriptState {
  switch (action.type) {
    case "FINALIZE_SEGMENT":
      if (action.words.length === 0) return { ...state, interimWords: [] };
      return {
        ...state,
        interimWords: [],
        segments: [
          ...state.segments,
          {
            id: action.segmentId,
            words: action.words,
            isFinal: true,
            timestamp: Date.now(),
          },
        ],
      };
    case "UPDATE_INTERIM":
      return { ...state, interimWords: action.words };
    case "SELECT_WORD":
      return { ...state, selectedWordId: action.id, selectedWordText: action.text };
    case "CLEAR_SELECTION":
      return { ...state, selectedWordId: null, selectedWordText: null };
    case "CLEAR_ALL":
      return initialState;
    default:
      return state;
  }
}

export const TranscriptContext = createContext<{
  state: TranscriptState;
  dispatch: Dispatch<TranscriptAction>;
} | null>(null);

export function useTranscriptStore() {
  const ctx = useContext(TranscriptContext);
  if (!ctx) throw new Error("useTranscriptStore must be used inside TranscriptProvider");
  return ctx;
}

export function useTranscriptReducer() {
  return useReducer(reducer, initialState);
}
