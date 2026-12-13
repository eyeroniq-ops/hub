import React, { useState } from 'react';
import { AppData } from '../types';

interface AppCardProps {
  app: AppData;
  onClick: (app: AppData) => void;
}

const AppCard: React.FC<AppCardProps> = ({ app, onClick }) => {
  const [imgError, setImgError] = useState(false);
  const isPrivate = app.status === 'Backend / Privado';
  const viewCount = app.gallery?.length || 1;

  return (
    <div
      onClick={() => onClick(app)}
      className="group relative bg-[#0c0c0e] border border-white/8 hover:border-white/25 rounded-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60 overflow-hidden flex flex-col"
    >
      {/* Top accent bar */}
      <div
        className="h-0.5 w-full opacity-80 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: app.colorClasses.bg }}
      />

      {/* 16:10 Screenshot Preview */}
      <div className="relative aspect-[16/10] w-full bg-[#121216] overflow-hidden border-b border-white/5">
        {!imgError ? (
          <img
            src={app.screenshot}
            alt={`Captura de ${app.name}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-white/5 to-transparent">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-black"
              style={{ backgroundColor: app.colorClasses.bg }}
            >
              {app.name.charAt(0)}
            </div>
            <span className="text-xs text-neutral-500 font-mono">{app.id}</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e]/85 via-transparent to-black/30 pointer-events-none" />

        {/* Category & Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/80 backdrop-blur-md border border-white/15 text-neutral-100 whitespace-nowrap shadow-sm">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: app.colorClasses.bg }}
            />
            {app.category}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            {app.featured && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/80 border border-amber-400/50 text-amber-300 backdrop-blur-md whitespace-nowrap shadow-sm">
                Flagship
              </span>
            )}
            {app.crmRelevant && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/80 border border-emerald-400/50 text-emerald-300 backdrop-blur-md whitespace-nowrap shadow-sm">
                CRM
              </span>
            )}
          </div>
        </div>

        {/* Bottom-right Gallery Count Badge */}
        {viewCount > 1 && (
          <div className="absolute bottom-2.5 right-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/80 backdrop-blur-md border border-white/15 text-neutral-200 shadow-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3 w-3 text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {viewCount} vistas
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg font-space font-bold text-white group-hover:text-emerald-400 transition-colors leading-snug">
            {app.name}
          </h3>
          <span className="text-[11px] text-neutral-500 font-mono shrink-0 mt-1">
            v{app.version}
          </span>
        </div>

        <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
          {app.description}
        </p>

        {/* Top 3 Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {app.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/5 border border-white/8 text-neutral-300"
            >
              {tech}
            </span>
          ))}
          {app.stack.length > 3 && (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/5 text-neutral-500">
              +{app.stack.length - 3}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3.5 border-t border-white/8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                isPrivate
                  ? 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.6)]'
                  : 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]'
              }`}
            />
            <span className="text-xs font-medium text-neutral-400">
              {app.status || 'En vivo'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-300 group-hover:text-white transition-colors">
            <span>VER DETALLE</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
