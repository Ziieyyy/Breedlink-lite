"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

type SubmitButtonProps = {
  pendingLabel: string;
  className: string;
  children: ReactNode;
};

/** Form submit button that disables and relabels itself while the action runs. */
export function SubmitButton({ pendingLabel, className, children }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? (
        <span className="inline-flex items-center gap-2">
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 animate-spin"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M8 1.5 A6.5 6.5 0 1 1 1.5 8" />
          </svg>
          {pendingLabel}
        </span>
      ) : (
        children
      )}
    </button>
  );
}
