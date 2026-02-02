"use client";

import { useRef, useEffect, KeyboardEvent } from "react";

interface EditorTitleProps {
  title: string;
  onTitleChange: (title: string) => void;
  onEnterPress?: () => void;
}

export function EditorTitle({
  title,
  onTitleChange,
  onEnterPress,
}: EditorTitleProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
    }
  }, [title]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onEnterPress?.();
    }
  };

  return (
    <textarea
      ref={inputRef}
      value={title}
      onChange={(e) => onTitleChange(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="Untitled"
      rows={1}
      className="w-full resize-none border-none bg-transparent text-4xl font-bold leading-tight tracking-tight text-foreground outline-none placeholder:text-muted-foreground/40"
    />
  );
}
