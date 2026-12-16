export type AppCategory =
  | 'CRM & Operaciones'
  | 'Automatizaciones & IA'
  | 'Diagnóstico & Herramientas'
  | 'Clientes & Producción';

export interface AppScreenshot {
  src: string;
  caption: string;
}

export interface AppData {
  id: string;
  name: string;
  description: string;
  url: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  version: string;
  category: AppCategory;
  screenshot: string;
  gallery?: AppScreenshot[];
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
