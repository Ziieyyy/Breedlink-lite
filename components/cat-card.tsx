import Image from "next/image";
import Link from "next/link";
import { calculateAge } from "@/lib/cat-utils";
import type { Cat } from "@/lib/types";

type CatCardProps = {
  cat: Cat;
  score?: number;
  reasons?: string[];
};

export async function CatCard({ cat, score, reasons }: CatCardProps) {
  const age = cat.birth_date ? await calculateAge(cat.birth_date) : null;
  return (
    <Link
      href={`/cats/${cat.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-[#e3ddd3] bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] bg-[#efe9df]">
        {cat.photo_url ? (
          <Image
            src={cat.photo_url}
            alt={cat.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl">🐱</div>
        )}
        {typeof score === "number" ? (
          <span className="absolute right-2 top-2 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#1f2933] shadow-sm">
            {score}% match
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold text-[#1f2933] group-hover:underline">{cat.name}</h3>
        <p className="mt-0.5 text-sm text-[#6b7480]">
          {cat.breed} · {cat.sex === "male" ? "M" : "F"}
          {age ? ` · ${age}` : ""}
        </p>
        <p className="mt-0.5 text-sm text-[#6b7480]">
          {cat.city}, {cat.state}
        </p>
        {reasons && reasons.length > 0 ? (
          <p className="mt-2 line-clamp-1 text-xs text-[#8a929c]">{reasons.join(" · ")}</p>
        ) : null}
      </div>
    </Link>
  );
}
