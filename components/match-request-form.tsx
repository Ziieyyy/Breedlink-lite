"use client";

import { useActionState } from "react";
import { sendMatchRequest } from "@/lib/requests/actions";
import type { Cat } from "@/lib/types";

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
    <form action={formAction} className="space-y-3 rounded-xl border border-[#e3ddd3] bg-white p-4">
      <input type="hidden" name="to_cat_id" value={toCatId} />
      <h3 className="font-semibold text-[#1f2933]">Request a match</h3>

      {state?.error ? (
        <p className="rounded-lg border border-[#f3c6c6] bg-[#fdf1f1] px-3 py-2 text-sm text-[#991b1b]">
          {state.error}
        </p>
      ) : null}

      <div>
        <label htmlFor="from_cat_id" className="mb-1 block text-sm font-medium text-[#1f2933]">
          Send from
        </label>
        <select
          id="from_cat_id"
          name="from_cat_id"
          required
          defaultValue={myCats[0]?.id ?? ""}
          className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
        >
          {myCats.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name} ({cat.breed})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-[#1f2933]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          required
          placeholder="Introduce yourself and your cat — the other owner sees this before deciding."
          className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-[#1f2933] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#34404d] disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send match request"}
      </button>
      <p className="text-xs text-[#8a929c]">
        Contact details are shared only after the other owner accepts.
      </p>
    </form>
  );
}
