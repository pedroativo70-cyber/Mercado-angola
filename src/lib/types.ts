export type AccountType = 'comprador' | 'vendedor' | 'empresa';

export type ListingType = 'produto' | 'servico' | 'vaga' | 'negocio';

export type SellerKind = 'particular' | 'empresa' | 'verificado';

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number | null; // null = sob consulta
  categoryId: string;
  type: ListingType;
  province: string;
  municipality: string;
  contact: string;
  image: string;
  sellerName: string;
  sellerKind: SellerKind;
  createdAt: string; // ISO
  featured?: boolean;
  demo?: boolean;
}

export interface SessionUser {
  name: string;
  email: string;
  phone: string;
  accountType: AccountType;
}

export interface ListingInput {
  title: string;
  description: string;
  price: number | null;
  categoryId: string;
  type: ListingType;
  province: string;
  municipality: string;
  contact: string;
  image?: string;
}

export const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
  comprador: 'Conta de comprador',
  vendedor: 'Conta de vendedor',
  empresa: 'Conta de empresa',
};

export function formatKz(value: number): string {
  return `${value.toLocaleString('pt-AO')} Kz`;
}

export function formatPrice(price: number | null): string {
  return price === null ? 'Sob consulta' : formatKz(price);
}
