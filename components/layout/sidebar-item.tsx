"use client";

import Link from "next/link";
import { FileText, MoreHorizontal, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";

interface SidebarItemProps {
  id: string;
  title: string;
  icon?: string;
  isActive: boolean;
  onDelete?: (id: string) => void;
}

export function SidebarItem({
  id,
  title,
  isActive,
  onDelete,
}: SidebarItemProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  return (
    <div className="group relative">
      <Link
        href={`/doc/${id}`}
        className={cn(
          "flex h-8 items-center gap-2 rounded-md px-2 text-sm transition-colors",
          isActive
            ? "bg-secondary font-medium text-foreground"
            : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
        )}
      >
        <FileText className="h-4 w-4 shrink-0" />
        <span className="truncate">{title || "Untitled"}</span>
      </Link>

      <div className="absolute right-1 top-1/2 -translate-y-1/2" ref={menuRef}>
        <button
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(!menuOpen);
          }}
          className={cn(
            "flex h-6 w-6 items-center justify-center rounded-sm text-muted-foreground transition-opacity hover:text-foreground",
            menuOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        >
          <MoreHorizontal className="h-3.5 w-3.5" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-full z-50 mt-1 w-36 rounded-md border border-border bg-background p-1 shadow-md">
            <button
              onClick={() => {
                onDelete?.(id);
                setMenuOpen(false);
              }}
              className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-destructive hover:bg-secondary"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
