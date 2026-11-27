import { Check } from 'lucide-react';
import type { Problem } from '@/types';
import { categoryAccent } from '@/data/problems';

interface ProblemCardProps {
  problem: Problem;
  onClick: () => void;
}

export function ProblemCard({ problem, onClick }: ProblemCardProps) {
  const accent = categoryAccent[problem.category] ?? '';

  return (
    <button
      onClick={onClick}
      className="group w-full text-left rounded-2xl bg-card border border-slate-700/70 p-4 shadow-lg shadow-black/30 transition-all duration-200 active:scale-[0.98] hover:border-accent/60 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-accent"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug text-slate-100">
          {problem.title}
        </h3>
        <span className={`mt-0.5 shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium ${accent}`}>
          {problem.category}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        <span className="font-medium text-slate-300">Causa provável: </span>
        {problem.cause}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {problem.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-700/50 px-2 py-0.5 text-[11px] font-medium text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="flex items-center gap-1 text-xs font-medium text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <Check className="h-3.5 w-3.5" /> Ver solução
        </span>
      </div>
    </button>
  );
}
