export type AppCategory =
  | 'CRM & Operaciones'
  | 'Automatizaciones & IA'
  | 'Diagnóstico & Herramientas'
  | 'Clientes & Producción';

export interface AppData {
  id: string;
  name: string;
  description: string;
  url: string;
  version: string;
  category: AppCategory;
  screenshot: string;
  stack: string[];
  highlights?: string[];
  crmRelevant?: boolean;
  featured?: boolean;
  status?: 'En vivo' | 'Backend / Privado';
  colorClasses: {
    bg: string;
    hoverBg: string;
    shadow: string;
    hoverShadow: string;
    text: string;
    border: string;
  };
}
