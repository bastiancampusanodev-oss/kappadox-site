import { site } from "@/lib/site";

export function ContactButtons({ links, emailLabel = "Escribir un correo" }) {
  return (
    <div className="actions">
      <a className="button button-primary" href={links.email}>
        {emailLabel}
      </a>
      <a
        className="button button-secondary"
        href={links.whatsapp}
        target="_blank"
        rel="noreferrer"
      >
        Abrir WhatsApp
      </a>
    </div>
  );
}

export function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.copy}</p>
        </li>
      ))}
    </ol>
  );
}

export function DefinitionRows({ items }) {
  return (
    <dl className="rows">
      {items.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>{item.copy}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ContactSection({ title, copy, links, emailLabel }) {
  return (
    <section id="contacto" className="section contact">
      <div className="container split">
        <div>
          <h2>{title}</h2>
          <p className="lead">{copy}</p>
          <ContactButtons links={links} emailLabel={emailLabel} />
        </div>
        <address>
          <span>Correo</span>
          <a href={links.email}>{site.email}</a>
          <span>Teléfono y WhatsApp</span>
          <a href={`tel:+${site.phoneDigits}`}>{site.phone}</a>
          <span>Oficina</span>
          <p>{site.address}</p>
        </address>
      </div>
    </section>
  );
}
