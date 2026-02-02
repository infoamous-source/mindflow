"use client";

import { useRouter } from "next/navigation";
import { Plus, PanelLeftClose, PanelLeft } from "lucide-react";
import { useDocumentStore } from "@/components/providers/document-store-provider";
import { SidebarItem } from "./sidebar-item";
import { createClient } from "@/lib/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import type { DocumentMeta } from "@/stores/types";

export function AppSidebar() {
  const router = useRouter();
  const sidebarOpen = useDocumentStore((s) => s.sidebarOpen);
  const toggleSidebar = useDocumentStore((s) => s.toggleSidebar);
  const documents = useDocumentStore((s) => s.documents);
  const setDocuments = useDocumentStore((s) => s.setDocuments);
  const activeDocumentId = useDocumentStore((s) => s.activeDocumentId);
  const addDocument = useDocumentStore((s) => s.addDocument);
  const removeDocument = useDocumentStore((s) => s.removeDocument);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocuments = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("documents")
        .select("id, title, icon, updated_at, parent_id")
        .order("updated_at", { ascending: false });

      if (data) {
        setDocuments(data as unknown as DocumentMeta[]);
      }
      setLoading(false);
    };
    fetchDocuments();
  }, [setDocuments]);

  const handleNewDocument = async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from("documents")
      .insert({ owner_id: user.id, title: "Untitled" } as never)
      .select("id, title, icon, updated_at, parent_id")
      .single();

    if (!error && data) {
      const doc = data as unknown as DocumentMeta;
      addDocument(doc);
      router.push(`/doc/${doc.id}`);
    }
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    const { error } = await supabase.from("documents").delete().eq("id", id);
    if (!error) {
      removeDocument(id);
      if (activeDocumentId === id) {
        router.push("/dashboard");
      }
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-30 flex h-full flex-col border-r border-border bg-background transition-all duration-200 ease-in-out lg:relative lg:z-auto",
          sidebarOpen ? "w-[260px]" : "w-0 overflow-hidden"
        )}
      >
        {/* Header */}
        <div className="flex h-14 items-center justify-between px-4">
          <span className="text-sm font-semibold tracking-tight">MindFlow</span>
          <button
            onClick={toggleSidebar}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        </div>

        {/* New Document */}
        <div className="px-3 pb-2">
          <button
            onClick={handleNewDocument}
            className="flex h-8 w-full items-center gap-2 rounded-md px-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Plus className="h-4 w-4" />
            <span>New page</span>
          </button>
        </div>

        {/* Document List */}
        <div className="flex-1 overflow-y-auto px-3 pb-4">
          {loading ? (
            <div className="space-y-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-full" />
              ))}
            </div>
          ) : documents.length === 0 ? (
            <p className="px-2 py-4 text-center text-xs text-muted-foreground">
              No documents yet
            </p>
          ) : (
            <div className="space-y-0.5">
              {documents.map((doc) => (
                <SidebarItem
                  key={doc.id}
                  id={doc.id}
                  title={doc.title}
                  icon={doc.icon}
                  isActive={doc.id === activeDocumentId}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* Collapsed toggle */}
      {!sidebarOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed left-3 top-3.5 z-10 flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground lg:relative lg:left-0 lg:top-0 lg:m-3"
        >
          <PanelLeft className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
