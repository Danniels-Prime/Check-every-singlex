"use client";

import { X } from "lucide-react";
import { PhoneticBlock } from "./PhoneticBlock";
import { MeaningTabs } from "./MeaningTabs";
import { DefinitionSkeleton } from "./DefinitionSkeleton";
import { EmptyDefinition } from "./EmptyDefinition";
import { useDefinition } from "@/hooks/useDefinition";

interface DefinitionContentProps {
  word: string;
  onClose: () => void;
}

export function DefinitionContent({ word, onClose }: DefinitionContentProps) {
  const { data, isLoading, error } = useDefinition(word);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-start justify-between px-5 pt-5 pb-3 shrink-0">
        <div className="min-w-0">
          <h2 className="text-2xl font-bold text-foreground capitalize">{word}</h2>
          {data?.[0] && <PhoneticBlock entry={data[0]} />}
        </div>
        <button
          onClick={onClose}
          aria-label="Close definition panel"
          className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors ml-3 shrink-0"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="h-px bg-border shrink-0" />

      <div className="flex-1 overflow-y-auto px-5 pb-6">
        {isLoading && <DefinitionSkeleton />}
        {!isLoading && error === "not_found" && <EmptyDefinition word={word} />}
        {!isLoading && error === "network_error" && (
          <EmptyDefinition word={word} isNetworkError />
        )}
        {!isLoading && !error && data && data.length > 0 && (
          <div className="pt-4">
            <MeaningTabs meanings={data[0].meanings} />
          </div>
        )}
      </div>
    </div>
  );
}
