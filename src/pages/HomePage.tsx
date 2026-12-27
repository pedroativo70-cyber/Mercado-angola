import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, ChevronRight, BadgeCheck, ShieldCheck, Store, Megaphone } from 'lucide-react';
import { CATEGORIES } from '../lib/catalog';
import { DEMO_LISTINGS, demoCategoryCounts } from '../lib/demoData';
import { applyFilters, EMPTY_FILTERS, sortByRecent, type Filters } from '../lib/filters';
import { ListingGrid, FiltersPanel } from '../components/listings';

export function HomePage() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const counts = useMemo(demoCategoryCounts, []);

  const results = useMemo(() => {
    const found = applyFilters(DEMO_LISTINGS, filters);
    return [...found].sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return sortByRecent(a, b);
    });
  }, [filters]);

  const showingResults =
    filters.query || filters.categoryId || filters.province || filters.municipality || filters.minPrice || filters.maxPrice;

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, rgba(212,175,55,0.35), transparent 45%), radial-gradient(circle at 80% 70%, rgba(212,175,55,0.2), transparent 40%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:py-20">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
            <BadgeCheck className="h-3.5 w-3.5" /> Uma plataforma do grupo PV IMÓVEIS
          </p>
          <h1 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
            O maior mercado digital de <span className="text-amber-400">Angola</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm text-neutral-300 sm:text-base">
            Compre, venda e anuncie produtos, serviços e oportunidades de negócio em todo o território nacional.
          </p>

          <form
            className="mt-7 flex max-w-2xl flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              navigate(`/anuncios?q=${encodeURIComponent(filters.query)}`);
            }}
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
              <input
                value={filters.query}
                onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                placeholder="Pesquisar produtos, serviços e anúncios..."
                className="w-full rounded-xl border border-neutral-700 bg-neutral-900/90 py-3.5 pl-10 pr-4 text-sm text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
            </div>
            <select
              value={filters.province}
              onChange={(e) => setFilters({ ...filters, province: e.target.value })}
              className="rounded-xl border border-neutral-700 bg-neutral-900/90 px-3 py-3.5 text-sm text-white focus:border-amber-500 focus:outline-none"
            >
              <option value="">Todo o país</option>
              {CATEGORIES.length >= 0 &&
                [...new Set(DEMO_LISTINGS.map((l) => l.province))].sort().map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
            </select>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 px-6 py-3.5 text-sm font-bold text-neutral-950 hover:from-amber-300 hover:to-yellow-500 transition-colors"
            >
              Pesquisar
            </button>
          </form>
        </div>
      </section>

      {/* Categorias */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold text-neutral-950 sm:text-2xl">Categorias</h2>
            <p className="mt-1 text-sm text-neutral-500">Todas as áreas de atividade económica do país</p>
          </div>
          <Link to="/anuncios" className="flex items-center gap-1 text-sm font-medium text-amber-700 hover:text-amber-600">
            Ver tudo <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-7">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.id}
                to={`/anuncios?categoria=${c.id}`}
                className="group flex flex-col items-center gap-2 rounded-xl border border-neutral-200 bg-white p-3 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-neutral-950">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-medium leading-tight text-neutral-700 sm:text-xs">{c.short}</span>
                {counts[c.id] > 0 && (
                  <span className="text-[10px] text-neutral-400">{counts[c.id]} anúncio{counts[c.id] > 1 ? 's' : ''}</span>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Anúncios recentes + destaques */}
      <section className="mx-auto max-w-7xl px-4 pb-12">
        <h2 className="text-xl font-bold text-neutral-950 sm:text-2xl">
          {showingResults ? 'Resultados da pesquisa' : 'Anúncios recentes e destaques'}
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          {results.length} anúncio{results.length === 1 ? '' : 's'} disponível{results.length === 1 ? '' : 's'}
          <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 uppercase">
            Dados de demonstração
          </span>
        </p>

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
      </section>

      {/* Faixa de confiança */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, title: 'Segurança em primeiro lugar', text: 'Contas protegidas, anúncios verificados e ferramentas de denúncia contra fraudes.' },
            { icon: Store, title: 'Para particulares e empresas', text: 'Lojas verificadas, perfis profissionais e pacotes pensados para cada tipo de vendedor.' },
            { icon: Megaphone, title: 'Chegue a todo o país', text: 'Publique uma vez e apareça para compradores nas 21 províncias de Angola.' },
          ].map((f) => (
            <div key={f.title} className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                <f.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-neutral-950">{f.title}</h3>
                <p className="mt-1 text-sm text-neutral-500">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA publicar */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-2xl bg-neutral-950 px-6 py-10 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Tem algo para vender ou um serviço para oferecer?</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-neutral-300">
            Publique o seu anúncio gratuitamente e chegue a compradores em todo o território de Angola.
          </p>
          <Link
            to="/publicar"
            className="mt-6 inline-block rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 px-8 py-3 text-sm font-bold text-neutral-950 hover:from-amber-300 hover:to-yellow-500 transition-colors"
          >
            Publicar anúncio
          </Link>
        </div>
      </section>
    </main>
  );
}
