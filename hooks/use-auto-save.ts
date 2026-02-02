"use client";

import { useRef, useCallback, useEffect } from "react";
import { useDocumentStore } from "@/components/providers/document-store-provider";
import { AUTO_SAVE_DELAY } from "@/lib/constants";
import type { JSONContent } from "@tiptap/react";

export function useAutoSave(
  saveFn: (content: JSONContent) => Promise<void>,
  delay: number = AUTO_SAVE_DELAY
) {
  const timeoutRef = useRef<NodeJS.Timeout>(undefined);
  const setSaveStatus = useDocumentStore((s) => s.setSaveStatus);

  const debouncedSave = useCallback(
    (content: JSONContent) => {
      setSaveStatus("unsaved");
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        saveFn(content);
      }, delay);
    },
    [saveFn, delay, setSaveStatus]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return debouncedSave;
}
