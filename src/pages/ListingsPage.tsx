import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Search } from 'lucide-react';
import { DEMO_LISTINGS } from '../lib/demoData';
import { applyFilters, EMPTY_FILTERS, sortByRecent, type Filters } from '../lib/filters';
import { ListingGrid, FiltersPanel } from '../components/listings';
import { getCategory } from '../lib/catalog';

export function ListingsPage() {
  const { categoryId } = useParams<{ categoryId?: string }>();
  const [filters, setFilters] = useState<Filters>({
    ...EMPTY_FILTERS,
    categoryId: categoryId ?? '',
  });

  const results = useMemo(
    () => [...applyFilters(DEMO_LISTINGS, filters)].sort(sortByRecent),
    [filters]
  );

  const activeCategory = filters.categoryId ? getCategory(filters.categoryId) : null;

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <nav className="flex items-center gap-1 text-xs text-neutral-500">
        <Link to="/" className="flex items-center gap-1 hover:text-amber-700">
          <ArrowLeft className="h-3.5 w-3.5" /> Início
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-neutral-800 font-medium">{activeCategory ? activeCategory.name : 'Todos os anúncios'}</span>
      </nav>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-950 sm:text-2xl">
            {activeCategory ? activeCategory.name : 'Todos os anúncios'}
          </h1>
          <p className="mt-0.5 text-sm text-neutral-500">
            {results.length} resultado{results.length === 1 ? '' : 's'}
            <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 uppercase">
              Dados de demonstração
            </span>
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            placeholder="Pesquisar nesta lista..."
            className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside>
          <FiltersPanel
            categoryId={filters.categoryId}
            province={filters.province}
            municipality={filters.municipality}
            minPrice={filters.minPrice}
            maxPrice={filters.maxPrice}
            onChange={(patch) => setFilters({ ...filters, ...patch })}
          />
        </aside>
        <div>
          <ListingGrid listings={results} />
        </div>
      </div>
    </main>
  );
}
