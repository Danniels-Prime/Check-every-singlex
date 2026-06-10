"use client";

import { useCallback, useState } from "react";
import { TranscriptContext, useTranscriptReducer } from "@/hooks/useTranscriptStore";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { TranscriptDisplay } from "./TranscriptDisplay";
import { StatusBar } from "./StatusBar";
import { DefinitionPanel } from "@/components/definition/DefinitionPanel";
import type { Word } from "@/lib/transcriptTypes";

export function TranscriptionPage() {
  const [state, dispatch] = useTranscriptReducer();
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const handleFinalSegment = useCallback(
    (words: Word[], segmentId: string) => {
      dispatch({ type: "FINALIZE_SEGMENT", words, segmentId });
    },
    [dispatch]
  );

  const handleInterim = useCallback(
    (words: Word[]) => {
      dispatch({ type: "UPDATE_INTERIM", words });
    },
    [dispatch]
  );

  const handleError = useCallback((msg: string) => {
    setErrorMessage(msg);
  }, []);

  const { state: recognitionState, isSupported, toggle } = useSpeechRecognition({
    onFinalSegment: handleFinalSegment,
    onInterim: handleInterim,
    onError: handleError,
  });

  return (
    <TranscriptContext.Provider value={{ state, dispatch }}>
      <div className="flex flex-col h-[100dvh] overflow-hidden">
        <StatusBar
          recognitionState={recognitionState}
          errorMessage={errorMessage}
          onToggle={toggle}
          isSupported={isSupported}
        />
        <TranscriptDisplay />
        <DefinitionPanel />
      </div>
    </TranscriptContext.Provider>
  );
}
