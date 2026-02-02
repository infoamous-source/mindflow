"use client";

import { useState } from "react";
import { Cloud, CloudOff, Loader2, Share2 } from "lucide-react";
import { useDocumentStore } from "@/components/providers/document-store-provider";
import { UserMenu } from "./user-menu";
import { ShareDialog } from "@/components/editor/share-dialog";
import { Button } from "@/components/ui/button";

export function AppHeader() {
  const saveStatus = useDocumentStore((s) => s.saveStatus);
  const activeDocumentId = useDocumentStore((s) => s.activeDocumentId);
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <>
      <header className="flex h-14 items-center justify-between border-b border-border px-4">
        <div className="flex items-center gap-2">
          {saveStatus === "saving" && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Saving...</span>
            </div>
          )}
          {saveStatus === "saved" && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Cloud className="h-3 w-3" />
              <span>Saved</span>
            </div>
          )}
          {saveStatus === "unsaved" && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CloudOff className="h-3 w-3" />
              <span>Unsaved</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {activeDocumentId && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShareOpen(true)}
              className="gap-1.5 text-muted-foreground"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Share</span>
            </Button>
          )}
          <UserMenu />
        </div>
      </header>

      {activeDocumentId && (
        <ShareDialog
          open={shareOpen}
          onOpenChange={setShareOpen}
          documentId={activeDocumentId}
          isPublished={false}
        />
      )}
    </>
  );
}
