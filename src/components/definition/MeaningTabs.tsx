"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { MeaningEntry } from "./MeaningEntry";
import { cn } from "@/lib/cn";
import type { Meaning } from "@/lib/dictionaryTypes";

interface MeaningTabsProps {
  meanings: Meaning[];
}

export function MeaningTabs({ meanings }: MeaningTabsProps) {
  if (meanings.length === 0) return null;

  if (meanings.length === 1) {
    return (
      <div className="pt-1">
        <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-3">
          {meanings[0].partOfSpeech}
        </p>
        <MeaningEntry meaning={meanings[0]} />
      </div>
    );
  }

  return (
    <Tabs.Root defaultValue={meanings[0].partOfSpeech} className="pt-1">
      <Tabs.List className="flex gap-1 mb-4 flex-wrap">
        {meanings.map((m) => (
          <Tabs.Trigger
            key={m.partOfSpeech}
            value={m.partOfSpeech}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-colors",
              "text-muted-foreground hover:text-foreground hover:bg-muted",
              "data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
            )}
          >
            {m.partOfSpeech}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {meanings.map((m) => (
        <Tabs.Content key={m.partOfSpeech} value={m.partOfSpeech}>
          <MeaningEntry meaning={m} />
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
