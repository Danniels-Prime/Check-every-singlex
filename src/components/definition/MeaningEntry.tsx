"use client";

import { useTranscriptStore } from "@/hooks/useTranscriptStore";
import type { Meaning } from "@/lib/dictionaryTypes";

interface MeaningEntryProps {
  meaning: Meaning;
}

export function MeaningEntry({ meaning }: MeaningEntryProps) {
  const { dispatch } = useTranscriptStore();

  const allSynonyms = [
    ...meaning.synonyms,
    ...meaning.definitions.flatMap((d) => d.synonyms ?? []),
  ].filter((v, i, a) => a.indexOf(v) === i).slice(0, 8);

  const allAntonyms = [
    ...meaning.antonyms,
    ...meaning.definitions.flatMap((d) => d.antonyms ?? []),
  ].filter((v, i, a) => a.indexOf(v) === i).slice(0, 8);

  function lookupWord(word: string) {
    dispatch({ type: "SELECT_WORD", id: `lookup-${word}`, text: word });
  }

  return (
    <div className="space-y-3">
      {meaning.definitions.slice(0, 5).map((def, i) => (
        <div key={i} className="space-y-1">
          <p className="text-sm text-foreground">
            <span className="text-muted-foreground text-xs mr-2 font-mono">{i + 1}.</span>
            {def.definition}
          </p>
          {def.example && (
            <p className="text-xs text-muted-foreground italic pl-4">
              &ldquo;{def.example}&rdquo;
            </p>
          )}
        </div>
      ))}

      {allSynonyms.length > 0 && (
        <div className="pt-1">
          <p className="text-xs text-muted-foreground mb-1.5">Synonyms</p>
          <div className="flex flex-wrap gap-1.5">
            {allSynonyms.map((word) => (
              <button
                key={word}
                onClick={() => lookupWord(word)}
                className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      )}

      {allAntonyms.length > 0 && (
        <div className="pt-1">
          <p className="text-xs text-muted-foreground mb-1.5">Antonyms</p>
          <div className="flex flex-wrap gap-1.5">
            {allAntonyms.map((word) => (
              <button
                key={word}
                onClick={() => lookupWord(word)}
                className="px-2 py-0.5 rounded-full text-xs border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
