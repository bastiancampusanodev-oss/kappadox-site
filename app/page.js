const whatsappUrl =
  "https://wa.me/56965351547?text=Hi%20Kappadox%20%E2%80%94%20I%27d%20like%20to%20talk%20about%20a%20process%20we%20want%20to%20simplify.";

const emailUrl =
  "mailto:hello@kappadox.com?subject=Project%20idea&body=Hi%20Kappadox%2C%0A%0AI%27d%20like%20to%20talk%20about%20a%20process%20we%20want%20to%20simplify.%0A%0A";

const capabilities = [
  {
    number: "01",
    title: "Automate the repetitive",
    copy: "Remove manual steps from operations, sales, support and back-office work with focused automation and AI.",
  },
  {
    number: "02",
    title: "Simplify the complex",
    copy: "Turn scattered data, rules and multi-step tasks into clear workflows your team can actually use.",
  },
  {
    number: "03",
    title: "Build the missing tool",
    copy: "Create lightweight internal software and integrations around the way your business already works.",
  },
];

const process = [
  {
    number: "01",
    title: "Show us the problem",
    copy: "Tell us what takes too long, repeats too often, or feels harder than it should.",
  },
  {
    number: "02",
    title: "We make it concrete",
    copy: "We reduce the problem to a clear solution, remove unnecessary complexity and show working software early.",
  },
  {
    number: "03",
    title: "We build and hand it over",
    copy: "We deploy a practical system, document it and leave your team with something simple to run and use.",
  },
];

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

function MessageIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 11.4a8 8 0 0 1-11.8 7l-4.2 1 1.1-4A8 8 0 1 1 20 11.4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6h16v12H4V6Zm1 1 7 6 7-6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function KMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      K
    </span>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Kappadox home">
            <KMark />
            <span>Kappadox</span>
          </a>

          <nav className="nav" aria-label="Primary navigation">
            <a href="#what">What we do</a>
            <a href="#how">How we work</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            className="header-cta"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Talk to Kappadox on WhatsApp"
          >
            Talk to us
            <ArrowIcon />
          </a>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="container">
          <p className="eyebrow">
            <span /> Built in Chile · Working globally
          </p>

          <h1>
            Complex work.
            <br />
            <strong>Simple systems.</strong>
          </h1>

          <p className="hero-copy">
            Kappadox turns business problems into practical software, automation
            and AI tools that are easy to use. We reduce repetitive work,
            simplify complex tasks and keep the technical complexity out of your
            way.
          </p>

          <div className="hero-actions">
            <a
              className="button button-primary"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageIcon />
              WhatsApp
            </a>
            <a className="button button-secondary" href={emailUrl}>
              <MailIcon />
              Email us
            </a>
          </div>

          <p className="hero-note">
            Built for small and mid-sized businesses that need results without
            adding technical overhead.
          </p>
        </div>
      </section>

      <section id="what" className="section">
        <div className="container">
          <div className="section-intro">
            <p className="kicker">What we do</p>
            <h2>We make technology disappear into the solution.</h2>
            <p>
              You bring the business problem. We handle the software, AI,
              integrations and infrastructure behind it — then give your team a
              clear system that feels natural to use.
            </p>
          </div>

          <div className="capability-grid">
            {capabilities.map((item) => (
              <article className="capability" key={item.number}>
                <span className="item-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="section section-bordered">
        <div className="container">
          <div className="section-intro compact">
            <p className="kicker">How we work</p>
            <h2>Problem first. Working software early.</h2>
            <p>
              We keep the process short, visible and low-risk. No long technical
              discovery for its own sake, and no oversized solution before the
              problem is understood.
            </p>
          </div>

          <div className="process-list">
            {process.map((item) => (
              <article className="process-row" key={item.number}>
                <span className="item-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>

          <div className="principle">
            <span>Our principle</span>
            <p>
              Abstract the technology, not the outcome. You should understand
              what the system does, why it matters and how to use it — without
              needing to understand the machinery underneath.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container contact-grid">
          <div>
            <p className="kicker">Contact</p>
            <h2>One problem is enough to start.</h2>
          </div>

          <div className="contact-content">
            <p>
              Send us the process that is wasting time or feels harder than it
              should. We&apos;ll tell you what we would simplify, what we would
              build, and whether it is worth automating.
            </p>

            <div className="contact-actions">
              <a
                className="button button-primary"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageIcon />
                WhatsApp
              </a>
              <a className="button button-secondary" href={emailUrl}>
                <MailIcon />
                hello@kappadox.com
              </a>
            </div>

            <div className="contact-details">
              <span>+56 9 6535 1547</span>
              <span>hello@kappadox.com</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="brand footer-brand">
            <KMark />
            <span>Kappadox</span>
          </div>
          <p>© 2026 Kappadox · Santiago, Chile · Working globally</p>
        </div>
      </footer>
    </main>
  );
}
