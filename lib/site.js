export const site = {
  url: "https://kappadox.com",
  name: "KappaDox",
  legalName: "KappaDox SpA",
  rut: "78.563.286-9",
  activity: "Consultoría informática y desarrollo de software",
  activityCode: "620200",
  address: "Los Militares 5620, Of. 905, Las Condes, Santiago",
  email: "contacto@kappadox.com",
  phone: "+56 9 6535 1547",
  phoneDigits: "56965351547",
};

export const whatsappUrl = (text) =>
  `https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(text)}`;

export const emailUrl = (subject, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const contact = {
  general: {
    whatsapp: whatsappUrl("Hola KappaDox, quiero conversar sobre un proyecto."),
    email: emailUrl("Consulta desde kappadox.com"),
  },
  publico: {
    whatsapp: whatsappUrl("Hola KappaDox, escribo desde una institución pública."),
    email: emailUrl(
      "Consulta de institución pública",
      "Institución:\nID de la compra en Mercado Público (si ya existe):\nQué necesitan resolver:\nPlazo estimado:\n"
    ),
  },
  empresas: {
    whatsapp: whatsappUrl("Hola KappaDox, quiero cotizar un proyecto para mi empresa."),
    email: emailUrl(
      "Cotización para mi empresa",
      "Empresa:\nQué tarea o proceso quieren mejorar:\nSistemas o planillas que usan hoy:\nPlazo estimado:\n"
    ),
  },
};

export function pageMetadata({ path, title, description }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "es_CL",
      type: "website",
    },
    twitter: { card: "summary", title, description },
  };
}
