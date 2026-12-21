import {
  ContactButtons,
  ContactSection,
  DefinitionRows,
  Steps,
} from "@/components/Sections";
import { contact, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/sector-publico",
  title: "Software para el sector público | KappaDox SpA",
  description:
    "Plataformas web, integraciones, automatización, IA y soporte para instituciones públicas en Chile. KappaDox SpA es proveedor hábil en Mercado Público.",
});

const supplier = [
  ["Razón social", site.legalName],
  ["RUT", site.rut],
  ["Mercado Público", "Proveedor hábil"],
  ["Giro", `${site.activity} (${site.activityCode})`],
  ["Tamaño", "Microempresa"],
  ["Facturación", "Factura electrónica afecta a IVA"],
  ["Domicilio", site.address],
];

const services = [
  {
    title: "Plataformas web a medida",
    copy: "Solicitudes, inscripciones, evaluaciones, inventarios, agendas y formularios en línea, con seguimiento de cada caso.",
    deliverable: "Plataforma operativa, código fuente, documentación técnica y manual de usuario",
  },
  {
    title: "Integraciones y automatización",
    copy: "Conexión entre sistemas existentes, carga y migración de datos, y automatización de planillas, correos y reportes.",
    deliverable: "Automatización en funcionamiento, documentación y bitácora de ejecución",
  },
  {
    title: "Inteligencia artificial aplicada",
    copy: "Asistentes que responden sobre reglamentos, bases y manuales, y extracción de datos desde documentos. Parte con un piloto.",
    deliverable: "Asistente o flujo operativo, informe de resultados del piloto y guía de uso",
  },
  {
    title: "Nube y monitoreo",
    copy: "Despliegue de aplicaciones, contenedores, respaldos, alertas y registro de eventos, con traspaso al equipo TI.",
    deliverable: "Ambiente configurado, procedimientos de operación y paneles de monitoreo",
  },
  {
    title: "Datos e informes de gestión",
    copy: "Consolidación de datos dispersos en Excel, bases de datos y sistemas para informes descargables y tableros.",
    deliverable: "Tablero o informes automáticos y diccionario de datos",
  },
  {
    title: "Soporte y mantención",
    copy: "Corrección de errores, mejoras y soporte a sistemas propios o de terceros, por bolsa mensual de horas o por evento.",
    deliverable: "Informe mensual de atenciones y cambios realizados",
  },
];

const channels = [
  {
    title: "Compra Ágil",
    copy: "La institución publica su requerimiento en Mercado Público y nosotros cotizamos ahí, con alcance, plazo y precio.",
  },
  {
    title: "Licitación",
    copy: "Revisamos las bases y ofertamos cuando podemos cumplir con todo lo que piden, incluidos los anexos y las garantías.",
  },
  {
    title: "Consulta previa",
    copy: "Si aún están definiendo el requerimiento, podemos explicar alternativas técnicas y qué información conviene incluir en él.",
  },
];

const steps = [
  {
    title: "Levantamiento",
    copy: "Reunión con la contraparte técnica para confirmar alcance, usuarios, datos y plazos.",
  },
  {
    title: "Plan de trabajo",
    copy: "Hitos, entregables y criterios de aceptación por escrito.",
  },
  {
    title: "Desarrollo",
    copy: "Avances revisables cada una o dos semanas en un ambiente de prueba.",
  },
  {
    title: "Entrega",
    copy: "Puesta en producción, capacitación, manuales y código.",
  },
  {
    title: "Garantía",
    copy: "Corrección sin costo de los errores atribuibles a KappaDox durante el período acordado.",
  },
];

const terms = [
  {
    title: "Propiedad del código",
    copy: "El código desarrollado a medida y su documentación se entregan a la institución.",
  },
  {
    title: "Datos personales",
    copy: "Confidencialidad y resguardo de los datos conforme a la normativa chilena de protección de datos personales.",
  },
  {
    title: "Cobertura",
    copy: "Trabajo remoto en todo Chile y presencial en la Región Metropolitana. Las visitas a regiones se acuerdan en cada compra.",
  },
  {
    title: "Pago",
    copy: "Factura electrónica y transferencia contra recepción conforme.",
  },
];

export default function SectorPublico() {
  return (
    <>
      <section className="page-hero page-hero-publico">
        <div className="container split">
          <div>
            <h1>Software para instituciones públicas, con el código en sus manos</h1>
            <p className="lead">
              Desarrollamos plataformas, integraciones e informes para
              organismos del Estado. Cada proyecto termina con documentación,
              capacitación y traspaso al equipo de la institución.
            </p>
            <ContactButtons links={contact.publico} />
          </div>
          <div className="sheet">
            <h2>Ficha del proveedor</h2>
            <dl>
              {supplier.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Servicios y entregables</h2>
          <ul className="services">
            {services.map((service) => (
              <li key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <p className="deliverable">
                  <strong>Se entrega</strong>
                  {service.deliverable}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <h2>Cómo contratarnos</h2>
          <DefinitionRows items={channels} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Etapas de un proyecto</h2>
          <Steps items={steps} />
        </div>
      </section>

      <section className="section section-line">
        <div className="container">
          <h2>Condiciones generales</h2>
          <DefinitionRows items={terms} />
        </div>
      </section>

      <ContactSection
        title="Envíenos su requerimiento"
        copy="Si la compra ya está publicada, incluya el ID de Mercado Público. También podemos enviar la ficha de servicios en PDF."
        links={contact.publico}
      />
    </>
  );
}
