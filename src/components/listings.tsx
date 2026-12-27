import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Building2,
  MapPin,
  Phone,
  Star,
  User,
  X,
} from 'lucide-react';
import type { Listing } from '../lib/types';
import { formatPrice } from '../lib/types';
import { getCategory, CATEGORIES, LISTING_TYPE_LABELS, municipalitiesOf, PROVINCES } from '../lib/catalog';

export function ListingCard({ listing }: { listing: Listing }) {
  const category = getCategory(listing.categoryId);
  const Icon = category?.icon;

  return (
    <Link
      to={`/anuncio/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-amber-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <img
          src={listing.image}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {listing.featured && (
          <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-neutral-950 shadow">
            <Star className="h-3 w-3 fill-neutral-950" /> Destaque
          </span>
        )}
        <span className="absolute bottom-2 left-2 rounded-full bg-neutral-950/85 px-2.5 py-1 text-[11px] font-medium text-neutral-100 backdrop-blur">
          {LISTING_TYPE_LABELS[listing.type]}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        <p className="text-lg font-bold text-neutral-950">{formatPrice(listing.price)}</p>
        <h3 className="line-clamp-2 text-sm font-medium leading-snug text-neutral-800 group-hover:text-amber-700 transition-colors">
          {listing.title}
        </h3>
        <p className="mt-auto flex items-center gap-1 pt-1.5 text-xs text-neutral-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-600" />
          {listing.municipality}, {listing.province}
        </p>
        <p className="flex items-center gap-1 text-xs text-neutral-500">
          {listing.sellerKind === 'particular' ? (
            <User className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <Building2 className="h-3.5 w-3.5 shrink-0" />
          )}
          <span className="truncate">{listing.sellerName}</span>
          {listing.sellerKind === 'verificado' && <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-amber-600" />}
        </p>
      </div>
    </Link>
  );
}

export function ListingGrid({ listings }: { listings: Listing[] }) {
  if (listings.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center">
        <p className="font-medium text-neutral-700">Nenhum anúncio encontrado</p>
        <p className="mt-1 text-sm text-neutral-500">Experimente ajustar a pesquisa ou os filtros aplicados.</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}

export function FiltersPanel({
  categoryId,
  province,
  municipality,
  minPrice,
  maxPrice,
  onChange,
}: {
  categoryId: string;
  province: string;
  municipality: string;
  minPrice: string;
  maxPrice: string;
  onChange: (patch: Partial<{ categoryId: string; province: string; municipality: string; minPrice: string; maxPrice: string }>) => void;
}) {
  const [open, setOpen] = useState(false);
  const municipalities = province ? municipalitiesOf(province) : [];

  const activeCount =
    (categoryId ? 1 : 0) + (province ? 1 : 0) + (municipality ? 1 : 0) + (minPrice ? 1 : 0) + (maxPrice ? 1 : 0);

  const selectCls =
    'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30';

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium lg:hidden"
      >
        <span className="flex items-center gap-2">
          Filtros
          {activeCount > 0 && (
            <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-neutral-950">
              {activeCount}
            </span>
          )}
        </span>
        <span className="text-neutral-400">{open ? '−' : '+'}</span>
      </button>

      <div className={`${open ? 'block' : 'hidden'} mt-3 space-y-3 rounded-xl border border-neutral-200 bg-white p-4 lg:mt-0 lg:block lg:border-0 lg:bg-transparent lg:p-0`}>
        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-600">Categoria</label>
          <select value={categoryId} onChange={(e) => onChange({ categoryId: e.target.value })} className={selectCls}>
            <option value="">Todas as categorias</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-600">Província</label>
          <select
            value={province}
            onChange={(e) => onChange({ province: e.target.value, municipality: '' })}
            className={selectCls}
          >
            <option value="">Todas as províncias</option>
            {PROVINCES.map((p) => (
              <option key={p.name} value={p.name}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-600">Município</label>
          <select
            value={municipality}
            onChange={(e) => onChange({ municipality: e.target.value })}
            disabled={!province}
            className={`${selectCls} disabled:bg-neutral-100 disabled:text-neutral-400`}
          >
            <option value="">{province ? 'Todos os municípios' : 'Escolha primeiro a província'}</option>
            {municipalities.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-600">Preço mín. (Kz)</label>
            <input
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => onChange({ minPrice: e.target.value })}
              placeholder="0"
              className={selectCls}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-600">Preço máx. (Kz)</label>
            <input
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => onChange({ maxPrice: e.target.value })}
              placeholder="Sem limite"
              className={selectCls}
            />
          </div>
        </div>
        {activeCount > 0 && (
          <button
            onClick={() => onChange({ categoryId: '', province: '', municipality: '', minPrice: '', maxPrice: '' })}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-neutral-300 px-3 py-2 text-sm font-medium text-neutral-600 hover:border-red-400 hover:text-red-600 transition-colors"
          >
            <X className="h-4 w-4" /> Limpar filtros
          </button>
        )}
      </div>
    </div>
  );
}

export function ContactSellerDialog({ listing, onClose }: { listing: Listing; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-neutral-950/60 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-neutral-950">Contactar o vendedor</h2>
            <p className="mt-1 text-sm text-neutral-500">{listing.title}</p>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-5 space-y-3">
          <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3">
            <Phone className="h-5 w-5 text-amber-600" />
            <div>
              <p className="text-xs text-neutral-500">Telefone / WhatsApp</p>
              <p className="font-medium text-neutral-900">{listing.contact}</p>
            </div>
          </div>
          <p className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs leading-relaxed text-amber-900">
            <strong>Dica de segurança:</strong> nunca faça pagamentos adiantados sem conhecer o vendedor. Prefira encontros
            em locais públicos e confirme sempre o produto antes de pagar.
          </p>
        </div>
        <button
          onClick={onClose}
          className="mt-5 w-full rounded-lg bg-neutral-950 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 transition-colors"
        >
          Fechar
        </button>
      </div>
    </div>
  );
}
