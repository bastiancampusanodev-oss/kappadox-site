import Link from "next/link";
import { ContactSection } from "@/components/Sections";
import { contact, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/",
  title: "KappaDox SpA | Desarrollo de software en Chile",
  description:
    "KappaDox SpA desarrolla software a medida, integra sistemas y automatiza procesos para instituciones públicas y empresas en Chile.",
});

const facts = [
  ["Razón social", site.legalName],
  ["RUT", site.rut],
  ["Giro", site.activity],
  ["Mercado Público", "Proveedor hábil"],
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container">
          <h1>Software a medida para instituciones públicas y empresas</h1>
          <p className="lead">
            KappaDox es una empresa chilena. Desarrollamos plataformas web,
            conectamos sistemas y automatizamos tareas que hoy se hacen a mano.
          </p>
        </div>
      </section>

      <div className="doors">
        <Link href="/sector-publico" className="door door-publico">
          <h2>Sector público</h2>
          <p>
            Para municipios, servicios, establecimientos educacionales y otros
            organismos que compran por Mercado Público.
          </p>
          <span className="door-link">Ver servicios para instituciones</span>
        </Link>
        <Link href="/empresas" className="door door-empresas">
          <h2>Empresas</h2>
          <p>
            Para pymes y equipos que pierden horas en planillas, correos y
            sistemas que no se hablan entre sí.
          </p>
          <span className="door-link">Ver servicios para empresas</span>
        </Link>
      </div>

      <section className="section">
        <div className="container split">
          <div>
            <h2>La empresa</h2>
            <p className="lead">
              KappaDox SpA se constituyó en noviembre de 2026. Trabajamos con
              entregas cortas que se pueden revisar, y al terminar entregamos el
              código, la documentación y la capacitación para usar el sistema.
            </p>
          </div>
          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactSection
        title="Cuéntanos qué necesitas resolver"
        copy="Basta una descripción breve. Te respondemos con preguntas concretas y los siguientes pasos."
        links={contact.general}
      />
    </>
  );
}
