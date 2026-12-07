"use client";

import { useActionState } from "react";
import { createCat, updateCat } from "@/lib/cats/actions";
import { BREEDS, STATES } from "@/lib/cats/constants";
import type { Cat } from "@/lib/types";

const inputClass =
  "w-full rounded-md border border-border-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted-2 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30";

const labelClass = "mb-1 block text-sm font-medium text-ink";

const fileClass =
  "w-full rounded-md border border-dashed border-border-strong bg-surface px-3 py-2 text-sm text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-surface-alt file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-ink hover:border-border-strong focus:border-accent focus:outline-none";

const sectionHeadingClass = "text-xs font-medium uppercase tracking-[0.14em] text-muted-2";

type CatFormProps = {
  cat?: Cat;
};

export function CatForm({ cat }: CatFormProps) {
  const isEdit = Boolean(cat);
  const action = isEdit ? updateCat : createCat;
  const [state, formAction, pending] = useActionState(
    async (prev: { error: string } | undefined, formData: FormData) => {
      const result = await action(formData);
      return result ?? prev;
    },
    undefined,
  );

  return (
    <form action={formAction} className="space-y-6">
      {isEdit ? <input type="hidden" name="cat_id" value={cat!.id} /> : null}

      {state?.error ? (
        <p
          role="alert"
          className="rounded-md border border-danger/20 bg-danger-bg px-3 py-2 text-sm text-danger"
        >
          {state.error}
        </p>
      ) : null}

      <fieldset className="space-y-4">
        <legend className={sectionHeadingClass}>About your cat</legend>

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
              defaultValue={cat?.name ?? ""}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="breed" className={labelClass}>
              Breed
            </label>
            <select id="breed" name="breed" required defaultValue={cat?.breed ?? ""} className={inputClass}>
              <option value="" disabled>
                Select a breed
              </option>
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
            <select id="sex" name="sex" required defaultValue={cat?.sex ?? "male"} className={inputClass}>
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
              defaultValue={cat?.birth_date ?? ""}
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
              placeholder="e.g. Ipoh"
              defaultValue={cat?.city ?? ""}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="state" className={labelClass}>
              State
            </label>
            <select id="state" name="state" required defaultValue={cat?.state ?? ""} className={inputClass}>
              <option value="" disabled>
                Select a state
              </option>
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
            placeholder="Temperament, health notes, mating history — anything the other owner should know."
            defaultValue={cat?.description ?? ""}
            className={inputClass}
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4 border-t border-border pt-5">
        <legend className={sectionHeadingClass}>Photo & certificate</legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="photo" className={labelClass}>
              Photo <span className="font-normal text-muted-2">(optional)</span>
            </label>
            <input
              id="photo"
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className={fileClass}
            />
            {cat?.photo_url ? (
              <p className="mt-1 text-xs text-muted-2">Uploading a new photo replaces the current one.</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="certificate" className={labelClass}>
              Vaccination certificate{" "}
              {!isEdit ? <span className="font-normal text-muted-2">(required)</span> : null}
            </label>
            <input
              id="certificate"
              name="certificate"
              type="file"
              required={!isEdit}
              accept="image/jpeg,image/png,image/webp,application/pdf"
              className={fileClass}
            />
            {isEdit ? (
              <p className="mt-1 text-xs text-muted-2">
                Uploading a new certificate sends the cat back to the verification queue.
              </p>
            ) : null}
          </div>
        </div>
      </fieldset>

      <div className="flex items-center justify-end border-t border-border pt-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
        >
          {pending ? "Saving…" : isEdit ? "Save changes" : "Create cat profile"}
        </button>
      </div>
    </form>
  );
}
