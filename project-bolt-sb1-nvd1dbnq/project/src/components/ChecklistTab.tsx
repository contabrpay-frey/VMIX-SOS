import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import type { ChecklistItem } from '@/types';

interface ChecklistTabProps {
  items: ChecklistItem[];
  done: Record<string, boolean>;
  onToggle: (id: string) => void;
  onReset: () => void;
}

export function ChecklistTab({ items, done, onToggle, onReset }: ChecklistTabProps) {
  const completed = items.filter((i) => done[i.id]).length;
  const allDone = completed === items.length;

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-4">
      <div className="rounded-2xl bg-card border border-slate-700/70 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-50">Checklist Pré-Live</h2>
            <p className="text-sm text-slate-400">
              {completed}/{items.length} concluídos
            </p>
          </div>
          {completed > 0 && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700/50"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reiniciar
            </button>
          )}
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-700/60">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${(completed / items.length) * 100}%` }}
          />
        </div>
      </div>

      <ul className="mt-4 space-y-3">
        {items.map((item) => {
          const isDone = !!done[item.id];
          return (
            <li key={item.id}>
              <button
                onClick={() => onToggle(item.id)}
                className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-accent ${
                  isDone
                    ? 'border-emerald-500/50 bg-emerald-500/10'
                    : 'border-slate-700/70 bg-card hover:border-accent/50'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                ) : (
                  <Circle className="mt-0.5 h-6 w-6 shrink-0 text-slate-500" />
                )}
                <div className="min-w-0">
                  <p
                    className={`text-base font-medium leading-snug ${
                      isDone ? 'text-emerald-200 line-through' : 'text-slate-100'
                    }`}
                  >
                    {item.label}
                  </p>
                  {item.hint && (
                    <p className="mt-0.5 text-sm text-slate-400">{item.hint}</p>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {allDone && (
        <div className="mt-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 p-4 text-center animate-pop-in">
          <p className="text-base font-semibold text-emerald-200">
            Tudo pronto! Bom live.
          </p>
        </div>
      )}
    </div>
  );
}
