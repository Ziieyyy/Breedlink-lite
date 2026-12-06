"use client";

import { useActionState } from "react";
import { createCat, updateCat } from "@/lib/cats/actions";
import { BREEDS, STATES } from "@/lib/cats/constants";
import type { Cat } from "@/lib/types";

const inputClass =
  "w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none";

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
    <form action={formAction} className="space-y-5">
      {isEdit ? <input type="hidden" name="cat_id" value={cat!.id} /> : null}

      {state?.error ? (
        <p className="rounded-lg border border-[#f3c6c6] bg-[#fdf1f1] px-3 py-2 text-sm text-[#991b1b]">
          {state.error}
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-[#1f2933]">
            Cat name
          </label>
          <input id="name" name="name" type="text" required defaultValue={cat?.name ?? ""} className={inputClass} />
        </div>
        <div>
          <label htmlFor="breed" className="mb-1 block text-sm font-medium text-[#1f2933]">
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
          <label htmlFor="sex" className="mb-1 block text-sm font-medium text-[#1f2933]">
            Sex
          </label>
          <select id="sex" name="sex" required defaultValue={cat?.sex ?? "male"} className={inputClass}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div>
          <label htmlFor="birth_date" className="mb-1 block text-sm font-medium text-[#1f2933]">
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
          <label htmlFor="city" className="mb-1 block text-sm font-medium text-[#1f2933]">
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
          <label htmlFor="state" className="mb-1 block text-sm font-medium text-[#1f2933]">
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
        <label htmlFor="description" className="mb-1 block text-sm font-medium text-[#1f2933]">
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="photo" className="mb-1 block text-sm font-medium text-[#1f2933]">
            Photo <span className="font-normal text-[#8a929c]">(optional)</span>
          </label>
          <input
            id="photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-1.5 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[#f1ede5] file:px-3 file:py-1.5 file:text-xs file:font-medium"
          />
          {cat?.photo_url ? (
            <p className="mt-1 text-xs text-[#8a929c]">Uploading a new photo replaces the current one.</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="certificate" className="mb-1 block text-sm font-medium text-[#1f2933]">
            Vaccination certificate{" "}
            {!isEdit ? <span className="font-normal text-[#8a929c]">(required)</span> : null}
          </label>
          <input
            id="certificate"
            name="certificate"
            type="file"
            required={!isEdit}
            accept="image/jpeg,image/png,image/webp,application/pdf"
            className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-1.5 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[#f1ede5] file:px-3 file:py-1.5 file:text-xs file:font-medium"
          />
          {isEdit ? (
            <p className="mt-1 text-xs text-[#8a929c]">
              Uploading a new certificate sends the cat back to the verification queue.
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-[#ece7de] pt-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-[#1f2933] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#34404d] disabled:opacity-60"
        >
          {pending ? "Saving…" : isEdit ? "Save changes" : "Create cat profile"}
        </button>
      </div>
    </form>
  );
}
