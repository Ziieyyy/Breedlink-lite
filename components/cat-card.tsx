import Image from "next/image";
import Link from "next/link";
import { calculateAge } from "@/lib/cat-utils";
import { CatIcon } from "@/components/icons";
import type { Cat } from "@/lib/types";

type CatCardProps = {
  cat: Cat;
  score?: number;
  reasons?: string[];
};

export function CatCard({ cat, score, reasons }: CatCardProps) {
  return (
    <Link
      href={`/cats/${cat.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-[0_2px_10px_rgba(48,40,32,0.04)] transition-colors hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className="relative aspect-[4/3] bg-surface-alt">
        {cat.photo_url ? (
          <Image
            src={cat.photo_url}
            alt={cat.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            <CatIcon className="h-8 w-8" />
          </div>
        )}
        {typeof score === "number" ? (
          <span className="absolute right-2 top-2 rounded-md bg-surface/95 px-2 py-1 text-xs font-medium text-accent-hover">
            {score}% match
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-serif text-lg font-medium text-ink group-hover:underline">{cat.name}</h3>
        <p className="mt-1 text-sm text-muted">
          {cat.breed} · {cat.sex === "male" ? "Male" : "Female"}
          {cat.birth_date ? ` · ${calculateAge(cat.birth_date)}` : ""}
        </p>
        <p className="mt-0.5 text-sm text-muted">{cat.city}, {cat.state}</p>
        {reasons && reasons.length > 0 ? (
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-2">{reasons.join(" · ")}</p>
        ) : null}
        <p className="mt-3 border-t border-border pt-3 text-sm font-medium text-accent-hover">
          View profile
        </p>
      </div>
    </Link>
  );
}
