"use client";

import { useState } from "react";
import { Globe, Copy, Check, Link as LinkIcon } from "lucide-react";
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

interface ShareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  documentId: string;
  isPublished: boolean;
}

export function ShareDialog({
  open,
  onOpenChange,
  documentId,
  isPublished: initialPublished,
}: ShareDialogProps) {
  const [isPublished, setIsPublished] = useState(initialPublished);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/share/${documentId}`
      : "";

  const togglePublish = async () => {
    setLoading(true);
    const supabase = createClient();
    const newValue = !isPublished;

    const { error } = await supabase
      .from("documents")
      .update({ is_published: newValue } as never)
      .eq("id", documentId);

    if (!error) {
      setIsPublished(newValue);
    }
    setLoading(false);
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <DialogTitle>Share document</DialogTitle>
        <DialogDescription>
          Publish your document to share it with anyone
        </DialogDescription>
      </DialogHeader>

      <div className="mt-6 space-y-4">
        {/* Publish toggle */}
        <div className="flex items-center justify-between rounded-lg border border-border p-4">
          <div className="flex items-center gap-3">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Publish to web</p>
              <p className="text-xs text-muted-foreground">
                {isPublished
                  ? "Anyone with the link can view"
                  : "Only you can access this document"}
              </p>
            </div>
          </div>
          <button
            onClick={togglePublish}
            disabled={loading}
            className={cn(
              "relative h-6 w-11 rounded-full transition-colors",
              isPublished ? "bg-foreground" : "bg-border"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-background transition-transform",
                isPublished && "translate-x-5"
              )}
            />
          </button>
        </div>

        {/* Share URL */}
        {isPublished && (
          <div className="flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-md border border-border bg-secondary/50 px-3 py-2">
              <LinkIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <span className="truncate text-xs text-muted-foreground">
                {shareUrl}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={copyLink}
              className="shrink-0"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </Button>
          </div>
        )}
      </div>
    </Dialog>
  );
}
