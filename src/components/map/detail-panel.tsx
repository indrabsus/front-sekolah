"use client";

import { motion } from "motion/react";
import { X } from "lucide-react";
import type { ReactNode } from "react";

export type PanelRect = { top: number; left: number; width: number; height: number };

export function DetailPanel({
  originRect,
  targetRect,
  accent,
  title,
  onClose,
  children,
}: {
  originRect: PanelRect;
  targetRect: PanelRect;
  accent: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <>
      <motion.div
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={onClose}
      />

      <motion.div
        role="dialog"
        aria-label={title}
        className="glass fixed z-50 overflow-hidden rounded-3xl border shadow-2xl"
        style={{ borderColor: `${accent}40` }}
        initial={{ ...originRect, opacity: 0.4, borderRadius: 999 }}
        animate={{ ...targetRect, opacity: 1, borderRadius: 28 }}
        exit={{ ...originRect, opacity: 0, borderRadius: 999 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-lg transition-transform hover:scale-110"
          aria-label="Tutup"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="h-full overflow-y-auto">{children}</div>
      </motion.div>
    </>
  );
}
