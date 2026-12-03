"use client";

import React from "react";
import { X } from "lucide-react";

const CV_DIALOG_ID = "cv-dialog";

const getDialog = () =>
  document.getElementById(CV_DIALOG_ID) as HTMLDialogElement | null;

// Any number of these can sit on a page. They all open the one pop-up that
// layout.tsx renders.
export function CvButton({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}): React.ReactNode {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => getDialog()?.showModal()}
      className={className}
      style={style}
    >
      {children}
    </button>
  );
}

// The pop-up that holds the CV. A native <dialog> gives the focus trap,
// Escape-to-close and focus return for free.
export default function CvDialog({ children }: { children: React.ReactNode }): React.ReactNode {
  // A click on the backdrop lands on the dialog element itself, outside its box.
  const closeOnBackdrop = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (!inside) event.currentTarget.close();
  };

  return (
    <dialog
      id={CV_DIALOG_ID}
      aria-labelledby="cv-title"
      onClick={closeOnBackdrop}
      className="cv-dialog"
    >
      <div className="cv-dialog-bar sticky top-0 z-10 flex items-center justify-between px-6 sm:px-10 py-4">
        <p className="text-xs font-medium tracking-[2px] uppercase opacity-60">
          Curriculum Vitae
        </p>
        <button
          type="button"
          aria-label="Close CV"
          onClick={() => getDialog()?.close()}
          className="p-2 -mr-2 rounded-full cursor-pointer transition-colors
                     hover:bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="px-6 sm:px-10 pb-10 pt-2">{children}</div>
    </dialog>
  );
}
