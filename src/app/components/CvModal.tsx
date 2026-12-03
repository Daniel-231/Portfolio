"use client";

import React, { useRef } from "react";
import { X } from "lucide-react";

// Button plus the pop-up that holds the CV. A native <dialog> gives the focus
// trap, Escape-to-close and focus return for free.
export default function CvModal({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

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
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="px-6 py-3 rounded-md font-medium text-sm tracking-wide opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        style={{ border: "1px solid var(--foreground)" }}
      >
        View CV
      </button>

      <dialog
        ref={dialogRef}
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
            onClick={() => dialogRef.current?.close()}
            className="p-2 -mr-2 rounded-full cursor-pointer transition-colors
                       hover:bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 sm:px-10 pb-10 pt-2">{children}</div>
      </dialog>
    </>
  );
}
