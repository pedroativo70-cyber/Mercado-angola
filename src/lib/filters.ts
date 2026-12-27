import type { Listing } from './types';

export interface Filters {
  query: string;
  categoryId: string;
  province: string;
  municipality: string;
  minPrice: string;
  maxPrice: string;
}

export const EMPTY_FILTERS: Filters = {
  query: '',
  categoryId: '',
  province: '',
  municipality: '',
  minPrice: '',
  maxPrice: '',
};

export function applyFilters(listings: Listing[], filters: Filters): Listing[] {
  const q = filters.query.trim().toLowerCase();
  const min = filters.minPrice ? Number(filters.minPrice) : null;
  const max = filters.maxPrice ? Number(filters.maxPrice) : null;

  return listings.filter((l) => {
    if (q) {
      const hay = `${l.title} ${l.description} ${l.sellerName}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filters.categoryId && l.categoryId !== filters.categoryId) return false;
    if (filters.province && l.province !== filters.province) return false;
    if (filters.municipality && l.municipality !== filters.municipality) return false;
    if (min !== null && l.price !== null && l.price < min) return false;
    if (max !== null && l.price !== null && l.price > max) return false;
    return true;
  });
}

export function sortByRecent(a: Listing, b: Listing): number {
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}
