"use client";

import { useCallback, useEffect, useRef } from "react";
import { TiptapEditor } from "@/components/editor/tiptap-editor";
import { EditorTitle } from "@/components/editor/editor-title";
import { useAutoSave } from "@/hooks/use-auto-save";
import { useDocumentStore } from "@/components/providers/document-store-provider";
import { createClient } from "@/lib/supabase/client";
import type { Document } from "@/types/database";
import type { JSONContent } from "@tiptap/react";

interface DocumentEditorProps {
  initialDocument: Document;
}

export function DocumentEditor({ initialDocument }: DocumentEditorProps) {
  const supabase = createClient();
  const setSaveStatus = useDocumentStore((s) => s.setSaveStatus);
  const setActiveDocumentId = useDocumentStore((s) => s.setActiveDocumentId);
  const updateDocumentTitle = useDocumentStore((s) => s.updateDocumentTitle);
  const titleRef = useRef(initialDocument.title);

  useEffect(() => {
    setActiveDocumentId(initialDocument.id);
    return () => setActiveDocumentId(null);
  }, [initialDocument.id, setActiveDocumentId]);

  const saveContent = useCallback(
    async (content: JSONContent) => {
      setSaveStatus("saving");
      const { error } = await supabase
        .from("documents")
        .update({ content } as never)
        .eq("id", initialDocument.id);
      setSaveStatus(error ? "unsaved" : "saved");
    },
    [initialDocument.id, setSaveStatus, supabase]
  );

  const debouncedSave = useAutoSave(saveContent);

  const handleTitleChange = useCallback(
    async (title: string) => {
      titleRef.current = title;
      updateDocumentTitle(initialDocument.id, title);

      await supabase
        .from("documents")
        .update({ title } as never)
        .eq("id", initialDocument.id);
    },
    [initialDocument.id, supabase, updateDocumentTitle]
  );

  return (
    <div className="mx-auto max-w-4xl">
      <div className="px-6 pt-12 md:px-16">
        <EditorTitle
          title={titleRef.current}
          onTitleChange={handleTitleChange}
        />
      </div>
      <TiptapEditor
        content={initialDocument.content as JSONContent}
        onUpdate={debouncedSave}
      />
    </div>
  );
}
