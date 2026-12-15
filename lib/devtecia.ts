import type { Locale } from "./content";

// Devtecia es la empresa de Alejandro: software a la medida. Todo enlace hacia Devtecia sale de aquí
// con UTM (utm_source=alejoxcode y utm_campaign = el lugar del sitio), así Devtecia ve en su
// formulario y en su analítica cuántos clientes llegan desde alejoxcode.com y desde qué sección.

const BASE = "https://devtecia.com";

export type DevteciaPlacement =
  | "nav"
  | "hero"
  | "home-section"
  | "projects"
  | "about"
  | "contact"
  | "footer"
  | "plugins"
  | "stream-gamepad"
  | "ac-multichat";

/** Enlace a Devtecia. `page: "contact"` lleva directo al formulario «Hablemos». */
export function devteciaUrl(locale: Locale, placement: DevteciaPlacement, page: "home" | "contact" = "contact") {
  const path = `${locale === "en" ? "/en" : ""}${page === "contact" ? "/hablemos" : ""}` || "/";
  const params = new URLSearchParams({ utm_source: "alejoxcode", utm_medium: "referral", utm_campaign: placement });
  // `a=medida` preselecciona «software a la medida» en el formulario de Devtecia.
  if (page === "contact") params.set("a", "medida");
  return `${BASE}${path}?${params}`;
}

export const devtecia = {
  es: {
    nav: "Software a la medida",
    heroBadge: "Fundador de Devtecia",
    heroCta: "Software para tu empresa",
    eyebrow: "Mi empresa · Devtecia",
    title: ["Software a la medida", "de tu operación."],
    lead: "Tu negocio no funciona como una plantilla. Con Devtecia, mi estudio de software, diseñamos y construimos el sistema que conecta tus procesos y se adapta a tu forma de trabajar.",
    cta: "Hablemos de tu proyecto",
    secondary: "Conoce Devtecia",
    services: [
      { name: "Software a medida", text: "Sistemas de gestión, plataformas web y ecommerce definidos alrededor de tus procesos, usuarios y prioridades." },
      { name: "Integraciones, automatización e IA", text: "Conectamos tus herramientas y aplicamos IA a tareas concretas, como bots que leen recibos y los convierten en datos." },
      { name: "UX/UI y estrategia de producto", text: "Convertimos la necesidad en recorridos, interfaces y una hoja de ruta antes de construir." },
    ],
    pains: ["¿Todo vive en Excel?", "¿Repites tareas cada día?", "¿El software te obliga a adaptarte?"],
    casesTitle: "Ya lo hicimos para otros negocios",
    cases: [
      { name: "Ventex", text: "Plataforma de gestión: punto de venta, inventario, agenda e indicadores.", image: "/img/devtecia/ventex-dashboard.webp", alt: "Dashboard de Ventex con indicadores y gráfico de actividad", href: "https://ventex.app" },
      { name: "ENSAMA", text: "Tienda en línea de muebles con catálogo por categorías, carrito y checkout.", image: "/img/devtecia/ensama-store.webp", alt: "Tienda ENSAMA con categorías de muebles y productos destacados", href: "https://www.ensama.store/" },
    ],
    steps: ["Entendemos", "Diseñamos", "Construimos", "Evolucionamos"],
    note: "No necesitas llegar con una solución: empecemos por entender el problema.",
    // Bloques compactos para el resto del sitio
    bannerEyebrow: "¿Tienes un negocio?",
    bannerTitle: "Además de plugins, construyo software a la medida para empresas.",
    bannerText: "Con Devtecia, mi estudio de software, creamos sistemas de gestión, plataformas web, integraciones e IA alrededor de tu operación.",
    madeWith: "Hecho con Devtecia",
    aboutFact: { label: "Mi empresa", value: "Devtecia · Software a la medida" },
    contactTitle: "¿Un proyecto para tu empresa?",
    contactText: "Cuéntale a Devtecia qué necesitas resolver y recibe una propuesta clara.",
    footer: "Software a la medida para tu empresa con Devtecia",
  },
  en: {
    nav: "Custom software",
    heroBadge: "Founder of Devtecia",
    heroCta: "Software for your business",
    eyebrow: "My company · Devtecia",
    title: ["Software built around", "how you operate."],
    lead: "Your business does not run on a template. With Devtecia, my software studio, we design and build the system that connects your processes and fits the way you work.",
    cta: "Let’s talk about your project",
    secondary: "Visit Devtecia",
    services: [
      { name: "Custom software", text: "Management systems, web platforms and ecommerce shaped around your processes, users and priorities." },
      { name: "Integrations, automation and AI", text: "We connect your tools and bring AI into specific tasks, like bots that read receipts and turn them into data." },
      { name: "UX/UI and product strategy", text: "We turn the need into user journeys, interfaces and a roadmap before building." },
    ],
    pains: ["Does everything live in Excel?", "Repeating the same tasks every day?", "Does your software make you adapt to it?"],
    casesTitle: "We have already done it for other businesses",
    cases: [
      { name: "Ventex", text: "Management platform: point of sale, inventory, scheduling and metrics.", image: "/img/devtecia/ventex-dashboard.webp", alt: "Ventex dashboard with metrics and an activity chart", href: "https://ventex.app" },
      { name: "ENSAMA", text: "Online furniture store with a category catalog, cart and checkout.", image: "/img/devtecia/ensama-store.webp", alt: "ENSAMA store with furniture categories and featured products", href: "https://www.ensama.store/" },
    ],
    steps: ["We understand", "We design", "We build", "We evolve"],
    note: "You do not need to arrive with a solution: let’s start by understanding the problem.",
    bannerEyebrow: "Do you run a business?",
    bannerTitle: "Besides plugins, I build custom software for companies.",
    bannerText: "With Devtecia, my software studio, we create management systems, web platforms, integrations and AI around how you operate.",
    madeWith: "Built with Devtecia",
    aboutFact: { label: "My company", value: "Devtecia · Custom software" },
    contactTitle: "A project for your business?",
    contactText: "Tell Devtecia what you need to solve and get a clear proposal.",
    footer: "Custom software for your business with Devtecia",
  },
} satisfies Record<Locale, unknown>;

/** Proyectos hechos con Devtecia (llevan el sello en la sección de proyectos). */
export const DEVTECIA_PROJECTS = new Set(["Ventex", "ENSAMA", "Devtecia"]);
