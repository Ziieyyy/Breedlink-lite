import Link from "next/link";
import { PawIcon } from "@/components/icons";

type EmptyStateProps = {
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
};

export function EmptyState({ title, description, href, ctaLabel }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-border-strong bg-surface px-6 py-12 text-center">
      <PawIcon className="mb-3 h-6 w-6 text-muted-2" />
      <h3 className="text-base font-medium text-ink">{title}</h3>
      <p className="mt-1 max-w-sm text-sm leading-6 text-muted">{description}</p>
      <Link
        href={href}
        className="mt-4 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
