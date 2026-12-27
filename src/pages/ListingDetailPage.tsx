import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  Flag,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { DEMO_LISTINGS } from '../lib/demoData';
import { formatPrice } from '../lib/types';
import { getCategory, LISTING_TYPE_LABELS } from '../lib/catalog';
import { ContactSellerDialog, ListingGrid } from '../components/listings';

export function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [contactOpen, setContactOpen] = useState(false);
  const [reported, setReported] = useState(false);

  const listing = DEMO_LISTINGS.find((l) => l.id === id);

  if (!listing) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-neutral-950">Anúncio não encontrado</h1>
        <p className="mt-2 text-sm text-neutral-500">Este anúncio pode ter sido removido ou expirado.</p>
        <Link to="/anuncios" className="mt-6 inline-block rounded-lg bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-white">
          Ver outros anúncios
        </Link>
      </main>
    );
  }

  const category = getCategory(listing.categoryId);
  const related = DEMO_LISTINGS.filter((l) => l.categoryId === listing.categoryId && l.id !== listing.id).slice(0, 4);

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <Link to="/anuncios" className="flex items-center gap-1 text-sm text-neutral-500 hover:text-amber-700">
        <ArrowLeft className="h-4 w-4" /> Voltar aos anúncios
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <img src={listing.image} alt={listing.title} className="aspect-[16/10] w-full object-cover" />
            <div className="p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                  {category?.name ?? 'Categoria'}
                </span>
                <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600">
                  {LISTING_TYPE_LABELS[listing.type]}
                </span>
                <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700 border border-amber-200">
                  Demonstração
                </span>
              </div>
              <h1 className="mt-3 text-xl font-bold text-neutral-950 sm:text-2xl">{listing.title}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                <MapPin className="h-4 w-4 text-amber-600" />
                {listing.municipality}, {listing.province} · Publicado em{' '}
                {new Date(listing.createdAt).toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
              <p className="mt-4 text-2xl font-extrabold text-neutral-950 sm:text-3xl">{formatPrice(listing.price)}</p>
              <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-neutral-500">Descrição</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{listing.description}</p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-semibold">Segurança primeiro</p>
            <p className="mt-1 leading-relaxed">
              Este é um anúncio de demonstração. Nunca pague adiantado a desconhecidos, confirme sempre o produto em
              pessoa e prefira locais públicos para as entregas.
            </p>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-neutral-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-amber-400">
                {listing.sellerKind === 'particular' ? <User className="h-5 w-5" /> : <Building2 className="h-5 w-5" />}
              </span>
              <div>
                <p className="flex items-center gap-1 font-semibold text-neutral-950">
                  {listing.sellerName}
                  {listing.sellerKind === 'verificado' && <BadgeCheck className="h-4 w-4 text-amber-600" />}
                </p>
                <p className="text-xs text-neutral-500">
                  {listing.sellerKind === 'particular' ? 'Vendedor particular' : listing.sellerKind === 'empresa' ? 'Loja empresarial' : 'Vendedor verificado'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setContactOpen(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 py-3 text-sm font-bold text-neutral-950 hover:from-amber-300 hover:to-yellow-500 transition-colors"
            >
              <Phone className="h-4 w-4" /> Mostrar contacto
            </button>
            <button
              onClick={() => setReported(true)}
              disabled={reported}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 py-2.5 text-sm text-neutral-600 hover:border-red-400 hover:text-red-600 transition-colors disabled:opacity-60"
            >
              <Flag className="h-4 w-4" />
              {reported ? 'Denúncia registada' : 'Denunciar anúncio'}
            </button>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-5 text-sm">
            <h3 className="font-semibold text-neutral-950">Detalhes</h3>
            <dl className="mt-3 space-y-2">
              {[
                ['Categoria', category?.name ?? '-'],
                ['Tipo', LISTING_TYPE_LABELS[listing.type]],
                ['Província', listing.province],
                ['Município', listing.municipality],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-neutral-500">{k}</dt>
                  <dd className="text-right font-medium text-neutral-900">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-bold text-neutral-950">Outros na mesma categoria</h2>
          <div className="mt-4">
            <ListingGrid listings={related} />
          </div>
        </section>
      )}

      {contactOpen && <ContactSellerDialog listing={listing} onClose={() => setContactOpen(false)} />}
    </main>
  );
}
