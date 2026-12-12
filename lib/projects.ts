export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  cover: string;
  accent: string;
  detail: string;
  tags: string[];
};

export const categories = [
  "Todos",
  "Identidad visual",
  "Diseño gráfico",
  "Diseño digital",
  "Packaging"
];

export const projects: Project[] = [
  {
    id: "bruma",
    title: "Bruma Vermut",
    category: "Identidad visual",
    year: "2025",
    description: "Una identidad con carácter para una nueva forma de encontrarse.",
    cover: "/images/project-bruma.svg",
    accent: "#b9a56c",
    detail: "Concepto de marca, sistema visual, packaging y aplicaciones para punto de venta. Proyecto de muestra para reemplazar por un trabajo real de FLUG.",
    tags: ["Branding", "Packaging", "Dirección de arte"]
  },
  {
    id: "mas-que-musica",
    title: "Más que música",
    category: "Diseño gráfico",
    year: "2025",
    description: "Sistema gráfico para un festival independiente de cultura y sonido.",
    cover: "/images/project-festival.svg",
    accent: "#ff5a0a",
    detail: "Identidad de campaña, cartel principal, piezas para redes y adaptaciones para comunicación urbana. Proyecto demostrativo.",
    tags: ["Cartelería", "Campaña", "Social media"]
  },
  {
    id: "estudio-norte",
    title: "Estudio Norte",
    category: "Identidad visual",
    year: "2024",
    description: "Una identidad sobria, modular y contemporánea.",
    cover: "/images/project-norte.svg",
    accent: "#d5a52a",
    detail: "Diseño de marca, papelería institucional, sistema tipográfico y aplicaciones. Proyecto demostrativo.",
    tags: ["Branding", "Papelería", "Sistema visual"]
  },
  {
    id: "forma-digital",
    title: "Forma digital",
    category: "Diseño digital",
    year: "2025",
    description: "Un lenguaje visual flexible para experiencias digitales.",
    cover: "/images/project-digital.svg",
    accent: "#d4ff36",
    detail: "Dirección de arte digital, piezas para redes, banners y componentes de comunicación. Proyecto demostrativo.",
    tags: ["Digital", "Dirección de arte", "Contenido"]
  },
  {
    id: "objeto",
    title: "Objeto cotidiano",
    category: "Packaging",
    year: "2024",
    description: "Packaging pensado para destacar desde la forma y el detalle.",
    cover: "/images/project-packaging.svg",
    accent: "#e9a35c",
    detail: "Concepto de packaging, diseño de etiquetas y visualización de producto. Proyecto demostrativo.",
    tags: ["Packaging", "Producto", "Mockup"]
  }
];
