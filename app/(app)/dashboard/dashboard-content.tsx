"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FileText, Plus, Clock } from "lucide-react";
import { useDocumentStore } from "@/components/providers/document-store-provider";
import { createClient } from "@/lib/supabase/client";
import type { DocumentMeta } from "@/stores/types";

interface DashboardContentProps {
  initialDocuments: DocumentMeta[];
}

function formatDate(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
  });
}

export function DashboardContent({
  initialDocuments,
}: DashboardContentProps) {
  const router = useRouter();
  const setDocuments = useDocumentStore((s) => s.setDocuments);
  const documents = useDocumentStore((s) => s.documents);
  const addDocument = useDocumentStore((s) => s.addDocument);

  useEffect(() => {
    setDocuments(initialDocuments);
  }, [initialDocuments, setDocuments]);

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

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:px-16">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Documents</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          All your documents in one place
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {/* New Document Card */}
        <button
          onClick={handleNewDocument}
          className="group flex h-32 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-background transition-colors hover:border-muted-foreground/30 hover:bg-secondary/50"
        >
          <Plus className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-foreground" />
          <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
            New page
          </span>
        </button>

        {/* Document Cards */}
        {documents.map((doc) => (
          <button
            key={doc.id}
            onClick={() => router.push(`/doc/${doc.id}`)}
            className="group flex h-32 flex-col justify-between rounded-lg border border-border bg-background p-4 text-left transition-all hover:bg-secondary/50 hover:shadow-sm"
          >
            <div className="flex items-start gap-2">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="line-clamp-2 text-sm font-medium">
                {doc.title || "Untitled"}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{formatDate(doc.updated_at)}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Empty state */}
      {documents.length === 0 && (
        <div className="mt-12 flex flex-col items-center justify-center text-center">
          <FileText className="h-12 w-12 text-muted-foreground/30" />
          <h2 className="mt-4 text-lg font-medium">No documents yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Create your first document to get started
          </p>
        </div>
      )}
    </div>
  );
}
