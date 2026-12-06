export interface SectionData {
  id: string;
  type: string;
  title: string;
  subtitle: string;
  body: string;
  cta_label: string;
  cta_href: string;
  background_mode: string;
  layout_variant: string;
  visible?: boolean;
  padding_y: number;
  margin_y?: number;
  items: Array<{ title: string; description: string }>;
}

export const SITE_LAYOUT: string = "landing_page";
export const SITE_LOGO: string = "";
export const SECTIONS: SectionData[] = [
  {
    "id": "8eb9dcf6",
    "type": "header",
    "title": "KirmaTech Demo",
    "subtitle": "Inicio · Servicios · Nosotros · Contacto",
    "body": "",
    "cta_label": "Solicitar demo",
    "cta_href": "#contacto",
    "background_mode": "surface",
    "layout_variant": "default",
    "visible": true,
    "padding_y": 20,
    "margin_y": 0,
    "items": []
  },
  {
    "id": "513f072a",
    "type": "hero",
    "title": "KirmaTech Demo: impulsa tu presencia en Servicios digitales",
    "subtitle": "Soluciones digitales pensadas para tus clientes",
    "body": "Diseñamos experiencias claras para Clientes y empresas interesadas en soluciones modernas con foco en resultados.",
    "cta_label": "Empezar ahora",
    "cta_href": "#contacto",
    "background_mode": "background",
    "layout_variant": "split",
    "visible": true,
    "padding_y": 84,
    "margin_y": 0,
    "items": []
  },
  {
    "id": "d81f59da",
    "type": "servicios",
    "title": "Nuestros servicios",
    "subtitle": "Capacidades clave adaptadas a Servicios digitales",
    "body": "",
    "cta_label": "",
    "cta_href": "#contacto",
    "background_mode": "surface",
    "layout_variant": "cards",
    "visible": true,
    "padding_y": 64,
    "margin_y": 0,
    "items": [
      {
        "title": "Estrategia digital",
        "description": "Diagnóstico y plan de acción orientado a conversión."
      },
      {
        "title": "Implementación ágil",
        "description": "Desarrollo modular, rápido y fácil de mantener."
      },
      {
        "title": "Soporte continuo",
        "description": "Acompañamiento técnico, métricas y mejora constante."
      }
    ]
  },
  {
    "id": "783b1eaf",
    "type": "beneficios",
    "title": "¿Por qué elegirnos?",
    "subtitle": "Ventajas concretas desde el primer día",
    "body": "",
    "cta_label": "",
    "cta_href": "#contacto",
    "background_mode": "background",
    "layout_variant": "grid",
    "visible": true,
    "padding_y": 64,
    "margin_y": 0,
    "items": [
      {
        "title": "Entrega rápida",
        "description": "Procesos claros sin fricciones innecesarias."
      },
      {
        "title": "Diseño responsive",
        "description": "Experiencia consistente en móvil, tablet y escritorio."
      },
      {
        "title": "Enfoque en conversión",
        "description": "Cada sección guía al visitante hacia una acción."
      }
    ]
  },
  {
    "id": "32b1b3a9",
    "type": "testimonios",
    "title": "Lo que dicen nuestros clientes",
    "subtitle": "Experiencias reales trabajando juntos",
    "body": "",
    "cta_label": "",
    "cta_href": "#contacto",
    "background_mode": "surface",
    "layout_variant": "cards",
    "visible": true,
    "padding_y": 64,
    "margin_y": 0,
    "items": [
      {
        "title": "Laura Gómez — Directora Comercial",
        "description": "“Logramos lanzar la nueva web en tiempo récord y duplicar los leads.”"
      },
      {
        "title": "Carlos Méndez — Fundador",
        "description": "“El diseño transmite exactamente la seriedad y cercanía de nuestra marca.”"
      }
    ]
  },
  {
    "id": "6f5f4a62",
    "type": "contacto",
    "title": "Contacto",
    "subtitle": "Estamos disponibles para responder tus consultas",
    "body": "Escríbenos a contacto@kirmatechdemo.com o completa el formulario.",
    "cta_label": "Enviar mensaje",
    "cta_href": "#contacto",
    "background_mode": "surface",
    "layout_variant": "split",
    "visible": true,
    "padding_y": 64,
    "margin_y": 0,
    "items": []
  },
  {
    "id": "c696aecc",
    "type": "footer",
    "title": "KirmaTech Demo",
    "subtitle": "© 2026 KirmaTech Demo. Todos los derechos reservados.",
    "body": "Inicio · Servicios · Privacidad · Términos",
    "cta_label": "",
    "cta_href": "#contacto",
    "background_mode": "secondary",
    "layout_variant": "default",
    "visible": true,
    "padding_y": 36,
    "margin_y": 0,
    "items": []
  }
];
