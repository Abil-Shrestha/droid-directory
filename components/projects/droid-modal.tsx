"use client";

import { useEffect, useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import type { Droid } from "@/components/droids/droids-data";
import { toast } from "sonner";

interface SkillFile {
  name: string;
  content: string;
}

interface DroidModalProps {
  droid: Droid | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DroidModal({
  droid,
  open,
  onOpenChange,
}: DroidModalProps) {
  const [skillFiles, setSkillFiles] = useState<SkillFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  useEffect(() => {
    if (open && droid?.skillFolder) {
      setLoading(true);
      fetch(`/api/skills/${droid.skillFolder}`)
        .then((res) => res.json())
        .then((data) => {
          setSkillFiles(data.files || []);
          if (data.files?.length > 0) {
            const defaultFile =
              data.files.find((f: SkillFile) => f.name === "SKILL.md") ||
              data.files[0];
            setSelectedFile(defaultFile.name);
          }
        })
        .catch(() => setSkillFiles([]))
        .finally(() => setLoading(false));
    }
  }, [open, droid?.skillFolder]);

  const copyFileContent = async (content: string, fileName: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedFile(fileName);
      toast.success(`Copied ${fileName}`);
      setTimeout(() => setCopiedFile(null), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  };

  if (!droid) return null;

  const currentFile = skillFiles.find((f) => f.name === selectedFile);
  const skillPath = `.factory/skills/${droid.skillFolder}`;

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{droid.name}</DrawerTitle>
          <DrawerDescription>{droid.category}</DrawerDescription>
        </DrawerHeader>

        <div className="mt-6 space-y-6">
          <div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {droid.description}
            </p>
          </div>

          {droid.skillFolder && (
            <div className="space-y-4">
              {loading ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Loading skill...
                </div>
              ) : skillFiles.length > 0 ? (
                <>
                  {/* Setup Instructions */}
                  <div className="border border-border rounded-md p-4 bg-secondary/30 space-y-3">
                    <p className="text-xs font-semibold text-foreground">
                      How to install this skill:
                    </p>
                    <ol className="text-xs text-muted-foreground space-y-2 list-decimal list-inside">
                      <li>
                        Create the folder:{" "}
                        <code className="px-1.5 py-0.5 bg-secondary rounded text-foreground">
                          {skillPath}/
                        </code>
                      </li>
                      <li>Copy each file below into that folder</li>
                      <li>
                        The skill will auto-activate based on triggers in
                        SKILL.md
                      </li>
                    </ol>
                  </div>

                  {/* File Tabs */}
                  <div className="flex gap-2 flex-wrap">
                    {skillFiles.map((file) => (
                      <button
                        key={file.name}
                        onClick={() => setSelectedFile(file.name)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-100 ${
                          selectedFile === file.name
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-accent"
                        }`}
                      >
                        {file.name}
                      </button>
                    ))}
                  </div>

                  {/* File Content */}
                  {currentFile && (
                    <div className="relative">
                      <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {skillPath}/{currentFile.name}
                        </span>
                        <button
                          onClick={() =>
                            copyFileContent(
                              currentFile.content,
                              currentFile.name
                            )
                          }
                          className="px-2.5 py-1 text-xs font-medium bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors duration-100 flex items-center gap-1.5"
                        >
                          {copiedFile === currentFile.name ? (
                            <>
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                              Copied
                            </>
                          ) : (
                            <>
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <rect
                                  x="9"
                                  y="9"
                                  width="13"
                                  height="13"
                                  rx="2"
                                  ry="2"
                                />
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                              </svg>
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 pt-12 bg-secondary/50 rounded-md overflow-auto max-h-[60vh] text-sm font-mono leading-relaxed">
                        <code>{currentFile.content}</code>
                      </pre>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-sm text-muted-foreground">
                  No skill files found
                </div>
              )}
            </div>
          )}

          {(droid.live || droid.github) && !droid.skillFolder && (
            <div className="flex gap-4 pt-4 border-t">
              {droid.live && droid.live !== "#" && (
                <a
                  href={droid.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View Live →
                </a>
              )}
              {droid.github && (
                <a
                  href={droid.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View Source →
                </a>
              )}
            </div>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
