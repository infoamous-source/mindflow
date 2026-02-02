"use client";

import type { Editor } from "@tiptap/react";
import { Bold, Italic, Underline, Strikethrough, Highlighter, Link as LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useState, useRef } from "react";

interface BubbleMenuBarProps {
  editor: Editor | null;
}

interface BubbleButtonProps {
  onClick: () => void;
  isActive?: boolean;
  children: React.ReactNode;
}

function BubbleButton({ onClick, isActive, children }: BubbleButtonProps) {
  return (
    <button
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      className={cn(
        "flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
        isActive && "bg-secondary text-foreground"
      )}
    >
      {children}
    </button>
  );
}

export function BubbleMenuBar({ editor }: BubbleMenuBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  const setLink = useCallback(() => {
    if (!editor) return;

    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL", previousUrl);

    if (url === null) return;

    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url })
      .run();
  }, [editor]);

  useEffect(() => {
    if (!editor) return;

    const updateMenu = () => {
      const { from, to, empty } = editor.state.selection;

      if (empty || from === to) {
        setIsVisible(false);
        return;
      }

      // Get the selection coordinates
      const { view } = editor;
      const start = view.coordsAtPos(from);
      const end = view.coordsAtPos(to);

      const editorElement = view.dom.closest(".relative");
      if (!editorElement) return;

      const editorRect = editorElement.getBoundingClientRect();

      setCoords({
        top: start.top - editorRect.top - 45,
        left: (start.left + end.left) / 2 - editorRect.left,
      });
      setIsVisible(true);
    };

    editor.on("selectionUpdate", updateMenu);
    editor.on("blur", () => {
      // Delay to allow button clicks to register
      setTimeout(() => setIsVisible(false), 200);
    });

    return () => {
      editor.off("selectionUpdate", updateMenu);
    };
  }, [editor]);

  if (!editor || !isVisible) return null;

  return (
    <div
      ref={menuRef}
      className="absolute z-50 flex items-center gap-0.5 rounded-lg border border-border bg-background p-1 shadow-md"
      style={{
        top: `${coords.top}px`,
        left: `${coords.left}px`,
        transform: "translateX(-50%)",
      }}
    >
      <BubbleButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        isActive={editor.isActive("bold")}
      >
        <Bold className="h-3.5 w-3.5" />
      </BubbleButton>
      <BubbleButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        isActive={editor.isActive("italic")}
      >
        <Italic className="h-3.5 w-3.5" />
      </BubbleButton>
      <BubbleButton
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        isActive={editor.isActive("underline")}
      >
        <Underline className="h-3.5 w-3.5" />
      </BubbleButton>
      <BubbleButton
        onClick={() => editor.chain().focus().toggleStrike().run()}
        isActive={editor.isActive("strike")}
      >
        <Strikethrough className="h-3.5 w-3.5" />
      </BubbleButton>
      <BubbleButton
        onClick={() => editor.chain().focus().toggleHighlight().run()}
        isActive={editor.isActive("highlight")}
      >
        <Highlighter className="h-3.5 w-3.5" />
      </BubbleButton>
      <BubbleButton
        onClick={setLink}
        isActive={editor.isActive("link")}
      >
        <LinkIcon className="h-3.5 w-3.5" />
      </BubbleButton>
    </div>
  );
}
