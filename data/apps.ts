import { AppCategory, AppData } from '../types';

export const APPS: AppData[] = [
  // === CRM & OPERACIONES ===
  {
    id: 'growth-os',
    name: 'Growth OS',
    description:
      'Plataforma operativa ERP/CRM multi-workspace con gestión de leads, proyectos, portal público para clientes, RRHH, contabilidad, bóveda de accesos y 37 funciones serverless.',
    url: 'https://eyeroniq.space',
    version: '3.4.0',
    category: 'CRM & Operaciones',
    screenshot: '/screenshots/growth-os.jpg',
    stack: ['React 19', 'Vite', 'Supabase RLS', 'PostgreSQL', 'Netlify Functions', 'Tailwind CSS'],
    highlights: [
      'CRM completo (crm_contacts, crm_activities, pipelines) con control de acceso por rol (Admin / Cliente / Usuario)',
      'Generación oficial de Scorecards de diagnóstico y Cotizaciones PDF con historial',
      'Integraciones automatizadas con Meta Ads, Google Ads, GA4, Buffer y cron diario de métricas',
      'Portal público de seguimiento de proyectos por token único (/p/:token)'
    ],
    crmRelevant: true,
    featured: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#ec4899',
      hoverBg: '#f472b6',
      shadow: '#db2777',
      hoverShadow: '#ec4899',
      text: 'text-pink-400',
      border: 'border-pink-500'
    }
  },
  {
    id: 'eyeroniq-crm',
    name: 'Eyeroniq CRM',
    description:
      'CRM ligero standalone para captura, seguimiento por etapa (Nuevo, En Contacto, Propuesta, Ganado, Perdido), exportación CSV y gestión rápida de prospectos.',
    url: 'https://eyeroniq-crm.netlify.app',
    version: '1.2.0',
    category: 'CRM & Operaciones',
    screenshot: '/screenshots/eyeroniq-crm.jpg',
    stack: ['React 18', 'TypeScript', 'Netlify Functions', 'Netlify Blobs', 'Tailwind CSS'],
    highlights: [
      'Pipeline comercial con filtros por estado, búsqueda instantánea y acciones directas a WhatsApp',
      'Persistencia serverless sin fricción usando Netlify Functions y Netlify Blobs',
      'Exportación directa de base de leads a CSV'
    ],
    crmRelevant: true,
    featured: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#f43f5e',
      hoverBg: '#fb7185',
      shadow: '#e11d48',
      hoverShadow: '#f43f5e',
      text: 'text-rose-400',
      border: 'border-rose-500'
    }
  },
  {
    id: 'eyecot',
    name: 'Eyecot (Cotizador CPQ)',
    description:
      'Herramienta CPQ de cotización inteligente, notas de servicio, cálculo de anticipos/abonos y exportación instantánea a PDF con asistencia de IA.',
    url: 'https://eyecot.netlify.app/',
    version: '1.3.0',
    category: 'CRM & Operaciones',
    screenshot: '/screenshots/eyecot.jpg',
    stack: ['React', 'TypeScript', 'PDF Export', 'Gemini AI'],
    highlights: [
      'Configurador dinámico de paquetes de servicios, vigencia y datos de contacto',
      'Soporte bilingüe (Español / Inglés) y modo Cotización o Nota',
      'Cálculo automático de totales, anticipos y saldo restante'
    ],
    crmRelevant: true,
    featured: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#f59e0b',
      hoverBg: '#fbbf24',
      shadow: '#d97706',
      hoverShadow: '#f59e0b',
      text: 'text-amber-400',
      border: 'border-amber-500'
    }
  },
  {
    id: 'eyeroniq-ops',
    name: 'Eyeroniq Ops',
    description:
      'Gestor operativo de proyectos, tareas, CRM y RRHH enfocado en la coordinación interna de equipos y entregas.',
    url: 'https://eyeroniqops.netlify.app',
    version: '2.0.1',
    category: 'CRM & Operaciones',
    screenshot: '/screenshots/eyeroniq-ops.jpg',
    stack: ['React', 'Supabase', 'Auth & RBAC', 'Tailwind CSS'],
    highlights: [
      'Control de acceso por usuario para módulos administrativos y de proyectos',
      'Seguimiento de entregables y flujos internos de operación'
    ],
    crmRelevant: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#8b5cf6',
      hoverBg: '#a78bfa',
      shadow: '#7c3aed',
      hoverShadow: '#8b5cf6',
      text: 'text-violet-400',
      border: 'border-violet-500'
    }
  },
  {
    id: 'social-media-wizard',
    name: 'Social Media Wizard',
    description:
      'Panel administrativo y de planificación estratégica para gestionar calendarios de contenido, pilares y canales sociales de múltiples clientes.',
    url: 'https://socialmediawizard.netlify.app/',
    version: '1.4.2',
    category: 'CRM & Operaciones',
    screenshot: '/screenshots/social-media-wizard.jpg',
    stack: ['React', 'Vite', 'Content Planning', 'Tailwind CSS'],
    crmRelevant: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#10b981',
      hoverBg: '#34d399',
      shadow: '#059669',
      hoverShadow: '#10b981',
      text: 'text-emerald-400',
      border: 'border-emerald-500'
    }
  },
  {
    id: 'business-hub-studio',
    name: 'Business Hub Studio',
    description:
      'Centro de control y catálogo interactivo de soluciones digitales y automatización empresarial para prospección B2B.',
    url: 'https://business-hub-studio.netlify.app',
    version: '1.1.0',
    category: 'CRM & Operaciones',
    screenshot: '/screenshots/business-hub-studio.jpg',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    crmRelevant: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#0ea5e9',
      hoverBg: '#38bdf8',
      shadow: '#0284c7',
      hoverShadow: '#0ea5e9',
      text: 'text-sky-400',
      border: 'border-sky-500'
    }
  },

  // === AUTOMATIZACIONES & IA ===
  {
    id: 'iris-sales-agent',
    name: 'Iris · Agente Comercial WhatsApp',
    description:
      'Agente comercial autónomo por WhatsApp corriendo en Raspberry Pi con Evolution API, DeepSeek Flash y MarketSwarm conectado directo al CRM de Growth OS.',
    url: 'https://eyeroniq.space',
    version: '2.0.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/iris-sales-agent.svg',
    stack: ['Node.js', 'Evolution API', 'Docker Compose', 'Raspberry Pi', 'DeepSeek', 'MarketSwarm', 'Supabase'],
    highlights: [
      'Entrevista diagnóstica automática por WhatsApp y evaluación multiagente con MarketSwarm',
      'Cierre determinista: consulta la propuesta vigente del CRM sin dejar que el LLM invente precios',
      'Calcula el anticipo del 50%, emite PDFs oficiales (scorecardPdf / quotePdf) y sincroniza estatus vía webhook'
    ],
    crmRelevant: true,
    featured: true,
    status: 'Backend / Privado',
    colorClasses: {
      bg: '#10b981',
      hoverBg: '#34d399',
      shadow: '#059669',
      hoverShadow: '#10b981',
      text: 'text-emerald-400',
      border: 'border-emerald-500'
    }
  },
  {
    id: 'ai-studio',
    name: 'AI Studio',
    description:
      'Entorno integral de diseño y producción con IA para crear piezas visuales, conceptos de campaña y recursos de marca.',
    url: 'https://eyeaistudio.netlify.app',
    version: '3.2.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/ai-studio.jpg',
    stack: ['React', 'Gemini AI', 'Generative Design', 'Tailwind CSS'],
    status: 'En vivo',
    colorClasses: {
      bg: '#ef4444',
      hoverBg: '#f87171',
      shadow: '#dc2626',
      hoverShadow: '#ef4444',
      text: 'text-red-400',
      border: 'border-red-500'
    }
  },
  {
    id: 'eye-ai-video',
    name: 'Eye AI Video',
    description:
      'Estudio generativo para guiones, escenas, voz y producción automatizada de video corto para campañas y redes.',
    url: 'https://eyeaivideo.netlify.app',
    version: '1.5.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/eye-ai-video.jpg',
    stack: ['React', 'Vite', 'AI Video', 'TTS'],
    status: 'En vivo',
    colorClasses: {
      bg: '#f97316',
      hoverBg: '#fb923c',
      shadow: '#ea580c',
      hoverShadow: '#f97316',
      text: 'text-orange-400',
      border: 'border-orange-500'
    }
  },
  {
    id: 'aivogue',
    name: 'AI Vogue',
    description:
      'Plataforma de dirección creativa y generación de editoriales de moda y lookbooks con modelos de IA.',
    url: 'https://aivogue.netlify.app',
    version: '1.0.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/aivogue.jpg',
    stack: ['React', 'Gemini Image', 'Tailwind CSS'],
    status: 'En vivo',
    colorClasses: {
      bg: '#d946ef',
      hoverBg: '#e879f9',
      shadow: '#c026d3',
      hoverShadow: '#d946ef',
      text: 'text-fuchsia-400',
      border: 'border-fuchsia-500'
    }
  },
  {
    id: 'lich-ai',
    name: 'Lich AI',
    description:
      'Aplicación creativa con flujos generativos de IA para exploración visual y diseño asistido.',
    url: 'https://lich-ai.netlify.app',
    version: '1.0.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/lich-ai.jpg',
    stack: ['React', 'Vite', 'Generative AI'],
    status: 'En vivo',
    colorClasses: {
      bg: '#8b5cf6',
      hoverBg: '#a78bfa',
      shadow: '#7c3aed',
      hoverShadow: '#8b5cf6',
      text: 'text-violet-400',
      border: 'border-violet-500'
    }
  },
  {
    id: 'aurum-estudio-reels',
    name: 'Aurum Estudio Reels',
    description:
      'Estudio interactivo de ganchos, guiones y estructura de reels diseñado para campañas de clínica dental.',
    url: 'https://aurum-estudio-reels.netlify.app',
    version: '1.0.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/aurum-estudio-reels.jpg',
    stack: ['React', 'Vite', 'Content Automation'],
    status: 'En vivo',
    colorClasses: {
      bg: '#eab308',
      hoverBg: '#facc15',
      shadow: '#ca8a04',
      hoverShadow: '#eab308',
      text: 'text-yellow-400',
      border: 'border-yellow-500'
    }
  },
  {
    id: 'story-series',
    name: 'Story Series',
    description:
      'Generador con Gemini de secuencias de historias narrativas visuales para Instagram y canales sociales.',
    url: 'https://deft-klepon-85d2c6.netlify.app',
    version: '1.0.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/story-series.jpg',
    stack: ['React', 'Gemini AI', 'Tailwind CSS'],
    status: 'En vivo',
    colorClasses: {
      bg: '#6366f1',
      hoverBg: '#818cf8',
      shadow: '#4f46e5',
      hoverShadow: '#6366f1',
      text: 'text-indigo-400',
      border: 'border-indigo-500'
    }
  },
  {
    id: 'post-series',
    name: 'Post Series',
    description:
      'Generación de series de publicaciones coherentes y temáticas por industria para calendarios de contenido.',
    url: 'https://flourishing-sfogliatella-18bb7f.netlify.app',
    version: '1.0.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/post-series.jpg',
    stack: ['React', 'Gemini AI', 'Tailwind CSS'],
    status: 'En vivo',
    colorClasses: {
      bg: '#3b82f6',
      hoverBg: '#60a5fa',
      shadow: '#2563eb',
      hoverShadow: '#3b82f6',
      text: 'text-blue-400',
      border: 'border-blue-500'
    }
  },

  // === DIAGNÓSTICO & HERRAMIENTAS ===
  {
    id: 'search-matrix',
    name: 'Search Matrix',
    description:
      'Matriz de búsqueda avanzada e inteligencia competitiva para analizar competidores, posicionamiento y mercado.',
    url: 'https://searchmatrix.netlify.app',
    version: '2.1.0',
    category: 'Diagnóstico & Herramientas',
    screenshot: '/screenshots/search-matrix.jpg',
    stack: ['React', 'Market Intelligence', 'Tailwind CSS'],
    crmRelevant: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#06b6d4',
      hoverBg: '#22d3ee',
      shadow: '#0891b2',
      hoverShadow: '#06b6d4',
      text: 'text-cyan-400',
      border: 'border-cyan-500'
    }
  },
  {
    id: 'brand-status',
    name: 'Brand Status',
    description:
      'Marco de diagnóstico avanzado para evaluar consistencia de marca, salud digital y oportunidades de mejora.',
    url: 'https://brandstatus.netlify.app',
    version: '1.0.5',
    category: 'Diagnóstico & Herramientas',
    screenshot: '/screenshots/brand-status.jpg',
    stack: ['React', 'Diagnostics', 'Tailwind CSS'],
    crmRelevant: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#f97316',
      hoverBg: '#fb923c',
      shadow: '#ea580c',
      hoverShadow: '#f97316',
      text: 'text-orange-400',
      border: 'border-orange-500'
    }
  },
  {
    id: 'survey-eyeroniq',
    name: 'Survey Eyeroniq',
    description:
      'Sistema de validación de marcas, encuestas y captura estructurada de feedback de clientes y prospectos.',
    url: 'https://surveyeroniq.netlify.app',
    version: '1.0.0',
    category: 'Diagnóstico & Herramientas',
    screenshot: '/screenshots/survey-eyeroniq.jpg',
    stack: ['React', 'Forms', 'Supabase'],
    crmRelevant: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#84cc16',
      hoverBg: '#a3e635',
      shadow: '#65a30d',
      hoverShadow: '#84cc16',
      text: 'text-lime-400',
      border: 'border-lime-500'
    }
  },
  {
    id: 'omnipdf',
    name: 'OmniPDF Eyeroniq',
    description:
      'Suite completa de herramientas PDF en navegador para unir, dividir, comprimir y transformar documentos comerciales.',
    url: 'https://omnipdf-eyeroniq.netlify.app',
    version: '1.2.0',
    category: 'Diagnóstico & Herramientas',
    screenshot: '/screenshots/omnipdf.jpg',
    stack: ['React', 'TypeScript', 'PDF-lib', 'Client-side'],
    crmRelevant: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#ef4444',
      hoverBg: '#f87171',
      shadow: '#dc2626',
      hoverShadow: '#ef4444',
      text: 'text-red-400',
      border: 'border-red-500'
    }
  },
  {
    id: 'folio-pdf-editor',
    name: 'Folio PDF Editor',
    description:
      'Editor visual de documentos PDF para ajustar propuestas, anotar archivos y preparar entregables de clientes.',
    url: 'https://folio-pdf-editor-eyeroniq.netlify.app',
    version: '1.0.0',
    category: 'Diagnóstico & Herramientas',
    screenshot: '/screenshots/folio-pdf-editor.jpg',
    stack: ['React', 'PDF.js', 'Canvas', 'Tailwind CSS'],
    crmRelevant: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#6366f1',
      hoverBg: '#818cf8',
      shadow: '#4f46e5',
      hoverShadow: '#6366f1',
      text: 'text-indigo-400',
      border: 'border-indigo-500'
    }
  },
  {
    id: 'eyeroniq-cleaner',
    name: 'Eyeroniq Metadata Cleaner',
    description:
      'Utilidad de privacidad para limpiar metadatos EXIF y propiedades ocultas en archivos e imágenes antes de publicarlos.',
    url: 'https://eyeroniqcleaner.netlify.app',
    version: '1.0.0',
    category: 'Diagnóstico & Herramientas',
    screenshot: '/screenshots/eyeroniq-cleaner.jpg',
    stack: ['React', 'Privacy Tools', 'Browser API'],
    status: 'En vivo',
    colorClasses: {
      bg: '#14b8a6',
      hoverBg: '#2dd4bf',
      shadow: '#0d9488',
      hoverShadow: '#14b8a6',
      text: 'text-teal-400',
      border: 'border-teal-500'
    }
  },
  {
    id: 'gasmx',
    name: 'GasMX Tracker',
    description:
      'Rastreador interactivo de estaciones y precios de combustible en México con visualización geoespacial.',
    url: 'https://gasmx.netlify.app',
    version: '1.1.0',
    category: 'Diagnóstico & Herramientas',
    screenshot: '/screenshots/gasmx.jpg',
    stack: ['React', 'Maps', 'Open Data MX', 'Tailwind CSS'],
    status: 'En vivo',
    colorClasses: {
      bg: '#22c55e',
      hoverBg: '#4ade80',
      shadow: '#16a34a',
      hoverShadow: '#22c55e',
      text: 'text-green-400',
      border: 'border-green-500'
    }
  },

  // === CLIENTES & PRODUCCIÓN ===
  {
    id: 'eyeroniq-web',
    name: 'Eyeroniq Web v3',
    description:
      'Sitio corporativo principal de Eyeroniq: Growth, AI & Product Studio con enfoque en sistemas que escalan empresas.',
    url: 'https://eyeroniq.com',
    version: '3.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/eyeroniq-web.jpg',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    featured: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#ec4899',
      hoverBg: '#f472b6',
      shadow: '#db2777',
      hoverShadow: '#ec4899',
      text: 'text-pink-400',
      border: 'border-pink-500'
    }
  },
  {
    id: 'galldent',
    name: 'Galldent',
    description:
      'Plataforma web comercial para clínica dental en producción con enfoque en conversión de citas y servicios.',
    url: 'https://galldent.com',
    version: '2.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/galldent.jpg',
    stack: ['React', 'Netlify', 'Conversion UX'],
    status: 'En vivo',
    colorClasses: {
      bg: '#0ea5e9',
      hoverBg: '#38bdf8',
      shadow: '#0284c7',
      hoverShadow: '#0ea5e9',
      text: 'text-sky-400',
      border: 'border-sky-500'
    }
  },
  {
    id: 'spa-bodyperfect',
    name: 'Spa BodyPerfect',
    description:
      'Sitio web comercial para clínica estética y spa con catálogo de tratamientos y agenda directa.',
    url: 'https://spa-bodyperfect.com',
    version: '1.2.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/spa-bodyperfect.jpg',
    stack: ['React', 'Netlify', 'Tailwind CSS'],
    status: 'En vivo',
    colorClasses: {
      bg: '#a855f7',
      hoverBg: '#c084fc',
      shadow: '#9333ea',
      hoverShadow: '#a855f7',
      text: 'text-purple-400',
      border: 'border-purple-500'
    }
  },
  {
    id: 'ohlib',
    name: 'Ohlib',
    description:
      'Plataforma web comercial en producción con identidad visual a medida y arquitectura rápida en Netlify.',
    url: 'https://ohlib.com.mx',
    version: '2.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/ohlib.jpg',
    stack: ['React', 'Vite', 'Netlify'],
    status: 'En vivo',
    colorClasses: {
      bg: '#10b981',
      hoverBg: '#34d399',
      shadow: '#059669',
      hoverShadow: '#10b981',
      text: 'text-emerald-400',
      border: 'border-emerald-500'
    }
  },
  {
    id: '7r-design',
    name: '7R Design · Red Moon',
    description:
      'Experiencia digital interactiva de alto impacto visual para estudio de arquitectura y desarrollo 7R Design.',
    url: 'https://7r.design',
    version: '2.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/7r-design.jpg',
    stack: ['React', '3D / Motion', 'Netlify'],
    featured: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#ef4444',
      hoverBg: '#f87171',
      shadow: '#dc2626',
      hoverShadow: '#ef4444',
      text: 'text-red-400',
      border: 'border-red-500'
    }
  },
  {
    id: 'cryptopeso',
    name: 'CryptoPeso (CPMX)',
    description:
      'Ecosistema fintech web de pagos digitales en México con integración de wallet Web3 en navegador (Polygon).',
    url: 'https://cpmxweb.netlify.app',
    version: '1.4.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/cryptopeso.jpg',
    stack: ['React', 'Polygon', 'WebAuthn', 'Netlify'],
    featured: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#22c55e',
      hoverBg: '#4ade80',
      shadow: '#16a34a',
      hoverShadow: '#22c55e',
      text: 'text-green-400',
      border: 'border-green-500'
    }
  },
  {
    id: 'aurum-clinica-dental',
    name: 'Aurum Clínica Dental',
    description:
      'Sitio web de alta conversión para clínica odontológica con enfoque en alineadores y estética dental.',
    url: 'https://aurum-clinica-dental-web.netlify.app',
    version: '1.1.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/aurum-clinica-dental.jpg',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    status: 'En vivo',
    colorClasses: {
      bg: '#f59e0b',
      hoverBg: '#fbbf24',
      shadow: '#d97706',
      hoverShadow: '#f59e0b',
      text: 'text-amber-400',
      border: 'border-amber-500'
    }
  },
  {
    id: 'comin-jewelry',
    name: 'Comin Jewelry',
    description:
      'Experiencia digital y ecosistema web para marca de joyería Comin (catálogo, sorteos y visualizador).',
    url: 'https://cominjewelry.netlify.app',
    version: '1.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/comin-jewelry.jpg',
    stack: ['React', 'E-commerce UX', 'Netlify'],
    status: 'En vivo',
    colorClasses: {
      bg: '#eab308',
      hoverBg: '#facc15',
      shadow: '#ca8a04',
      hoverShadow: '#eab308',
      text: 'text-yellow-400',
      border: 'border-yellow-500'
    }
  },
  {
    id: 'rotary-ticket',
    name: 'Rotary Ticket Puebla',
    description:
      'Sistema web de registro, gestión de asistentes y boletos digitales para eventos de Club Rotario Puebla.',
    url: 'https://rotaryticket.netlify.app',
    version: '1.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/rotary-ticket.jpg',
    stack: ['React', 'Ticketing', 'QR / Registro'],
    crmRelevant: true,
    status: 'En vivo',
    colorClasses: {
      bg: '#3b82f6',
      hoverBg: '#60a5fa',
      shadow: '#2563eb',
      hoverShadow: '#3b82f6',
      text: 'text-blue-400',
      border: 'border-blue-500'
    }
  },
  {
    id: 'mievento',
    name: 'MiEvento · Invitaciones',
    description:
      'Plataforma de creación y administración de invitaciones digitales interactivas con acceso creador y gestión global.',
    url: 'https://soft-twilight-630ef9.netlify.app',
    version: '1.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/mievento.jpg',
    stack: ['React', 'Netlify', 'Tailwind CSS'],
    status: 'En vivo',
    colorClasses: {
      bg: '#6366f1',
      hoverBg: '#818cf8',
      shadow: '#4f46e5',
      hoverShadow: '#6366f1',
      text: 'text-indigo-400',
      border: 'border-indigo-500'
    }
  },
  {
    id: 'gestoria-prisma',
    name: 'Gestoría Prisma',
    description:
      'Sitio corporativo para despacho de trámites y gestoría empresarial con captación de prospectos.',
    url: 'https://gestoriaprisma.netlify.app',
    version: '1.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/gestoria-prisma.jpg',
    stack: ['React', 'Vite', 'Netlify'],
    status: 'En vivo',
    colorClasses: {
      bg: '#06b6d4',
      hoverBg: '#22d3ee',
      shadow: '#0891b2',
      hoverShadow: '#06b6d4',
      text: 'text-cyan-400',
      border: 'border-cyan-500'
    }
  },
  {
    id: 'nibara',
    name: 'Nibara',
    description:
      'Plataforma web principal del ecosistema Nibara (academia, modelos y presencia digital).',
    url: 'https://nibara.netlify.app',
    version: '1.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/nibara.jpg',
    stack: ['React', 'Vite', 'Netlify'],
    status: 'En vivo',
    colorClasses: {
      bg: '#ec4899',
      hoverBg: '#f472b6',
      shadow: '#db2777',
      hoverShadow: '#ec4899',
      text: 'text-pink-400',
      border: 'border-pink-500'
    }
  },
  {
    id: 'honeysmx',
    name: 'Honeys MX',
    description:
      'Sitio comercial y catálogo digital para la marca Honeys MX desplegado con flujo continuo en Netlify.',
    url: 'https://honeysmx.netlify.app',
    version: '1.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/honeysmx.jpg',
    stack: ['React', 'GitHub CI', 'Netlify'],
    status: 'En vivo',
    colorClasses: {
      bg: '#f59e0b',
      hoverBg: '#fbbf24',
      shadow: '#d97706',
      hoverShadow: '#f59e0b',
      text: 'text-amber-400',
      border: 'border-amber-500'
    }
  }
];

export const CATEGORIES: AppCategory[] = [
  'CRM & Operaciones',
  'Automatizaciones & IA',
  'Diagnóstico & Herramientas',
  'Clientes & Producción'
];
