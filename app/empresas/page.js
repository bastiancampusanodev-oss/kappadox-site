import {
  ContactButtons,
  ContactSection,
  DefinitionRows,
  Steps,
} from "@/components/Sections";
import { contact, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/empresas",
  title: "Software y automatización para empresas | KappaDox SpA",
  description:
    "Automatización de procesos, integraciones, software interno e inteligencia artificial para pymes y empresas en Chile.",
});

const sources = [
  ["Planillas", "Pedidos copiados a mano"],
  ["Correos", "Solicitudes sin seguimiento"],
  ["Sistemas", "Datos que no se conectan"],
];

const results = ["Pedidos al día", "Avisos automáticos", "Informe listo para descargar"];

const problems = [
  {
    title: "Se copian datos de un sistema a otro",
    copy: "Conectamos tus sistemas por API o automatizamos la carga, para que cada dato se ingrese una sola vez.",
  },
  {
    title: "La operación vive en una planilla",
    copy: "La convertimos en una aplicación web con usuarios, permisos e historial de cambios.",
  },
  {
    title: "El informe toma horas cada mes",
    copy: "Reunimos los datos y dejamos el informe o tablero generándose solo.",
  },
  {
    title: "Las respuestas están perdidas en documentos",
    copy: "Armamos un asistente con inteligencia artificial que responde a partir de tus manuales, contratos o procedimientos.",
  },
  {
    title: "El sistema se cae y nadie se entera",
    copy: "Ordenamos la nube, los respaldos y las alertas para detectar las fallas a tiempo.",
  },
];

const steps = [
  {
    title: "Nos muestras el problema",
    copy: "Vemos cómo se hace hoy, quién participa y cuánto tiempo toma.",
  },
  {
    title: "Recibes una propuesta",
    copy: "Alcance, plazo, entregables y precio. Si no conviene automatizar, te lo decimos.",
  },
  {
    title: "Pruebas los avances",
    copy: "Cada una o dos semanas hay algo funcionando que puedes revisar.",
  },
  {
    title: "Queda en marcha",
    copy: "Capacitamos a tu equipo y entregamos el código y la documentación.",
  },
];

const modes = [
  {
    title: "Proyecto",
    copy: "Para construir algo con un alcance definido. Cotizamos por hitos y entregables.",
  },
  {
    title: "Bolsa mensual de horas",
    copy: "Para mejorar y mantener sistemas de forma continua, con un informe mensual de lo realizado.",
  },
  {
    title: "Soporte por evento",
    copy: "Para resolver una falla o un cambio puntual en un sistema propio o de terceros.",
  },
];

const questions = [
  {
    title: "¿De quién es el código?",
    copy: "El código que desarrollamos a medida se te entrega junto con su documentación.",
  },
  {
    title: "¿Tengo que cambiar los sistemas que uso?",
    copy: "Por lo general no. Primero vemos si se pueden conectar o automatizar los que ya tienes.",
  },
  {
    title: "¿Trabajan fuera de Santiago?",
    copy: "Sí, de forma remota en todo Chile. En la Región Metropolitana también vamos en persona.",
  },
  {
    title: "¿Qué pasa si aparece un error después?",
    copy: "Durante el período de garantía acordado corregimos sin costo los errores atribuibles a nuestro trabajo.",
  },
];

export default function Empresas() {
  return (
    <>
      <section className="page-hero page-hero-empresas">
        <div className="container split">
          <div>
            <h1>Automatizamos lo que tu equipo todavía hace a mano</h1>
            <p className="lead">
              Construimos software interno, integraciones y herramientas con
              inteligencia artificial para empresas que quieren ordenar su
              operación sin armar un área de tecnología.
            </p>
            <ContactButtons links={contact.empresas} emailLabel="Pedir una cotización" />
          </div>
          <figure className="flow">
            <ul className="flow-in">
              {sources.map(([title, copy]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  {copy}
                </li>
              ))}
            </ul>
            <div className="flow-join" aria-hidden="true" />
            <div className="flow-out">
              <strong>Un solo sistema</strong>
              <ul>
                {results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            </div>
            <figcaption>Ejemplo ilustrativo de una automatización.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Problemas que resolvemos</h2>
          <DefinitionRows items={problems} />
        </div>
      </section>

      <section className="section section-red">
        <div className="container">
          <h2>Cómo trabajamos</h2>
          <Steps items={steps} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Formas de contratar</h2>
          <ul className="services">
            {modes.map((mode) => (
              <li key={mode.title}>
                <h3>{mode.title}</h3>
                <p>{mode.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-line">
        <div className="container">
          <h2>Preguntas frecuentes</h2>
          <DefinitionRows items={questions} />
        </div>
      </section>

      <ContactSection
        title="Parte con un solo proceso"
        copy="Cuéntanos cuál te quita más tiempo. Te diremos qué simplificaríamos y si vale la pena automatizarlo."
        links={contact.empresas}
        emailLabel="Pedir una cotización"
      />
    </>
  );
}
