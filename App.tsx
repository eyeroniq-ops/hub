import React, { useState, useMemo, useEffect } from 'react';
import AppModal from './components/AppModal';
import AppCard from './components/AppCard';
import { AppData, AppCategory } from './types';
import { APPS, CATEGORIES } from './data/apps';

const getInitialCrmMode = (): boolean => {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('mode') === 'crm';
};

const App: React.FC = () => {
  const [selectedApp, setSelectedApp] = useState<AppData | null>(null);
  const [activeCategory, setActiveCategory] = useState<AppCategory | 'All'>('All');
  const [crmOnly, setCrmOnly] = useState<boolean>(getInitialCrmMode);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync URL ?mode=crm without reloading
  useEffect(() => {
    const url = new URL(window.location.href);
    if (crmOnly) {
      url.searchParams.set('mode', 'crm');
    } else {
      url.searchParams.delete('mode');
    }
    window.history.replaceState({}, '', url.toString());
  }, [crmOnly]);

  const categoryCounts = useMemo(() => {
    const base = crmOnly ? APPS.filter((a) => a.crmRelevant) : APPS;
    const counts: Record<string, number> = { All: base.length };
    for (const cat of CATEGORIES) {
      counts[cat] = base.filter((a) => a.category === cat).length;
    }
    return counts;
  }, [crmOnly]);

  const crmTotalCount = useMemo(() => APPS.filter((a) => a.crmRelevant).length, []);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return APPS.filter((app) => {
      if (crmOnly && !app.crmRelevant) return false;
      const matchesCategory = activeCategory === 'All' || app.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        app.name.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q) ||
        app.category.toLowerCase().includes(q) ||
        app.stack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, crmOnly, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#050505] text-white overflow-hidden">
      {/* Background Grid */}
      <div className="fixed inset-0 bg-grid-pattern z-0 pointer-events-none opacity-30" />

      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 border-b border-white/10 bg-[#050505]/90 backdrop-blur-md z-50 sticky top-0">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
          <span className="font-space font-bold text-lg tracking-tight">eyeroniq hub</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Abrir menú"
          className="p-2 text-neutral-400 hover:text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed md:relative inset-y-0 left-0 w-72 bg-[#0a0a0a] border-r border-white/8 transform transition-transform duration-300 z-40 shrink-0 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 flex flex-col`}
      >
        <div className="p-6 border-b border-white/8 hidden md:flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
              <h1 className="font-space font-bold text-xl tracking-tight">eyeroniq</h1>
            </div>
            <p className="text-xs text-neutral-500 mt-1">Portfolio & Demos Hub</p>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-400">
            {APPS.length} demos
          </span>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-white/5">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar app, stack o categoría..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors placeholder:text-neutral-600"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <svg
              className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* CRM / RevOps Focus Mode Toggle */}
          <button
            onClick={() => {
              setCrmOnly((prev) => !prev);
              setActiveCategory('All');
              setIsMobileMenuOpen(false);
            }}
            className={`mt-3 w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
              crmOnly
                ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.18)]'
                : 'bg-white/[0.03] border-white/10 text-neutral-300 hover:bg-white/8 hover:border-white/20'
            }`}
          >
            <span className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  crmOnly ? 'bg-emerald-400 animate-pulse' : 'bg-neutral-500'
                }`}
              />
              Enfoque CRM / RevOps
            </span>
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-black/40">
              {crmTotalCount}
            </span>
          </button>
        </div>

        {/* Categories */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          <div className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider mb-3 px-2">
            Categorías
          </div>

          <button
            onClick={() => {
              setActiveCategory('All');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeCategory === 'All'
                ? 'bg-white/10 text-white'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className="flex items-center gap-3">
              <span
                className={`w-2 h-2 rounded-full ${
                  activeCategory === 'All'
                    ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                    : 'bg-neutral-600'
                }`}
              />
              Vista General
            </span>
            <span className="text-xs font-mono text-neutral-500">{categoryCounts.All}</span>
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-white/10 text-white'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-3 text-left">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    activeCategory === cat
                      ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                      : 'bg-neutral-600'
                  }`}
                />
                <span className="truncate">{cat}</span>
              </span>
              <span className="text-xs font-mono text-neutral-500">
                {categoryCounts[cat] ?? 0}
              </span>
            </button>
          ))}
        </nav>

        {/* Footer info */}
        <div className="p-4 border-t border-white/8 text-xs text-neutral-500 flex items-center justify-between">
          <span>Eyeroniq Ecosystem</span>
          <span className="font-mono text-emerald-400">Online</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        {/* Top Summary Header */}
        <header className="px-4 md:px-8 py-5 border-b border-white/8 bg-[#050505]/70 backdrop-blur-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shrink-0">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl md:text-2xl font-space font-bold text-white">
                {activeCategory === 'All' ? 'Catálogo de Demos & Sistemas' : activeCategory}
              </h2>
              {crmOnly && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 border border-emerald-400/40 text-emerald-300">
                  Modo CRM / RevOps
                </span>
              )}
            </div>
            <p className="text-xs md:text-sm text-neutral-400 mt-0.5">
              {crmOnly
                ? 'Mostrando plataformas CRM, cotizadores, automatizaciones comerciales y herramientas de prospección.'
                : 'Plataformas CRM, automatizaciones con IA, herramientas de diagnóstico y sitios en producción.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-neutral-300">
              {filteredApps.length} {filteredApps.length === 1 ? 'proyecto' : 'proyectos'}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-neutral-400">
              {CATEGORIES.length} categorías
            </span>
          </div>
        </header>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {filteredApps.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-neutral-500 gap-3">
              <svg
                className="w-12 h-12 opacity-50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-sm">No se encontraron demos para esta búsqueda o filtro.</p>
              {(crmOnly || activeCategory !== 'All' || searchQuery) && (
                <button
                  onClick={() => {
                    setCrmOnly(false);
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 text-white transition-colors"
                >
                  Restablecer filtros
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-20">
              {filteredApps.map((app) => (
                <AppCard key={app.id} app={app} onClick={setSelectedApp} />
              ))}
            </div>
          )}
        </div>
      </main>

      <AppModal app={selectedApp} onClose={() => setSelectedApp(null)} />
    </div>
  );
};

export default App;
