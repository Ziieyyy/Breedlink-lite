import Image from "next/image";
import { CatMarkIcon, CheckIcon, PawTrailIcon, VerifiedBadgeIcon } from "@/components/icons";

const features = [
  {
    title: "Discover cats",
    body: "Browse a curated collection of vaccination-verified cats from responsible owners across Malaysia.",
    image: "/cats/luna.svg",
    alt: "A pedigree cat profile in the Discover collection",
  },
  {
    title: "Verified cat profiles",
    body: "Every cat has a vaccination certificate reviewed by an admin before it appears in Discover.",
    image: "/cats/milo.svg",
    alt: "A cat profile with vaccination verification",
  },
  {
    title: "Breed compatibility",
    body: "Filter by breed, sex, and state, then see a compatibility score based on breed, location, age, and verification.",
    image: "/cats/cleo.svg",
    alt: "Breed-compatible cats for matchmaking",
  },
  {
    title: "Responsible matchmaking",
    body: "Send a short match request. Contact details are only revealed after both owners accept.",
    image: "/cats/simba.svg",
    alt: "A match between two cats",
  },
];

const steps = [
  {
    number: "01",
    title: "Create a cat profile",
    body: "Add breed, sex, age, location, a photo, and a vaccination certificate.",
  },
  {
    number: "02",
    title: "Get verified",
    body: "An admin reviews the certificate. Only verified cats appear in Discover.",
  },
  {
    number: "03",
    title: "Request a match",
    body: "Send a message to a compatible cat. Contact details unlock only after acceptance.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-ink text-surface">
              <CatMarkIcon className="h-5 w-5" />
            </span>
            <span className="font-serif text-lg font-semibold tracking-tight">BreedLink</span>
          </div>
          <a
            href="/login"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Log in
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            ILMUcode: Jom Bina · Build Week
          </p>
          <h1 className="mt-5 max-w-2xl font-serif text-4xl font-medium leading-[1.12] tracking-tight text-ink sm:text-5xl">
            Find a verified, breed-compatible mate for your cat.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            BreedLink replaces messy group chats with structured cat profiles,
            vaccination checks, and match requests that put cat welfare first.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/login?mode=signup"
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Get started free
            </a>
            <a
              href="/login"
              className="rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Log in
            </a>
          </div>
          <p className="mt-5 inline-flex items-center gap-1.5 text-sm text-muted">
            <VerifiedBadgeIcon className="h-4 w-4 text-success" />
            Every certificate is reviewed by an admin before a cat appears in Discover.
          </p>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border shadow-[0_8px_30px_rgba(48,40,32,0.08)]">
            <Image
              src="/cats/mochi.svg"
              alt="A resting pedigree cat — the kind of profile BreedLink matches"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-6 right-6 rounded-lg border border-border bg-surface p-4 shadow-[0_4px_16px_rgba(48,40,32,0.06)]">
            <div className="flex items-center justify-between text-sm">
              <span className="font-serif text-base font-semibold text-ink">Mochi × Luna</span>
              <span className="font-medium text-accent-hover">92%</span>
            </div>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
              <VerifiedBadgeIcon className="h-3.5 w-3.5 text-success" />
              Persian · Kuala Lumpur · Vaccination verified
            </p>
            <div className="mt-3 h-1.5 rounded-full bg-surface-alt">
              <div className="h-1.5 w-[92%] rounded-full bg-accent" />
            </div>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs leading-5 text-muted-2">
              <CheckIcon className="h-3.5 w-3.5 text-success" />
              Same breed, same city, both certificates verified.
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-border bg-surface-alt/50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`flex flex-col gap-4 ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"}`}
              >
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg border border-border md:w-2/5">
                  <Image
                    src={feature.image}
                    alt={feature.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-medium text-ink">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">{feature.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-8 px-6 pb-20 pt-16">
        <div className="max-w-2xl">
          <PawTrailIcon className="h-4 w-24 text-taupe" />
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            How it works
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink">
            Three steps, one safer introduction.
          </h2>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`${index > 0 ? "border-t border-border pt-5" : ""} md:border-l md:border-t-0 md:pl-6 md:pt-0 ${index === 0 ? "md:border-l-0 md:pl-0" : ""}`}
            >
              <p className="font-serif text-2xl text-accent">{step.number}</p>
              <h3 className="mt-2 font-serif text-lg font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>Built during ILMUcode: Jom Bina Build Week. Cat welfare first.</p>
          <a
            href="https://github.com/adamzikry870-dev/Breedlink-lite"
            className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            GitHub
          </a>
        </div>
      </footer>
    </main>
  );
}
