"use client";

import { useEffect, useRef, useState } from "react";
import type { DictionaryEntry } from "@/lib/dictionaryTypes";

interface UseDefinitionResult {
  data: DictionaryEntry[] | null;
  isLoading: boolean;
  error: string | null;
}

const cache = new Map<string, DictionaryEntry[]>();

export function useDefinition(word: string | null): UseDefinitionResult {
  const [data, setData] = useState<DictionaryEntry[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!word) {
      setData(null);
      setIsLoading(false);
      setError(null);
      return;
    }

    const key = word.toLowerCase();

    if (cache.has(key)) {
      setData(cache.get(key)!);
      setIsLoading(false);
      setError(null);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    setData(null);
    setError(null);

    fetch(`/api/dictionary/${encodeURIComponent(key)}`, { signal: controller.signal })
      .then(async (res) => {
        const json = await res.json();
        if (json.error) {
          setError("not_found");
          setData(null);
        } else {
          cache.set(key, json as DictionaryEntry[]);
          setData(json as DictionaryEntry[]);
          setError(null);
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("network_error");
        }
      })
      .finally(() => {
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [word]);

  return { data, isLoading, error };
}
