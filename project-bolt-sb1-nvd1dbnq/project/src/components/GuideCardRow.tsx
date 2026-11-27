import { ChevronRight } from 'lucide-react';
import type { GuideCard } from '@/types';
import { guideCategoryAccent } from '@/data/guides';

interface GuideCardRowProps {
  guide: GuideCard;
  onClick: () => void;
}

export function GuideCardRow({ guide, onClick }: GuideCardRowProps) {
  const accent = guideCategoryAccent[guide.category] ?? '';

  return (
    <button
      onClick={onClick}
      className="group w-full text-left rounded-2xl bg-card border border-slate-700/70 p-4 shadow-lg shadow-black/30 transition-all duration-200 active:scale-[0.98] hover:border-accent/60 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-accent"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug text-slate-100">
          {guide.title}
        </h3>
        <span className={`mt-0.5 shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium ${accent}`}>
          {guide.category}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        <span className="font-medium text-slate-300">Para que serve: </span>
        {guide.purpose}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-medium text-accent">
          {guide.steps.length} passos
        </span>
        <ChevronRight className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent" />
      </div>
    </button>
  );
}
