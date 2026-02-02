"use client";

import { TiptapEditor } from "@/components/editor/tiptap-editor";
import type { Document } from "@/types/database";
import type { JSONContent } from "@tiptap/react";

interface ShareViewProps {
  document: Document;
}

export function ShareView({ document }: ShareViewProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-16 md:px-16">
        <h1 className="mb-8 text-4xl font-bold leading-tight tracking-tight">
          {document.title}
        </h1>
        <TiptapEditor
          content={document.content as JSONContent}
          onUpdate={() => {}}
          editable={false}
        />
      </div>
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Made with MindFlow
      </footer>
    </div>
  );
}
