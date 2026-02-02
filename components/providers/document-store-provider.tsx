"use client";

import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
} from "react";
import { useStore, type StoreApi } from "zustand";
import { createDocumentStore } from "@/stores/document-store";
import type { DocumentStoreState } from "@/stores/types";

const DocumentStoreContext = createContext<StoreApi<DocumentStoreState> | null>(
  null
);

export function DocumentStoreProvider({ children }: { children: ReactNode }) {
  const storeRef = useRef<StoreApi<DocumentStoreState>>(undefined);
  if (!storeRef.current) {
    storeRef.current = createDocumentStore();
  }

  return (
    <DocumentStoreContext.Provider value={storeRef.current}>
      {children}
    </DocumentStoreContext.Provider>
  );
}

export function useDocumentStore<T>(
  selector: (state: DocumentStoreState) => T
): T {
  const store = useContext(DocumentStoreContext);
  if (!store) {
    throw new Error("useDocumentStore must be used within DocumentStoreProvider");
  }
  return useStore(store, selector);
}
