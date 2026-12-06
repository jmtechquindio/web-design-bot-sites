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

export const SITE_LAYOUT: string = "bento_grid";
export const SITE_LOGO: string = "";
export const SECTIONS: SectionData[] = [
  {
    "id": "efa58b8f",
    "type": "header",
    "title": "Café Quindío Especial",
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
    "id": "5a4f2e76",
    "type": "hero",
    "title": "Café Quindío Especial: impulsa tu presencia en Cafetería de especialidad",
    "subtitle": "Natural y cercano · Enfocado en vender productos",
    "body": "Diseñamos experiencias claras para Amantes del café y turistas con foco en resultados.",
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
    "id": "742e03ea",
    "type": "servicios",
    "title": "Nuestros servicios",
    "subtitle": "Capacidades clave adaptadas a Cafetería de especialidad",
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
    "id": "97624411",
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
    "id": "1b7832d3",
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
    "id": "14a77f84",
    "type": "estadisticas",
    "title": "Resultados que respaldan nuestro trabajo",
    "subtitle": "Indicadores clave de desempeño",
    "body": "",
    "cta_label": "",
    "cta_href": "#contacto",
    "background_mode": "secondary",
    "layout_variant": "grid",
    "visible": true,
    "padding_y": 64,
    "margin_y": 0,
    "items": [
      {
        "title": "+120",
        "description": "Proyectos entregados con éxito"
      },
      {
        "title": "98%",
        "description": "Satisfacción de clientes"
      },
      {
        "title": "< 1.2s",
        "description": "Tiempo promedio de carga"
      }
    ]
  },
  {
    "id": "a0610b8a",
    "type": "contacto",
    "title": "Contacto",
    "subtitle": "Estamos disponibles para responder tus consultas",
    "body": "Escríbenos a contacto@caféquindíoespecial.com o completa el formulario.",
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
    "id": "b7f15161",
    "type": "galeria",
    "title": "Galería visual",
    "subtitle": "Muestras recientes de nuestro entorno y trabajo",
    "body": "",
    "cta_label": "",
    "cta_href": "#contacto",
    "background_mode": "surface",
    "layout_variant": "grid",
    "visible": true,
    "padding_y": 64,
    "margin_y": 0,
    "items": [
      {
        "title": "Vista principal",
        "description": "Composición limpia y balanceada"
      },
      {
        "title": "Detalle de interfaz",
        "description": "Microinteracciones y tipografía legible"
      },
      {
        "title": "Experiencia móvil",
        "description": "Adaptación fluida a pantallas pequeñas"
      }
    ]
  },
  {
    "id": "feb53fd1",
    "type": "footer",
    "title": "Café Quindío Especial",
    "subtitle": "© 2026 Café Quindío Especial. Todos los derechos reservados.",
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
