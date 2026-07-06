export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center sm:py-32">
        <span className="rounded-full border border-black/10 px-3 py-1 text-sm text-black/60 dark:border-white/15 dark:text-white/60">
          Now in public beta
        </span>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Build faster, ship sooner
        </h1>
        <p className="max-w-xl text-lg text-black/60 dark:text-white/60">
          Everything you need to launch your next idea, wrapped in one clean
          starting point.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#pricing"
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            Get started
          </a>
          <a
            href="#features"
            className="rounded-full border border-black/10 px-6 py-3 text-sm font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            Learn more
          </a>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-black/10 px-6 py-20 dark:border-white/15"
      >
        <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-3">
          {[
            {
              title: "Fast by default",
              desc: "Built on Next.js App Router for instant page loads and smooth navigation.",
            },
            {
              title: "Simple to customize",
              desc: "A clean, minimal layout you can adapt to any product in minutes.",
            },
            {
              title: "Ready to deploy",
              desc: "Ship to your favorite host with zero extra configuration required.",
            },
          ].map((feature) => (
            <div key={feature.title} className="flex flex-col gap-2">
              <h3 className="text-lg font-medium">{feature.title}</h3>
              <p className="text-black/60 dark:text-white/60">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section
        id="pricing"
        className="border-t border-black/10 px-6 py-20 text-center dark:border-white/15"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to launch your project?
          </h2>
          <p className="text-black/60 dark:text-white/60">
            Start building today, no credit card required.
          </p>
          <a
            href="#"
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            Get started for free
          </a>
        </div>
      </section>
    </main>
  );
}
