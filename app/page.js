const services = [
  {
    num: "01",
    title: "Business automation",
    copy: "Remove repetitive steps from sales, operations, support and back-office workflows.",
  },
  {
    num: "02",
    title: "AI agents",
    copy: "Purpose-built agents that classify, research, route, draft and act inside controlled workflows.",
  },
  {
    num: "03",
    title: "Internal tools",
    copy: "Small, focused software that gives your team exactly what it needs — without enterprise bloat.",
  },
  {
    num: "04",
    title: "API integrations",
    copy: "Connect the tools you already use and make data move between them automatically.",
  },
  {
    num: "05",
    title: "Data workflows",
    copy: "Turn scattered inputs into structured, searchable and actionable business information.",
  },
  {
    num: "06",
    title: "Custom software",
    copy: "When off-the-shelf products do not fit, we build the missing piece around your process.",
  },
];

const process = [
  {
    n: "01",
    title: "Understand",
    copy: "We map the bottleneck, inputs, edge cases and the result that actually matters.",
  },
  {
    n: "02",
    title: "Prove",
    copy: "We build a small working proof so you can judge capability before a major commitment.",
  },
  {
    n: "03",
    title: "Build",
    copy: "Once approved, we complete the production solution with clear scope and milestones.",
  },
  {
    n: "04",
    title: "Ship",
    copy: "Deployment, documentation, handoff and a system your team can actually use.",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function KMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <span>K</span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-[#f5f5f5]">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-overlay" />

      <header className="relative z-20 border-b border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <a href="#top" className="flex items-center gap-3" aria-label="Kappadox home">
            <KMark />
            <span className="text-[15px] font-semibold tracking-[0.22em] uppercase">
              Kappadox
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            <a className="nav-link" href="#services">What we build</a>
            <a className="nav-link" href="#process">How it works</a>
            <a className="nav-link" href="#contact">Contact</a>
          </nav>

          <a className="button button-small" href="mailto:hello@kappadox.com?subject=Project%20idea">
            Start a conversation
            <ArrowIcon />
          </a>
        </div>
      </header>

      <section id="top" className="relative z-10">
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28 lg:px-10 lg:pb-40 lg:pt-36">
          <div className="max-w-5xl">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Built in Chile · Working globally
            </div>

            <h1 className="mt-7 max-w-5xl text-balance text-[3.3rem] font-semibold leading-[0.95] tracking-[-0.055em] sm:text-[5.2rem] lg:text-[7rem]">
              Software that
              <span className="hero-accent"> removes work.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
              We build practical automation, AI agents and custom software for
              businesses with repetitive processes.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a className="button button-primary" href="mailto:hello@kappadox.com?subject=I%20want%20to%20automate%20something">
                Tell us what you want to automate
                <ArrowIcon />
              </a>
              <a className="button button-secondary" href="#process">
                See how we work
              </a>
            </div>

            <div className="mt-16 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-3">
              {[
                ["01", "Problem first"],
                ["02", "Proof before scale"],
                ["03", "Clear handoff"],
              ].map(([n, label]) => (
                <div key={n} className="bg-[#0b0b0b]/95 px-5 py-5">
                  <span className="text-xs text-[#ff4058]">{n}</span>
                  <p className="mt-2 text-sm text-zinc-300">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-orbit" aria-hidden="true">
            <div className="orbit-ring orbit-ring-one" />
            <div className="orbit-ring orbit-ring-two" />
            <div className="orbit-core">K</div>
          </div>
        </div>
      </section>

      <section id="services" className="section relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="section-head">
            <div>
              <p className="section-kicker">What we build</p>
              <h2 className="section-title">
                Useful software.
                <br />
                <span className="text-zinc-500">No theatre.</span>
              </h2>
            </div>
            <p className="section-copy">
              We do not sell “AI transformation” as an abstract idea. We find a
              process that wastes time, then build the smallest reliable system
              that makes it disappear.
            </p>
          </div>

          <div className="mt-14 grid overflow-hidden rounded-3xl border border-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article className="service-card" key={service.num}>
                <span className="service-num">{service.num}</span>
                <h3 className="mt-16 text-xl font-medium tracking-[-0.025em]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {service.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="section relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="section-head">
            <div>
              <p className="section-kicker">How it works</p>
              <h2 className="section-title">
                Trust is earned
                <br />
                <span className="text-zinc-500">in working software.</span>
              </h2>
            </div>
            <p className="section-copy">
              New client, new country, no history together — that is normal.
              We reduce the risk instead of asking you to ignore it.
            </p>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-4">
            {process.map((step) => (
              <article className="process-card" key={step.n}>
                <div className="process-top">
                  <span>{step.n}</span>
                  <span className="process-line" />
                </div>
                <h3 className="mt-12 text-2xl font-medium tracking-[-0.035em]">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-zinc-500">
                  {step.copy}
                </p>
              </article>
            ))}
          </div>

          <div className="proof-panel mt-6">
            <div>
              <p className="proof-label">A simple trust model</p>
              <h3 className="mt-3 max-w-2xl text-2xl font-medium tracking-[-0.035em] sm:text-3xl">
                See something real before your first major payment.
              </h3>
            </div>
            <div className="proof-flow">
              <span>Working proof</span>
              <b>→</b>
              <span>50%</span>
              <b>→</b>
              <span>Production</span>
              <b>→</b>
              <span>50%</span>
              <b>→</b>
              <span>Handoff</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="philosophy-panel">
            <div className="philosophy-glow" />
            <p className="section-kicker">Why Kappadox</p>
            <h2 className="mt-5 max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Small team.
              <br />
              Direct communication.
              <br />
              <span className="text-zinc-500">Real systems shipped.</span>
            </h2>

            <div className="mt-12 grid gap-7 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Direct", "You speak with the people building the solution."],
                ["Focused", "Clear problems, clear scope, measurable outcomes."],
                ["Practical", "We prefer robust small systems over impressive slide decks."],
                ["Global", "Remote by default, with roots in Santiago, Chile."],
              ].map(([title, copy]) => (
                <div key={title}>
                  <h3 className="text-sm font-medium text-zinc-200">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-500">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative z-10 pb-8 pt-10 sm:pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="cta-panel">
            <div>
              <p className="section-kicker">Start small</p>
              <h2 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Have a repetitive process
                <span className="hero-accent"> you want to eliminate?</span>
              </h2>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a className="button button-primary" href="mailto:hello@kappadox.com?subject=Project%20idea">
                hello@kappadox.com
                <ArrowIcon />
              </a>
              <p className="max-w-md text-sm leading-6 text-zinc-500">
                Send us the process, where it hurts, and what “done” would look like.
                We will tell you if we think it is worth automating.
              </p>
            </div>
          </div>

          <footer className="flex flex-col gap-5 px-1 py-8 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <KMark />
              <span>© 2026 Kappadox</span>
            </div>
            <span>Santiago, Chile · Working globally</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
