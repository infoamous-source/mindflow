export interface DocumentMeta {
  id: string;
  title: string;
  icon: string;
  updated_at: string;
  parent_id: string | null;
}

export interface DocumentStoreState {
  // Sidebar
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Document list
  documents: DocumentMeta[];
  setDocuments: (docs: DocumentMeta[]) => void;
  addDocument: (doc: DocumentMeta) => void;
  removeDocument: (id: string) => void;
  updateDocumentTitle: (id: string, title: string) => void;

  // Active document
  activeDocumentId: string | null;
  setActiveDocumentId: (id: string | null) => void;

  // Editor state
  saveStatus: "saved" | "saving" | "unsaved";
  setSaveStatus: (status: "saved" | "saving" | "unsaved") => void;
}
