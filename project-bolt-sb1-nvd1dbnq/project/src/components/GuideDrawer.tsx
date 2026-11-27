import { useEffect } from 'react';
import { X, Wrench } from 'lucide-react';
import type { GuideCard } from '@/types';
import { guideCategoryAccent } from '@/data/guides';

interface GuideDrawerProps {
  guide: GuideCard | null;
  onClose: () => void;
}

export function GuideDrawer({ guide, onClose }: GuideDrawerProps) {
  useEffect(() => {
    if (!guide) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [guide, onClose]);

  if (!guide) return null;

  const accent = guideCategoryAccent[guide.category] ?? '';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="relative w-full sm:max-w-lg max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-card border border-slate-700/70 shadow-2xl shadow-black/50 animate-slide-up sm:animate-pop-in">
        <div className="flex items-center justify-between gap-3 border-b border-slate-700/60 p-4">
          <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium ${accent}`}>
            {guide.category}
          </span>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-700/60 hover:text-slate-100 focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto no-scrollbar p-5">
          <h2 className="text-xl font-bold leading-tight text-slate-50">
            {guide.title}
          </h2>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-accent/10 border border-accent/30 p-3">
            <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <p className="text-sm leading-relaxed text-sky-100">
              <span className="font-semibold">Para que serve: </span>
              {guide.purpose}
            </p>
          </div>

          <h3 className="mt-6 mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Como configurar
          </h3>
          <ol className="space-y-3">
            {guide.steps.map((step, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-xl bg-slate-800/60 p-3.5 border border-slate-700/50"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-[17px] leading-relaxed text-slate-100">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t border-slate-700/60 p-4">
          <button
            onClick={onClose}
            className="w-full rounded-xl bg-accent py-3.5 text-base font-semibold text-white transition-all duration-200 active:scale-[0.98] hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
