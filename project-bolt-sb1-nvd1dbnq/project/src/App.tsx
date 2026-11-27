import { useMemo, useState } from 'react';
import { Search, Siren, ClipboardCheck, X, Zap, BookOpen } from 'lucide-react';
import type { Problem, Category, GuideCard } from '@/types';
import { problems, checklistItems } from '@/data/problems';
import { ProblemCard } from '@/components/ProblemCard';
import { SolutionDrawer } from '@/components/SolutionDrawer';
import { ChecklistTab } from '@/components/ChecklistTab';
import { ManualTab } from '@/components/ManualTab';
import { GuideDrawer } from '@/components/GuideDrawer';

type Tab = 'emergency' | 'manual' | 'checklist';

const FILTERS: (Category | 'Todos')[] = [
  'Todos',
  'Áudio',
  'Vídeo / Captura',
  'Rede / Stream',
  'Sistema / GPU',
  'vMix Call',
];

function loadChecklistState(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem('vmix-sos-checklist');
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function App() {
  const [tab, setTab] = useState<Tab>('emergency');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(Category | 'Todos')>('Todos');
  const [selected, setSelected] = useState<Problem | null>(null);
  const [selectedGuide, setSelectedGuide] = useState<GuideCard | null>(null);
  const [checklistDone, setChecklistDone] = useState<Record<string, boolean>>(
    loadChecklistState,
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return problems.filter((p) => {
      const matchesFilter = filter === 'Todos' || p.category === filter;
      if (!matchesFilter) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.cause} ${p.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query, filter]);

  const toggleChecklist = (id: string) => {
    setChecklistDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem('vmix-sos-checklist', JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setChecklistDone({});
    try {
      localStorage.removeItem('vmix-sos-checklist');
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="min-h-screen bg-base text-slate-200">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-base/90 backdrop-blur-md border-b border-slate-800">
        <div className="mx-auto max-w-2xl px-4 pt-4 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent shadow-lg shadow-accent/30">
              <Zap className="h-5 w-5 text-white" fill="white" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-50">
                vMix <span className="text-alert">SOS</span>
              </h1>
              <p className="-mt-0.5 text-xs text-slate-400">
                Soluções rápidas para operação ao vivo
              </p>
            </div>
          </div>

          {tab === 'emergency' && (
            <>
              <div className="relative mt-3">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar problema, sintoma ou tag..."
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
                {FILTERS.map((f) => {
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
            </>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-2xl">
        {tab === 'emergency' && (
          <div className="px-4 pt-4 pb-28">
            {filtered.length === 0 ? (
              <div className="mt-16 text-center animate-fade-in">
                <p className="text-lg font-semibold text-slate-200">
                  Nenhum problema encontrado
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Tente outros termos ou troque o filtro.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((p) => (
                  <ProblemCard
                    key={p.id}
                    problem={p}
                    onClick={() => setSelected(p)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'manual' && <ManualTab onSelect={setSelectedGuide} />}

        {tab === 'checklist' && (
          <ChecklistTab
            items={checklistItems}
            done={checklistDone}
            onToggle={toggleChecklist}
            onReset={resetChecklist}
          />
        )}
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-800 bg-base/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl">
          <button
            onClick={() => setTab('emergency')}
            className={`flex flex-1 flex-col items-center gap-1 py-3 transition-colors ${
              tab === 'emergency' ? 'text-accent' : 'text-slate-400'
            }`}
          >
            <Siren className="h-6 w-6" />
            <span className="text-xs font-medium">Emergência</span>
          </button>
          <button
            onClick={() => setTab('manual')}
            className={`flex flex-1 flex-col items-center gap-1 py-3 transition-colors ${
              tab === 'manual' ? 'text-accent' : 'text-slate-400'
            }`}
          >
            <BookOpen className="h-6 w-6" />
            <span className="text-xs font-medium">Manual Rápido</span>
          </button>
          <button
            onClick={() => setTab('checklist')}
            className={`flex flex-1 flex-col items-center gap-1 py-3 transition-colors ${
              tab === 'checklist' ? 'text-accent' : 'text-slate-400'
            }`}
          >
            <ClipboardCheck className="h-6 w-6" />
            <span className="text-xs font-medium">Checklist Pré-Live</span>
          </button>
        </div>
      </nav>

      <SolutionDrawer
        problem={selected}
        onClose={() => setSelected(null)}
        onResolved={() => setSelected(null)}
      />
      <GuideDrawer
        guide={selectedGuide}
        onClose={() => setSelectedGuide(null)}
      />
    </div>
  );
}

export default App;
