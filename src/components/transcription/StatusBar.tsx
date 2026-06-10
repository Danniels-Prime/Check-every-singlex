"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mic, MicOff, PauseCircle, AlertCircle, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { useTranscriptStore } from "@/hooks/useTranscriptStore";
import type { RecognitionState } from "@/lib/transcriptTypes";

interface StatusBarProps {
  recognitionState: RecognitionState;
  errorMessage?: string;
  onToggle: () => void;
  isSupported: boolean;
}

function useElapsedTimer(active: boolean) {
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef<number>(0);

  useEffect(() => {
    if (!active) {
      setElapsed(0);
      return;
    }
    startRef.current = Date.now();
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [active]);

  const mins = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const secs = String(elapsed % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export function StatusBar({
  recognitionState,
  errorMessage,
  onToggle,
  isSupported,
}: StatusBarProps) {
  const { dispatch } = useTranscriptStore();
  const reduced = useReducedMotion();
  const timer = useElapsedTimer(recognitionState === "listening");

  const stateConfig = {
    idle: {
      icon: MicOff,
      label: "Tap to start",
      color: "text-muted-foreground",
      btnColor: "bg-primary/20 hover:bg-primary/30 text-primary",
    },
    listening: {
      icon: Mic,
      label: "Listening",
      color: "text-green-400",
      btnColor: "bg-red-500/20 hover:bg-red-500/30 text-red-400",
    },
    paused: {
      icon: PauseCircle,
      label: "Paused",
      color: "text-amber-400",
      btnColor: "bg-primary/20 hover:bg-primary/30 text-primary",
    },
    error: {
      icon: AlertCircle,
      label: errorMessage ?? "Error",
      color: "text-red-400",
      btnColor: "bg-muted hover:bg-muted text-muted-foreground cursor-not-allowed",
    },
  };

  const config = stateConfig[recognitionState];
  const Icon = config.icon;

  return (
    <div className="flex items-center gap-3 px-4 h-14 border-b border-border bg-card/50 backdrop-blur-sm shrink-0">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <motion.div
          animate={
            recognitionState === "listening" && !reduced
              ? { scale: [1, 1.2, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 1.4, repeat: recognitionState === "listening" ? Infinity : 0 }}
        >
          <Icon className={cn("h-4 w-4 shrink-0", config.color)} />
        </motion.div>
        <span className={cn("text-sm font-medium truncate", config.color)}>
          {config.label}
        </span>
        {recognitionState === "listening" && (
          <span className="text-xs text-muted-foreground font-mono ml-1">{timer}</span>
        )}
      </div>

      <button
        onClick={() => dispatch({ type: "CLEAR_ALL" })}
        aria-label="Clear transcript"
        className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
      >
        <Trash2 className="h-4 w-4" />
      </button>

      <button
        onClick={onToggle}
        disabled={!isSupported || recognitionState === "error"}
        aria-label={recognitionState === "listening" ? "Stop listening" : "Start listening"}
        className={cn(
          "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
          config.btnColor
        )}
      >
        {recognitionState === "listening" ? "Stop" : "Start"}
      </button>

      {!isSupported && (
        <span className="text-xs text-red-400">Not supported in this browser</span>
      )}
    </div>
  );
}
