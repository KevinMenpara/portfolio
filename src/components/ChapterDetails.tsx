"use client";

import { useState } from "react";

type Props = {
  id: string;
  /** Links shown next to the toggle (rendered on the server). */
  actions?: React.ReactNode;
  /** The chapter's full story (rendered on the server). */
  children: React.ReactNode;
};

/** "Read the details" toggle for one journey chapter. */
export function ChapterDetails({ id, actions, children }: Props) {
  const [open, setOpen] = useState(false);
  const panel = `${id}-details`;

  return (
    <>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-2 rounded-full border border-rule px-4 py-1.5 text-[15px] font-medium transition hover:border-ink/40"
        >
          <span aria-hidden="true" className={`inline-block transition-transform ${open ? "rotate-45" : ""}`}>
            +
          </span>
          {open ? "Hide the details" : "Read the details"}
        </button>
        {actions}
      </div>

      <div id={panel} className="expand" data-open={open}>
        <div>
          <div className="max-w-[60ch] pt-6" inert={!open}>
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
