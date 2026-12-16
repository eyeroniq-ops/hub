import React, { useEffect, useMemo, useState } from 'react';
import { AppData, AppScreenshot } from '../types';

interface AppModalProps {
  app: AppData | null;
  onClose: () => void;
}

const AppModal: React.FC<AppModalProps> = ({ app, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const slides: AppScreenshot[] = useMemo(() => {
    if (!app) return [];
    if (app.gallery && app.gallery.length > 0) return app.gallery;
    return [{ src: app.screenshot, caption: `Vista principal · ${app.name}` }];
  }, [app]);

  useEffect(() => {
    setActiveIndex(0);
    setImgError(false);
    setIsLightboxOpen(false);
  }, [app?.id]);

  useEffect(() => {
    setImgError(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!app) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isLightboxOpen) setIsLightboxOpen(false);
        else onClose();
      } else if (e.key === 'ArrowRight' && slides.length > 1) {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      } else if (e.key === 'ArrowLeft' && slides.length > 1) {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [app, isLightboxOpen, onClose, slides.length]);

  if (!app) {
    return null;
  }

  const isPrivate = app.status === 'Backend / Privado';
  const currentSlide = slides[activeIndex] || slides[0];

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-3xl bg-[#0a0a0c] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Main Interactive 16:10 Gallery Header */}
          <div className="relative aspect-[16/10] w-full bg-[#121216] overflow-hidden border-b border-white/10 shrink-0 group">
            {!imgError ? (
              <img
                src={currentSlide.src}
                alt={currentSlide.caption}
                onClick={() => setIsLightboxOpen(true)}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top cursor-zoom-in transition-opacity duration-200"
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

            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-black/45 pointer-events-none" />

            {/* Top Bar inside Modal Preview */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
              <div className="flex items-center gap-2 pointer-events-auto">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/80 backdrop-blur-md border border-white/15 text-white">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: app.colorClasses.bg }}
                  />
                  {app.category}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md border ${
                    isPrivate
                      ? 'bg-black/80 border-amber-400/50 text-amber-300'
                      : 'bg-black/80 border-emerald-400/50 text-emerald-300'
                  }`}
                >
                  {app.status || 'En vivo'}
                </span>
              </div>

              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  onClick={() => setIsLightboxOpen(true)}
                  title="Ampliar captura"
                  aria-label="Ampliar captura"
                  className="p-2 bg-black/75 hover:bg-white/20 rounded-full text-white/80 hover:text-white transition-colors backdrop-blur-md border border-white/15"
                >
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
                      d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                    />
                  </svg>
                </button>
                <button
                  onClick={onClose}
                  aria-label="Cerrar modal"
                  className="p-2 bg-black/75 hover:bg-white/20 rounded-full text-white/80 hover:text-white transition-colors backdrop-blur-md border border-white/15"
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

            {/* Prev / Next Arrows */}
            {slides.length > 1 && (
              <>
                <button
                  onClick={goPrev}
                  aria-label="Vista anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/75 hover:bg-black/95 border border-white/20 text-white flex items-center justify-center transition-all backdrop-blur-md shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={goNext}
                  aria-label="Vista siguiente"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/75 hover:bg-black/95 border border-white/20 text-white flex items-center justify-center transition-all backdrop-blur-md shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}

            {/* Caption Bar */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
              <div className="px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/15 text-xs text-neutral-100 font-medium truncate">
                <span className="font-mono text-emerald-400 mr-2">
                  {activeIndex + 1}/{slides.length}
                </span>
                {currentSlide.caption}
              </div>
              <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[11px] text-neutral-400">
                Click para ampliar
              </span>
            </div>
          </div>

          {/* Clickable Thumbnail Strip */}
          {slides.length > 1 && (
            <div className="px-4 py-3 bg-[#070709] border-b border-white/10 flex items-center gap-2.5 overflow-x-auto shrink-0">
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.src}
                    onClick={() => setActiveIndex(idx)}
                    title={slide.caption}
                    className={`relative shrink-0 w-24 aspect-[16/10] rounded-lg overflow-hidden border transition-all ${
                      isActive
                        ? 'border-emerald-400 ring-2 ring-emerald-400/40 scale-[1.03]'
                        : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.caption}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          )}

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
                  {isPrivate
                    ? 'ABRIR PLATAFORMA RELACIONADA'
                    : app.secondaryUrl
                    ? 'ABRIR VISTA CLIENTE'
                    : 'ABRIR DEMO EN VIVO'}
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
              {app.secondaryUrl && (
                <a
                  href={app.secondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-6 text-center font-bold text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  <span>{app.secondaryLabel || 'ABRIR VISTA ADMIN'}</span>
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
              )}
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

      {/* Fullscreen Lightbox Overlay */}
      {isLightboxOpen && !imgError && (
        <div
          className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Cerrar vista ampliada"
            className="absolute top-4 right-4 p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="relative max-w-6xl w-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {slides.length > 1 && (
              <button
                onClick={goPrev}
                aria-label="Anterior"
                className="absolute left-2 md:-left-14 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            <img
              src={currentSlide.src}
              alt={currentSlide.caption}
              className="max-h-[82vh] w-auto rounded-xl border border-white/15 shadow-2xl object-contain"
            />

            {slides.length > 1 && (
              <button
                onClick={goNext}
                aria-label="Siguiente"
                className="absolute right-2 md:-right-14 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>

          <div className="mt-4 px-4 py-2 rounded-full bg-white/10 text-sm text-neutral-200 font-medium">
            <span className="font-mono text-emerald-400 mr-2">
              {activeIndex + 1}/{slides.length}
            </span>
            {currentSlide.caption}
          </div>
        </div>
      )}
    </>
  );
};

export default AppModal;
