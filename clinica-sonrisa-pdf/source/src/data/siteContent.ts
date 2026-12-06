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
    "id": "6ff8324e",
    "type": "header",
    "title": "Clinica Sonrisa Integral",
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
    "id": "2dfed203",
    "type": "hero",
    "title": "Clinica Sonrisa Integral: impulsa tu presencia en Negocio / Servicios",
    "subtitle": "Soluciones diseñadas a partir de tus requerimientos",
    "body": "Diseñamos experiencias claras para Público general y clientes potenciales con foco en resultados.",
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
    "id": "1d735a2b",
    "type": "servicios",
    "title": "Nuestros servicios",
    "subtitle": "Capacidades clave adaptadas a Negocio / Servicios",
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
    "id": "c7312133",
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
    "id": "3188cfc6",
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
    "id": "ab74bd07",
    "type": "faq",
    "title": "Preguntas frecuentes",
    "subtitle": "Resolvemos tus dudas principales",
    "body": "",
    "cta_label": "",
    "cta_href": "#contacto",
    "background_mode": "surface",
    "layout_variant": "default",
    "visible": true,
    "padding_y": 64,
    "margin_y": 0,
    "items": [
      {
        "title": "¿En cuánto tiempo está listo el sitio?",
        "description": "Entre 1 y 3 semanas según el alcance y contenidos."
      },
      {
        "title": "¿Puedo editar los textos después?",
        "description": "Sí, la estructura modular permite actualizar contenido fácilmente."
      }
    ]
  },
  {
    "id": "afbc25b2",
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
    "id": "53e489c8",
    "type": "contacto",
    "title": "Contacto",
    "subtitle": "Estamos disponibles para responder tus consultas",
    "body": "Escríbenos a contacto@clinicasonrisaintegral.com o completa el formulario.",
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
    "id": "87200eba",
    "type": "footer",
    "title": "Clinica Sonrisa Integral",
    "subtitle": "© 2026 Clinica Sonrisa Integral. Todos los derechos reservados.",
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
