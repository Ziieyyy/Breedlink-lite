import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
};

export function EmptyState({ title, description, href, ctaLabel }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-[#d6cfc3] bg-white px-6 py-12 text-center">
      <span aria-hidden className="mb-3 text-3xl">
        🐾
      </span>
      <h3 className="text-base font-semibold text-[#1f2933]">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-[#6b7480]">{description}</p>
      <Link
        href={href}
        className="mt-4 rounded-lg bg-[#1f2933] px-4 py-2 text-sm font-medium text-white hover:bg-[#34404d]"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
