"use client";

import {
  ArrowUpRight,
  FileText,
  FolderGit2,
  Hash,
  Mail,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

interface CommandItem {
  id: string;
  group: "Sections" | "Plates" | "Links";
  label: string;
  hint?: string;
  icon: "section" | "project" | "resume" | "external" | "mail";
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  if (!open) return null;
  return <CommandPaletteDialog onClose={onClose} />;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const goSection = (hash: string) => () => {
      onClose();
      if (window.location.pathname !== "/") {
        router.push(`/${hash}`);
      } else {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
        else window.location.hash = hash;
      }
    };

    const sections: CommandItem[] = [
      { id: "sec-top", group: "Sections", label: "Cover / Hero", hint: "#top", icon: "section", onSelect: goSection("#top") },
      { id: "sec-demo", group: "Sections", label: "Replayed Mini-Demo", hint: "#demo", icon: "section", onSelect: goSection("#demo") },
      { id: "sec-projects", group: "Sections", label: "Selected Work", hint: "#projects", icon: "section", onSelect: goSection("#projects") },
      { id: "sec-approach", group: "Sections", label: "Approach", hint: "#approach", icon: "section", onSelect: goSection("#approach") },
      { id: "sec-skills", group: "Sections", label: "Skills", hint: "#skills", icon: "section", onSelect: goSection("#skills") },
      { id: "sec-activity", group: "Sections", label: "GitHub Activity", hint: "#activity", icon: "section", onSelect: goSection("#activity") },
      { id: "sec-cp", group: "Sections", label: "Competitive Programming", hint: "#cp", icon: "section", onSelect: goSection("#cp") },
      { id: "sec-education", group: "Sections", label: "Education", hint: "#education", icon: "section", onSelect: goSection("#education") },
      { id: "sec-contact", group: "Sections", label: "Contact", hint: "#contact", icon: "section", onSelect: goSection("#contact") },
    ];

    const projects: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Plates",
      label: p.shortTitle,
      hint: p.headlineStat.value,
      icon: "project",
      onSelect: () => {
        onClose();
        router.push(`/projects/${p.slug}/`);
      },
    }));

    const links: CommandItem[] = [
      {
        id: "act-resume",
        group: "Links",
        label: "Open print-friendly résumé",
        hint: "/resume",
        icon: "resume",
        onSelect: () => {
          onClose();
          router.push("/resume/");
        },
      },
      {
        id: "act-github",
        group: "Links",
        label: "GitHub Profile",
        hint: PROFILE.githubUsername,
        icon: "external",
        onSelect: () => {
          window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Links",
        label: "LinkedIn Profile",
        hint: "external",
        icon: "external",
        onSelect: () => {
          window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-leetcode",
        group: "Links",
        label: "LeetCode Profile",
        hint: PROFILE.leetcodeUsername,
        icon: "external",
        onSelect: () => {
          window.open(PROFILE.leetcodeUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-email",
        group: "Links",
        label: `Email ${PROFILE.email}`,
        hint: "mailto",
        icon: "mail",
        onSelect: () => {
          window.location.href = `mailto:${PROFILE.email}`;
          onClose();
        },
      },
    ];

    return [...sections, ...projects, ...links];
  }, [onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => inputRef.current?.focus());
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, activeIndex, onClose]);

  const groups: CommandItem["group"][] = ["Sections", "Plates", "Links"];

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "section":
        return <Hash className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case "project":
        return <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case "resume":
        return <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case "mail":
        return <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      default:
        return <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/85 px-4 pt-[11vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Index command palette"
    >
      <div className="panel-featured w-full max-w-xl overflow-hidden">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a section, plate, or link..."
            aria-label="Search index"
            className="w-full bg-transparent font-mono text-xs text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close index"
            className="rounded-md p-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-[var(--text-muted)]">
              No entries matching &ldquo;{query}&rdquo;
            </div>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (groupItems.length === 0) return null;
              return (
                <div key={group} className="mb-3 last:mb-0">
                  <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {group}
                  </div>
                  {groupItems.map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isActive = globalIdx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={item.onSelect}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                          isActive
                            ? "bg-[var(--text)] text-[var(--bg)]"
                            : "text-[var(--text-body)] hover:text-[var(--text)]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          {renderIcon(item.icon)}
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.hint ? (
                          <span
                            className={`shrink-0 font-mono text-[11px] ${
                              isActive ? "text-[var(--bg)]/75" : "text-[var(--text-muted)]"
                            }`}
                          >
                            {item.hint}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          <span>↑↓ move · ↵ open · esc close</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
