"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useTranscriptStore } from "@/hooks/useTranscriptStore";
import { DefinitionContent } from "./DefinitionContent";

export function DefinitionPanel() {
  const { state, dispatch } = useTranscriptStore();
  const { selectedWordText } = state;
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reduced = useReducedMotion();
  const isOpen = !!selectedWordText;

  function handleClose() {
    dispatch({ type: "CLEAR_SELECTION" });
  }

  if (isMobile) {
    return (
      <Dialog.Root open={isOpen} onOpenChange={(open) => !open && handleClose()}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />
          <Dialog.Content
            className="fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-2xl border-t border-border shadow-2xl"
            style={{ maxHeight: "80dvh" }}
            aria-describedby="definition-desc"
          >
            <div className="w-10 h-1 bg-border rounded-full mx-auto mt-3 mb-1" />
            <Dialog.Title className="sr-only">
              Definition of {selectedWordText}
            </Dialog.Title>
            <p id="definition-desc" className="sr-only">
              Dictionary entry for the selected word
            </p>
            <div style={{ maxHeight: "calc(80dvh - 20px)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              {selectedWordText && (
                <DefinitionContent word={selectedWordText} onClose={handleClose} />
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && selectedWordText && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 z-40"
          />
          <motion.aside
            key="panel"
            initial={reduced ? { opacity: 0 } : { x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { x: "100%", opacity: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 32 }
            }
            className="fixed right-0 top-0 h-full w-96 bg-card border-l border-border shadow-2xl z-50 flex flex-col"
            aria-label="Word definition panel"
          >
            <DefinitionContent word={selectedWordText} onClose={handleClose} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
