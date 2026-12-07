"use client";

import { useActionState } from "react";
import { sendMatchRequest } from "@/lib/requests/actions";
import type { Cat } from "@/lib/types";

const inputClass =
  "w-full rounded-md border border-border-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted-2 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30";

const labelClass = "mb-1 block text-sm font-medium text-ink";

type MatchRequestFormProps = {
  toCatId: string;
  myCats: Cat[];
};

export function MatchRequestForm({ toCatId, myCats }: MatchRequestFormProps) {
  const [state, formAction, pending] = useActionState(
    async (prev: { error: string } | undefined, formData: FormData) => {
      const result = await sendMatchRequest(formData);
      return result ?? prev;
    },
    undefined,
  );

  return (
    <form action={formAction} className="space-y-3 rounded-lg border border-border bg-surface p-4">
      <input type="hidden" name="to_cat_id" value={toCatId} />
      <h3 className="font-serif text-base font-medium text-ink">Request a match</h3>

      {state?.error ? (
        <p
          role="alert"
          className="rounded-md border border-danger/20 bg-danger-bg px-3 py-2 text-sm text-danger"
        >
          {state.error}
        </p>
      ) : null}

      <div>
        <label htmlFor="from_cat_id" className={labelClass}>
          Send from
        </label>
        <select
          id="from_cat_id"
          name="from_cat_id"
          required
          defaultValue={myCats[0]?.id ?? ""}
          className={inputClass}
        >
          {myCats.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name} ({cat.breed})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          required
          placeholder="Introduce yourself and your cat — the other owner sees this before deciding."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send match request"}
      </button>
      <p className="text-xs text-muted-2">
        Contact details are shared only after the other owner accepts.
      </p>
    </form>
  );
}
