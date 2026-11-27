import { useMemo, useState } from 'react';
import { Search, X, BookOpen } from 'lucide-react';
import type { GuideCard, GuideCategory } from '@/types';
import { guides } from '@/data/guides';
import { GuideCardRow } from '@/components/GuideCardRow';

const GUIDE_FILTERS: (GuideCategory | 'Todos')[] = [
  'Todos',
  'Áudio',
  'Vídeo / Interface',
  'Operação / Controle',
  'Rede / Saída',
];

interface ManualTabProps {
  onSelect: (guide: GuideCard) => void;
}

export function ManualTab({ onSelect }: ManualTabProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<GuideCategory | 'Todos'>('Todos');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      const matchesFilter = filter === 'Todos' || g.category === filter;
      if (!matchesFilter) return false;
      if (!q) return true;
      const haystack = `${g.title} ${g.purpose} ${g.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query, filter]);

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-4">
      <div className="mb-4 flex items-center gap-2.5 rounded-2xl bg-card border border-slate-700/70 p-3.5">
        <BookOpen className="h-5 w-5 text-accent" />
        <div>
          <h2 className="text-base font-bold text-slate-50">Manual Rápido</h2>
          <p className="text-xs text-slate-400">
            Fichas técnicas de configuração do vMix
          </p>
        </div>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar ficha técnica..."
          className="w-full rounded-xl bg-card border border-slate-700/70 py-3.5 pl-11 pr-10 text-base text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-100"
            aria-label="Limpar busca"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
        {GUIDE_FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                active
                  ? 'bg-accent text-white shadow-md shadow-accent/30'
                  : 'bg-card border border-slate-700/70 text-slate-300 hover:border-accent/50'
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="mt-12 text-center animate-fade-in">
            <p className="text-lg font-semibold text-slate-200">
              Nenhuma ficha encontrada
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Tente outros termos ou troque o filtro.
            </p>
          </div>
        ) : (
          filtered.map((g) => (
            <GuideCardRow key={g.id} guide={g} onClick={() => onSelect(g)} />
          ))
        )}
      </div>
    </div>
  );
}
