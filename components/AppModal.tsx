import React, { useEffect, useState } from 'react';
import { AppData } from '../types';

interface AppModalProps {
  app: AppData | null;
  onClose: () => void;
}

const AppModal: React.FC<AppModalProps> = ({ app, onClose }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [app?.id]);

  useEffect(() => {
    if (!app) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [app, onClose]);

  if (!app) {
    return null;
  }

  const isPrivate = app.status === 'Backend / Privado';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#0a0a0c] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 16:10 Preview Header */}
        <div className="relative aspect-[16/10] w-full bg-[#121216] overflow-hidden border-b border-white/10 shrink-0">
          {!imgError ? (
            <img
              src={app.screenshot}
              alt={`Vista previa de ${app.name}`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/5 to-transparent">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold text-black"
                style={{ backgroundColor: app.colorClasses.bg }}
              >
                {app.name.charAt(0)}
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-black/40 pointer-events-none" />

          {/* Top Bar inside Modal Preview */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/75 backdrop-blur-md border border-white/15 text-white">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: app.colorClasses.bg }}
                />
                {app.category}
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md border ${
                  isPrivate
                    ? 'bg-amber-500/20 border-amber-400/40 text-amber-300'
                    : 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                }`}
              >
                {app.status || 'En vivo'}
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Cerrar modal"
              className="p-2 bg-black/70 hover:bg-white/20 rounded-full text-white/80 hover:text-white transition-colors backdrop-blur-md border border-white/15"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 md:p-8 overflow-y-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl md:text-3xl font-space font-bold text-white">
                {app.name}
              </h2>
              {app.crmRelevant && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                  CRM / RevOps
                </span>
              )}
            </div>
            <span className="text-xs font-mono text-neutral-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">
              v{app.version}
            </span>
          </div>

          <p className="text-neutral-300 leading-relaxed mb-6 text-sm md:text-base">
            {app.description}
          </p>

          {/* Highlights */}
          {app.highlights && app.highlights.length > 0 && (
            <div className="mb-6 bg-white/[0.03] border border-white/8 rounded-xl p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                Capacidades y Arquitectura Clave
              </div>
              <ul className="space-y-2">
                {app.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-200">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                      style={{ backgroundColor: app.colorClasses.bg }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Full Stack Pills */}
          <div className="mb-7">
            <div className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
              Stack Tecnológico
            </div>
            <div className="flex flex-wrap gap-2">
              {app.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-neutral-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 px-6 text-center font-bold text-black bg-white hover:bg-neutral-200 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <span>
                {isPrivate ? 'ABRIR PLATAFORMA RELACIONADA' : `ABRIR DEMO EN VIVO`}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
            <button
              onClick={onClose}
              className="py-3.5 px-6 font-semibold text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppModal;
