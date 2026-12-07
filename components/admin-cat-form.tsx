"use client";

import { useActionState } from "react";
import { adminUpdateCat } from "@/lib/admin/actions";
import { BREEDS, STATES } from "@/lib/cats/constants";
import type { Cat } from "@/lib/types";

const inputClass =
  "w-full rounded-md border border-border-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted-2 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30";

const labelClass = "mb-1 block text-sm font-medium text-ink";

const sectionHeadingClass = "text-xs font-medium uppercase tracking-[0.14em] text-muted-2";

type AdminCatFormProps = {
  cat: Cat;
};

export function AdminCatForm({ cat }: AdminCatFormProps) {
  const [state, formAction, pending] = useActionState(
    async (prev: { error: string } | undefined, formData: FormData) => {
      const result = await adminUpdateCat(formData);
      return result ?? prev;
    },
    undefined,
  );

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="cat_id" value={cat.id} />

      {state?.error ? (
        <p
          role="alert"
          className="rounded-md border border-danger/20 bg-danger-bg px-3 py-2 text-sm text-danger"
        >
          {state.error}
        </p>
      ) : null}

      <fieldset className="space-y-4">
        <legend className={sectionHeadingClass}>Cat profile</legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              Cat name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={cat.name}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="breed" className={labelClass}>
              Breed
            </label>
            <select id="breed" name="breed" required defaultValue={cat.breed} className={inputClass}>
              {BREEDS.map((breed) => (
                <option key={breed} value={breed}>
                  {breed}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sex" className={labelClass}>
              Sex
            </label>
            <select id="sex" name="sex" required defaultValue={cat.sex} className={inputClass}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div>
            <label htmlFor="birth_date" className={labelClass}>
              Birth date
            </label>
            <input
              id="birth_date"
              name="birth_date"
              type="date"
              defaultValue={cat.birth_date ?? ""}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="city" className={labelClass}>
              City
            </label>
            <input
              id="city"
              name="city"
              type="text"
              required
              defaultValue={cat.city}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="state" className={labelClass}>
              State
            </label>
            <select id="state" name="state" required defaultValue={cat.state} className={inputClass}>
              {STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            defaultValue={cat.description ?? ""}
            className={inputClass}
          />
        </div>
      </fieldset>

      <fieldset className="space-y-3 border-t border-border pt-5">
        <legend className={sectionHeadingClass}>Visibility</legend>

        <label className="flex items-center gap-3 text-sm text-ink">
          <input
            type="checkbox"
            name="is_active"
            defaultChecked={cat.is_active}
            className="h-4 w-4 rounded border-border-strong accent-[#b8995e]"
          />
          <span>
            Active
            <span className="ml-2 text-xs text-muted-2">
              Inactive cats are hidden from Discover and the pending queue.
            </span>
          </span>
        </label>
      </fieldset>

      <div className="flex items-center justify-between border-t border-border pt-4">
        <p className="text-xs text-muted-2">
          Verification status is changed only through the review actions.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
