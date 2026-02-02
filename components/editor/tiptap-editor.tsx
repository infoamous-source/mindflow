"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Highlight from "@tiptap/extension-highlight";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import UnderlineExt from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { common, createLowlight } from "lowlight";
import { EditorToolbar } from "./editor-toolbar";
import { BubbleMenuBar } from "./bubble-menu";
import { useEffect } from "react";
import type { JSONContent } from "@tiptap/react";

const lowlight = createLowlight(common);

interface TiptapEditorProps {
  content: JSONContent;
  onUpdate: (json: JSONContent) => void;
  editable?: boolean;
}

export function TiptapEditor({
  content,
  onUpdate,
  editable = true,
}: TiptapEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        codeBlock: false,
        heading: { levels: [1, 2, 3] },
      }),
      Placeholder.configure({
        placeholder: "Start writing, or type / for commands...",
      }),
      Highlight.configure({ multicolor: false }),
      TaskList,
      TaskItem.configure({ nested: true }),
      UnderlineExt,
      Link.configure({ openOnClick: false }),
      Image,
      CodeBlockLowlight.configure({ lowlight }),
    ],
    content,
    editable,
    onUpdate: ({ editor }) => {
      onUpdate(editor.getJSON());
    },
    editorProps: {
      attributes: {
        class: "min-h-[500px] outline-none",
      },
      handleKeyDown: (_view, event) => {
        // Prevent browser save dialog on Ctrl+S / Cmd+S
        if ((event.ctrlKey || event.metaKey) && event.key === "s") {
          event.preventDefault();
          return true;
        }
        return false;
      },
    },
  });

  // Update editable state if it changes
  useEffect(() => {
    if (editor) {
      editor.setEditable(editable);
    }
  }, [editor, editable]);

  if (!editor) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-foreground" />
      </div>
    );
  }

  return (
    <div className="relative">
      {editable && <EditorToolbar editor={editor} />}
      {editable && <BubbleMenuBar editor={editor} />}
      <div className="px-6 py-8 md:px-16">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
