"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RecognitionState, Word } from "@/lib/transcriptTypes";

interface SpeechRecognitionResult {
  isFinal: boolean;
  [0]: { transcript: string };
}

interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}

interface UseSpeechRecognitionOptions {
  onFinalSegment: (words: Word[], segmentId: string) => void;
  onInterim: (words: Word[]) => void;
  onError?: (msg: string) => void;
}

interface UseSpeechRecognitionResult {
  state: RecognitionState;
  isSupported: boolean;
  start: () => void;
  stop: () => void;
  toggle: () => void;
}

function tokenize(transcript: string, segmentId: string, isFinal: boolean): Word[] {
  return transcript
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((raw, i) => ({
      id: `${segmentId}-${i}`,
      text: raw.replace(/[^a-zA-Z0-9'-]/g, "").toLowerCase(),
      raw,
      isFinal,
    }));
}

export function useSpeechRecognition({
  onFinalSegment,
  onInterim,
  onError,
}: UseSpeechRecognitionOptions): UseSpeechRecognitionResult {
  const [state, setState] = useState<RecognitionState>("idle");
  const stateRef = useRef<RecognitionState>("idle");
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const segmentIdRef = useRef<string>(crypto.randomUUID());

  const isSupported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  const updateState = useCallback((next: RecognitionState) => {
    stateRef.current = next;
    setState(next);
  }, []);

  useEffect(() => {
    if (!isSupported) return;

    type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };

    const SpeechRecognitionImpl = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRecognitionImpl) return;

    const recognition = new SpeechRecognitionImpl();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const segId = segmentIdRef.current;
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript;
        if (result.isFinal) {
          const words = tokenize(text, segId, true);
          onFinalSegment(words, segId);
          segmentIdRef.current = crypto.randomUUID();
        } else {
          onInterim(tokenize(text, segId, false));
        }
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error === "not-allowed") {
        updateState("error");
        onError?.("Microphone access denied. Please allow microphone access.");
      } else if (event.error !== "no-speech") {
        updateState("error");
        onError?.(`Recognition error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      if (stateRef.current === "listening") {
        try { recognition.start(); } catch { /* already starting */ }
      }
    };

    return () => {
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      try { recognition.stop(); } catch { /* ignore */ }
    };
  }, [isSupported, onFinalSegment, onInterim, onError, updateState]);

  const start = useCallback(() => {
    if (!recognitionRef.current || stateRef.current === "listening") return;
    try {
      recognitionRef.current.start();
      updateState("listening");
    } catch {
      updateState("error");
    }
  }, [updateState]);

  const stop = useCallback(() => {
    if (!recognitionRef.current) return;
    updateState("paused");
    try { recognitionRef.current.stop(); } catch { /* ignore */ }
  }, [updateState]);

  const toggle = useCallback(() => {
    if (stateRef.current === "listening") stop();
    else start();
  }, [start, stop]);

  return { state, isSupported, start, stop, toggle };
}
