"use client";

import React from "react";
import { Printer, X } from "lucide-react";

const CV_DIALOG_ID = "cv-dialog";
const CV_BODY_ID = "cv-dialog-body";

const getDialog = () =>
  document.getElementById(CV_DIALOG_ID) as HTMLDialogElement | null;

const openCv = () => {
  const dialog = getDialog();
  if (!dialog || dialog.open) return;

  // Width of the page scrollbar (0 if there is none). globals.css pads the
  // page by this much while the pop-up is open, so hiding the scrollbar does
  // not make the page jump sideways.
  const root = document.documentElement;
  const scrollbarWidth = window.innerWidth - root.clientWidth;
  root.style.setProperty("--scrollbar-width", `${scrollbarWidth}px`);

  dialog.showModal();
  // Always start at the top. The browser keeps the scroll position of a closed
  // dialog, so without this it reopens wherever the last visit stopped.
  document.getElementById(CV_BODY_ID)?.scrollTo({ top: 0 });
};

// Buttons in the top bar. 44px is the smallest size that is comfortable to tap.
// shrink-0 and whitespace-nowrap keep them that size when the bar is narrow.
const barButton =
  "inline-flex items-center justify-center gap-2 min-h-11 shrink-0 rounded-full cursor-pointer " +
  "text-sm font-medium whitespace-nowrap transition-colors " +
  "hover:bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]";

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
      onClick={openCv}
      className={className}
      style={style}
    >
      {children}
    </button>
  );
}

// The pop-up that holds the CV. A native <dialog> gives the focus trap,
// Escape-to-close and focus return for free. Its styles, including the
// print layout, are in the "CV POP-UP" sections of globals.css.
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
      {/* Top bar: stays put while the CV scrolls underneath */}
      <div className="cv-dialog-bar flex items-center justify-between gap-4 pl-6 pr-3 sm:pl-10 sm:pr-7 py-2">
        {/* The full title does not fit next to the buttons on a phone */}
        <p className="eyebrow">
          <span className="sm:hidden">CV</span>
          <span className="hidden sm:inline">Curriculum Vitae</span>
        </p>

        <div className="flex items-center gap-1 shrink-0">
          {/* The browser's print window also offers "Save as PDF", so this
              doubles as the download. Print styles are in globals.css. */}
          <button
            type="button"
            onClick={() => window.print()}
            className={`${barButton} px-3 sm:px-4`}
          >
            <Printer size={16} aria-hidden="true" />
            {/* Phones show just "PDF" to keep the button small. "Print / " is
                still there for screen readers, so the button has one name
                at every size. */}
            <span>
              <span className="sr-only sm:not-sr-only">Print / </span>PDF
            </span>
          </button>
          <button
            type="button"
            aria-label="Close CV"
            onClick={() => getDialog()?.close()}
            className={`${barButton} w-11`}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* The only part of the pop-up that scrolls */}
      <div id={CV_BODY_ID} className="cv-dialog-body px-6 sm:px-10 pb-10 pt-2">
        {children}
      </div>
    </dialog>
  );
}
