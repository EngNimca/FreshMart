"use client";

import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { FiX } from "react-icons/fi";

interface DrawerProps {
  title: string;
  open: boolean;
  onClose: () => void;
  side?: "left" | "right";
  children: ReactNode;
}

export default function Drawer({
  title,
  open,
  onClose,
  side = "right",
  children,
}: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className={`fixed inset-y-0 m-0 h-dvh max-h-none w-full max-w-sm bg-white p-0 text-foreground backdrop:bg-black/40 ${
        side === "left"
          ? "left-0 right-auto"
          : "right-0 left-auto"
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 id={titleId} className="font-heading text-lg font-bold">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="grid size-11 place-items-center rounded-lg hover:bg-mint"
          >
            <FiX size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {children}
        </div>
      </div>
    </dialog>
  );
}