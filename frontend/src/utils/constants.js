// URLs
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_KEY;

// Preguntas del Diagnóstico
export const PREGUNTAS_DIAGNOSTICO = [
  {
    id: 1,
    texto: "¿Cuenta con una política de tratamiento de datos personales?",
    peso: 0,
    contextual: true,
    critica: true,
    ayuda: "Una política de datos es el documento que explica cómo tu empresa recopila, usa y protege los datos personales."
  },
  {
    id: 2,
    texto: "¿La política está documentada y publicada en medio de fácil acceso?",
    peso: 10,
    contextual: false,
    critica: false,
    ayuda: "La política debe estar disponible para que cualquier persona pueda acceder fácilmente, por ejemplo en tu sitio web."
  },
  {
    id: 3,
    texto: "¿Define las finalidades del tratamiento de datos?",
    peso: 10,
    contextual: false,
    critica: false,
    ayuda: "Debes explicar para qué usan los datos: contacto, facturación, marketing, etc."
  },
  {
    id: 4,
    texto: "¿Incluye los derechos de los titulares?",
    peso: 10,
    contextual: false,
    critica: false,
    ayuda: "Debes mencionar derechos como acceso, rectificación, supresión y revocación."
  },
  {
    id: 5,
    texto: "¿Menciona cómo ejercer los derechos de los titulares?",
    peso: 10,
    contextual: false,
    critica: false,
    ayuda: "Indica cómo las personas pueden contactar para ejercer sus derechos (email, teléfono, etc.)."
  },
  {
    id: 6,
    texto: "¿Incorpora evaluaciones de impacto (Privacy Impact Assessments)?",
    peso: 12,
    contextual: false,
    critica: false,
    ayuda: "Son análisis que identifican riesgos de privacidad en tus operaciones de datos."
  },
  {
    id: 7,
    texto: "¿Aplica técnicas de minimización de datos?",
    peso: 12,
    contextual: false,
    critica: false,
    ayuda: "Solo recopilar y conservar los datos necesarios, no más."
  },
  {
    id: 8,
    texto: "¿Configura sus sistemas para recopilar el mínimo de datos por defecto?",
    peso: 12,
    contextual: false,
    critica: false,
    ayuda: "Por defecto, tus formularios y sistemas deben pedir solo datos esenciales."
  },
  {
    id: 9,
    texto: "¿Cuenta con un sistema de administración de riesgos?",
    peso: 16,
    contextual: false,
    critica: false,
    ayuda: "Un sistema que identifique, evalúe y mitigue riesgos de seguridad y privacidad."
  },
  {
    id: 10,
    texto: "¿Cuenta con un oficial de protección de datos personales?",
    peso: 8,
    contextual: false,
    critica: false,
    ayuda: "Una persona responsable de supervisar el cumplimiento de la Ley 1581."
  },
  {
    id: 11,
    texto: "¿Está designado formalmente?",
    peso: 0,
    contextual: true,
    critica: false,
    ayuda: "El oficial debe estar formalmente designado en la empresa.",
    dependeDe: 10
  }
];

// Rangos de cumplimiento
export const RANGOS_CUMPLIMIENTO = {
  CRITICO: { min: 0, max: 25, color: '#DC2626', label: 'CRÍTICO', bg: '#FEE2E2' },
  BAJO: { min: 26, max: 50, color: '#F59E0B', label: 'BAJO', bg: '#FEF3C7' },
  MEDIO: { min: 51, max: 75, color: '#FBBF24', label: 'MEDIO', bg: '#FFFBEB' },
  ALTO: { min: 76, max: 100, color: '#10B981', label: 'ALTO', bg: '#ECFDF5' }
};

// Estados
export const ESTADOS = {
  EN_PROGRESO: 'en_progreso',
  COMPLETADO: 'completado',
  CANCELADO: 'cancelado'
};

// Sectores
export const SECTORES = ['Finanzas', 'Salud', 'Educación', 'Comercio', 'Tecnología', 'Otro'];

// Tamaños
export const TAMAÑOS = ['Pequeña', 'Mediana', 'Grande', 'Corporativa'];