const features = [
  {
    title: "Verified profiles",
    body: "Every cat has a vaccination certificate reviewed by an admin before it appears in Discover.",
  },
  {
    title: "Compatible matches",
    body: "Filter by breed, sex, and state, then see a compatibility score based on breed, location, age, and verification.",
  },
  {
    title: "Safer introductions",
    body: "Send a short match request. Contact details are only revealed after both owners accept.",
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
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1f2933] text-lg font-semibold text-white">
            B
          </span>
          <span className="text-lg font-semibold tracking-tight">BreedLink</span>
        </div>
        <a
          href="https://github.com/adamzikry870-dev/Breedlink-lite/blob/main/docs/PLAN.md"
          className="rounded-full border border-[#d8d0c4] bg-white/70 px-4 py-2 text-sm font-medium transition hover:bg-white"
        >
          Build plan
        </a>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-[#d8d0c4] bg-white/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#6b7280]">
            ILMUcode: Jom Bina · Build Week
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Find a verified, breed-compatible mate for your cat.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#4b5563]">
            BreedLink replaces messy group chats with structured cat profiles,
            vaccination checks, and match requests that put cat welfare first.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#how-it-works"
              className="rounded-full bg-[#1f2933] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#374151]"
            >
              See how it works
            </a>
            <a
              href="#features"
              className="rounded-full border border-[#c9c1b5] bg-white/60 px-5 py-3 text-sm font-semibold transition hover:bg-white"
            >
              What&apos;s inside
            </a>
          </div>
          <p className="mt-4 text-sm text-[#6b7280]">
            New web build for the hackathon. Demo accounts and setup live in the
            README.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e3ddd3] bg-white p-5 shadow-sm sm:p-6">
          <div className="rounded-[1.5rem] bg-[#efe9df] p-5 sm:p-6">
            <div className="flex h-full flex-col justify-between gap-10 rounded-[1.1rem] border border-dashed border-[#cfc6b8] bg-white/80 p-5 sm:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a8173]">
                  Match preview
                </p>
                <p className="mt-3 text-2xl font-semibold">Mochi × Luna</p>
                <p className="mt-1 text-sm text-[#6b7280]">
                  Persian · Kuala Lumpur · Vaccination verified
                </p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6b7280]">Compatibility</span>
                  <span className="font-semibold">92%</span>
                </div>
                <div className="h-2 rounded-full bg-[#e7e0d5]">
                  <div className="h-2 w-[92%] rounded-full bg-[#1f2933]" />
                </div>
                <p className="text-xs leading-5 text-[#6b7280]">
                  Same breed, same city, both certificates verified.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl scroll-mt-8 px-6 pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-[#e3ddd3] bg-white p-6"
            >
              <h2 className="text-base font-semibold">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#6b7280]">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="how-it-works"
        className="mx-auto max-w-6xl scroll-mt-8 px-6 pb-20"
      >
        <div className="rounded-[2rem] border border-[#e3ddd3] bg-white p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a8173]">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Three steps, one safer introduction.
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="border-t border-[#e3ddd3] pt-5">
                <p className="text-sm font-semibold text-[#8a8173]">
                  {step.number}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6b7280]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e3ddd3] px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-sm text-[#8a8173] sm:flex-row">
          <p>Built during ILMUcode: Jom Bina Build Week. Cat welfare first.</p>
          <a
            href="https://github.com/adamzikry870-dev/Breedlink-lite"
            className="transition hover:text-[#1f2933]"
          >
            GitHub
          </a>
        </div>
      </footer>
    </main>
  );
}
