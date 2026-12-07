import { CatMarkIcon } from "@/components/icons";

export function AppFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-5 text-sm text-muted sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded bg-ink text-surface">
            <CatMarkIcon className="h-3 w-3" />
          </span>
          <p>BreedLink — Cat welfare first.</p>
        </div>
        <a
          href="https://github.com/adamzikry870-dev/Breedlink-lite"
          className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
