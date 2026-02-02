import { createStore } from "zustand/vanilla";
import type { DocumentStoreState } from "./types";

export const createDocumentStore = (
  initState: Partial<DocumentStoreState> = {}
) => {
  return createStore<DocumentStoreState>()((set) => ({
    sidebarOpen: true,
    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),

    documents: [],
    setDocuments: (documents) => set({ documents }),
    addDocument: (doc) => set((s) => ({ documents: [doc, ...s.documents] })),
    removeDocument: (id) =>
      set((s) => ({ documents: s.documents.filter((d) => d.id !== id) })),
    updateDocumentTitle: (id, title) =>
      set((s) => ({
        documents: s.documents.map((d) =>
          d.id === id ? { ...d, title } : d
        ),
      })),

    activeDocumentId: null,
    setActiveDocumentId: (id) => set({ activeDocumentId: id }),

    saveStatus: "saved",
    setSaveStatus: (saveStatus) => set({ saveStatus }),

    ...initState,
  }));
};
