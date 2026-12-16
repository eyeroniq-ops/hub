import { AppCategory, AppData } from '../types';

export const APPS: AppData[] = [
  // === CRM & OPERACIONES ===
  {
    id: 'growth-os',
    name: 'Growth OS',
    description:
      'Plataforma operativa ERP/CRM multi-workspace con demos abiertos sin login en Vista Cliente y Vista Admin: leads, campañas Meta/Google Ads, objetivos, reportes y calendario de contenido.',
    url: 'https://eyeroniq.space/demo/cliente/eyeroniq',
    secondaryUrl: 'https://eyeroniq.space/demo/admin/eyeroniq',
    secondaryLabel: 'ABRIR VISTA ADMIN',
    version: '3.5.0',
    category: 'CRM & Operaciones',
    screenshot: '/screenshots/growth-os.jpg',
    gallery: [
      { src: '/screenshots/gallery/growth-os/demo-overview.jpg', caption: 'Vista Cliente · Resumen y KPIs del Workspace' },
      { src: '/screenshots/gallery/growth-os/admin-plan.jpg', caption: 'Vista Admin · Plan de Crecimiento y Diagnóstico' },
      { src: '/screenshots/gallery/growth-os/admin-overview.jpg', caption: 'Vista Admin · Rendimiento, Calendario y Presupuesto' },
      { src: '/screenshots/gallery/growth-os/admin-crm.jpg', caption: 'Vista Admin · Pipeline CRM Kanban' },
      { src: '/screenshots/gallery/growth-os/tab-crm.jpg', caption: 'Vista Cliente · CRM y Conversaciones' },
      { src: '/screenshots/gallery/growth-os/tab-3.jpg', caption: 'Vista Cliente · Meta Ads y CPA en Vivo' },
      { src: '/screenshots/gallery/growth-os/tab-2.jpg', caption: 'Vista Cliente · Calendario Editorial y Piezas' },
      { src: '/screenshots/gallery/growth-os/tab-objetivos.jpg', caption: 'Vista Cliente · Metas del Periodo' },
      { src: '/screenshots/gallery/growth-os/tab-reportes.jpg', caption: 'Vista Cliente · Reportes Ejecutivos' },
      { src: '/screenshots/growth-os-login.jpg', caption: 'Acceso Multi-Workspace (Supabase Auth + RLS)' }
    ],
    stack: ['React 19', 'Vite', 'Supabase RLS', 'PostgreSQL', 'Netlify Functions', 'Tailwind CSS'],
    highlights: [
      'Demos sin login en Vista Cliente (/demo/cliente/eyeroniq) y Vista Admin (/demo/admin/eyeroniq) con cambio en 1 clic',
      'CRM completo (crm_contacts, crm_activities, pipelines) con control de acceso por rol (Admin / Cliente / Usuario)',
      'Generación oficial de Scorecards de diagnóstico y Cotizaciones PDF con historial',
      'Integraciones automatizadas con Meta Ads, Google Ads, GA4, Buffer y cron diario de métricas'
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
    gallery: [
      { src: '/screenshots/gallery/eyeroniq-crm/pipeline.jpg', caption: 'Pipeline Comercial · Todos los Leads' },
      { src: '/screenshots/gallery/eyeroniq-crm/filtered.jpg', caption: 'Filtro Activo por Etapa del Embudo' },
      { src: '/screenshots/gallery/eyeroniq-crm/new-lead-modal.jpg', caption: 'Alta Rápida de Prospecto · Modal CRM' }
    ],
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
    id: 'eyeroniq-ops',
    name: 'Eyeroniq Ops (Demo Interactivo)',
    description:
      'Versión demo abierta y sin login del ERP/CRM operativo: tablero de métricas, gestión de proyectos, pipeline CRM, expedientes de marca, contabilidad y RRHH/nómina.',
    url: 'https://eyeroniq-ops-demo.netlify.app',
    version: '2.1.0',
    category: 'CRM & Operaciones',
    screenshot: '/screenshots/eyeroniq-ops.jpg',
    gallery: [
      { src: '/screenshots/gallery/eyeroniq-ops/dashboard.jpg', caption: 'Tablero Principal · Proyectos y Tareas' },
      { src: '/screenshots/gallery/eyeroniq-ops/crm.jpg', caption: 'Pipeline CRM · Prospectos y Clientes' },
      { src: '/screenshots/gallery/eyeroniq-ops/projects.jpg', caption: 'Gestión de Proyectos y Estatus' },
      { src: '/screenshots/gallery/eyeroniq-ops/accounting.jpg', caption: 'Contabilidad · Pagos y Cobranza' },
      { src: '/screenshots/gallery/eyeroniq-ops/hr.jpg', caption: 'RRHH · Directorio y Nómina Quincenal' },
      { src: '/screenshots/gallery/eyeroniq-ops/dossiers.jpg', caption: 'Expedientes y Brand Kits de Clientes' }
    ],
    stack: ['React 19', 'React Router v7', 'Vite', 'CRM / ERP', 'Demo Sin Login'],
    highlights: [
      'Acceso directo sin autenticación (Modo Demo Admin con datos interactivos en memoria)',
      'Módulos completos: Tablero, Proyectos, CRM, Expedientes de Marca, Contabilidad y RRHH/Nómina',
      'Soporta altas, cambios de estado en pipeline CRM y navegación completa entre vistas'
    ],
    crmRelevant: true,
    featured: true,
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
    id: 'business-hub-studio',
    name: 'Business Hub Studio',
    description:
      'Centro de control y catálogo interactivo de soluciones digitales y automatización empresarial para prospección B2B.',
    url: 'https://business-hub-studio.netlify.app',
    version: '1.1.0',
    category: 'CRM & Operaciones',
    screenshot: '/screenshots/business-hub-studio.jpg',
    gallery: [
      { src: '/screenshots/gallery/business-hub-studio/01-home.jpg', caption: 'Centro de Aplicaciones y Catálogo Operativo' }
    ],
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
    url: 'https://eyeroniq.space/demo/cliente/eyeroniq',
    version: '2.0.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/iris-sales-agent.svg',
    gallery: [
      { src: '/screenshots/iris-sales-agent.svg', caption: 'Arquitectura End-to-End · Raspberry Pi -> Growth OS' },
      { src: '/screenshots/gallery/iris-sales-agent/whatsapp-flow.svg', caption: 'Flujo Conversacional y Sincronización CRM' }
    ],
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
    id: 'lich-ai',
    name: 'Lich AI',
    description:
      'Auditoría omnisciente e inteligencia artificial para equipos comerciales que transforma conversaciones de ventas en métricas y acciones dentro del CRM.',
    url: 'https://lich-ai.netlify.app',
    version: '1.0.0',
    category: 'Automatizaciones & IA',
    screenshot: '/screenshots/lich-ai.jpg',
    gallery: [
      { src: '/screenshots/gallery/lich-ai/01-home.jpg', caption: 'Portada y Propuesta Lich AI' },
      { src: '/screenshots/gallery/lich-ai/02-mid.jpg', caption: 'Módulos de Auditoría Comercial' },
      { src: '/screenshots/gallery/lich-ai/03-lower.jpg', caption: 'Flujo de Análisis y Métricas' }
    ],
    stack: ['React', 'Vite', 'Generative AI'],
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

  // === DIAGNÓSTICO & HERRAMIENTAS ===
  {
    id: 'brand-status',
    name: 'Brand Status',
    description:
      'Marco de diagnóstico avanzado para evaluar consistencia de marca, salud digital y oportunidades de mejora.',
    url: 'https://brandstatus.netlify.app',
    version: '1.0.5',
    category: 'Diagnóstico & Herramientas',
    screenshot: '/screenshots/brand-status.jpg',
    gallery: [
      { src: '/screenshots/gallery/brand-status/01-home.jpg', caption: 'Panel de Diagnóstico de Marca' },
      { src: '/screenshots/gallery/brand-status/02-mid.jpg', caption: 'Evaluación de Salud Digital' }
    ],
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
    gallery: [
      { src: '/screenshots/gallery/eyeroniq-web/01-home.jpg', caption: 'Hero · Sistemas que Escalan Empresas' },
      { src: '/screenshots/gallery/eyeroniq-web/02-mid.jpg', caption: 'Servicios y Soluciones de IA' },
      { src: '/screenshots/gallery/eyeroniq-web/03-lower.jpg', caption: 'Casos, Proceso y Contacto' }
    ],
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
    gallery: [
      { src: '/screenshots/gallery/galldent/01-home.jpg', caption: 'Portada Clínica Dental Galldent' },
      { src: '/screenshots/gallery/galldent/02-mid.jpg', caption: 'Tratamientos y Especialidades' },
      { src: '/screenshots/gallery/galldent/03-lower.jpg', caption: 'Instalaciones y Agenda de Cita' }
    ],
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
    gallery: [
      { src: '/screenshots/gallery/spa-bodyperfect/01-home.jpg', caption: 'Portada Spa BodyPerfect' },
      { src: '/screenshots/gallery/spa-bodyperfect/02-mid.jpg', caption: 'Catálogo de Tratamientos Estéticos' },
      { src: '/screenshots/gallery/spa-bodyperfect/03-lower.jpg', caption: 'Promociones y Reserva Directa' }
    ],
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
    gallery: [
      { src: '/screenshots/gallery/ohlib/01-home.jpg', caption: 'Portada Ohlib' },
      { src: '/screenshots/gallery/ohlib/02-mid.jpg', caption: 'Sección de Productos y Beneficios' },
      { src: '/screenshots/gallery/ohlib/03-lower.jpg', caption: 'Detalles y Contacto' }
    ],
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
    gallery: [
      { src: '/screenshots/gallery/7r-design/01-home.jpg', caption: 'Experiencia 7R Design · Red Moon' },
      { src: '/screenshots/gallery/7r-design/02-mid.jpg', caption: 'Exploración Visual e Interacción' },
      { src: '/screenshots/gallery/7r-design/03-lower.jpg', caption: 'Detalles del Proyecto' }
    ],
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
    gallery: [
      { src: '/screenshots/gallery/cryptopeso/01-home.jpg', caption: 'CryptoPeso (CPMX) · Pagos Digitales' },
      { src: '/screenshots/gallery/cryptopeso/02-mid.jpg', caption: 'Características y Wallet WebAuthn' },
      { src: '/screenshots/gallery/cryptopeso/03-lower.jpg', caption: 'Comparativa y Roadmap' }
    ],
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
    id: 'rotary-ticket',
    name: 'Rotary Ticket Puebla',
    description:
      'Sistema web de registro, gestión de asistentes y boletos digitales para eventos de Club Rotario Puebla.',
    url: 'https://rotaryticket.netlify.app',
    version: '1.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/rotary-ticket.jpg',
    gallery: [
      { src: '/screenshots/gallery/rotary-ticket/01-home.jpg', caption: 'Registro y Boletos Rotary Puebla' },
      { src: '/screenshots/gallery/rotary-ticket/02-mid.jpg', caption: 'Información del Evento y Accesos' },
      { src: '/screenshots/gallery/rotary-ticket/03-lower.jpg', caption: 'Formulario de Registro' }
    ],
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
    id: 'gestoria-prisma',
    name: 'Gestoría Prisma',
    description:
      'Sitio corporativo para despacho de trámites y gestoría empresarial con captación de prospectos.',
    url: 'https://gestoriaprisma.netlify.app',
    version: '1.0.0',
    category: 'Clientes & Producción',
    screenshot: '/screenshots/gestoria-prisma.jpg',
    gallery: [
      { src: '/screenshots/gallery/gestoria-prisma/01-home.jpg', caption: 'Portada Gestoría Prisma' },
      { src: '/screenshots/gallery/gestoria-prisma/02-mid.jpg', caption: 'Servicios de Trámites Empresariales' },
      { src: '/screenshots/gallery/gestoria-prisma/03-lower.jpg', caption: 'Proceso y Captación de Leads' }
    ],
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
    gallery: [
      { src: '/screenshots/gallery/nibara/01-home.jpg', caption: 'Portada Plataforma Nibara' },
      { src: '/screenshots/gallery/nibara/02-mid.jpg', caption: 'Programas y Ecosistema' },
      { src: '/screenshots/gallery/nibara/03-lower.jpg', caption: 'Sección Informativa y Contacto' }
    ],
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
  }
];

export const CATEGORIES: AppCategory[] = [
  'CRM & Operaciones',
  'Automatizaciones & IA',
  'Diagnóstico & Herramientas',
  'Clientes & Producción'
];
