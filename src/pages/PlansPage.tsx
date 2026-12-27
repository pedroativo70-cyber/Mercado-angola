import { Link } from 'react-router-dom';
import { BadgeCheck, Building2, Check, CreditCard, Globe, Store, User } from 'lucide-react';
import type { AccountType } from '../lib/types';

interface Plan {
  id: string;
  name: string;
  price: number | null;
  period: string;
  audience: AccountType | 'todos';
  highlight?: boolean;
  features: string[];
}

const PLANS: Plan[] = [
  {
    id: 'gratuito',
    name: 'Gratuito',
    price: 0,
    period: 'para sempre',
    audience: 'todos',
    features: [
      'Publicar até 5 anúncios por mês',
      'Duração de 30 dias por anúncio',
      'Contacto direto entre utilizadores',
      'Chat e denúncia de fraudes',
    ],
  },
  {
    id: 'vendedor-plus',
    name: 'Vendedor Plus',
    price: 3500,
    period: 'por mês',
    audience: 'vendedor',
    features: [
      'Até 30 anúncios ativos',
      '2 destaques por mês na página inicial',
      'Estatísticas de visitas ao anúncio',
      'Selo de vendedor ativo',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 12500,
    period: 'por mês',
    audience: 'vendedor',
    highlight: true,
    features: [
      'Anúncios ilimitados',
      'Todos os anúncios destacados',
      'Posição no topo das pesquisas',
      'Renovação automática dos anúncios',
      'Suporte prioritário por WhatsApp',
    ],
  },
  {
    id: 'empresa',
    name: 'Empresarial',
    price: 45000,
    period: 'por mês',
    audience: 'empresa',
    features: [
      'Loja oficial com página própria',
      'Vários utilizadores na mesma conta',
      'Publicação em massa por ficheiro',
      'Relatórios mensais de desempenho',
      'Gestor de conta dedicado',
    ],
  },
];

function AudienceLabel({ audience }: { audience: Plan['audience'] }) {
  if (audience === 'todos') return null;
  const map = {
    comprador: { icon: User, text: 'Para compradores' },
    vendedor: { icon: Store, text: 'Para vendedores' },
    empresa: { icon: Building2, text: 'Para empresas' },
  } as const;
  const Info = map[audience];
  return (
    <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
      <Info.icon className="h-3.5 w-3.5" /> {Info.text}
    </span>
  );
}

export function PlansPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-neutral-950 sm:text-3xl">Planos e preços</h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-neutral-500">
          Comece gratuitamente e cresça ao seu ritmo. Pacotes pensados para compradores, vendedores e empresas de todo o
          país. Valores em kwanzas (Kz).
        </p>
        <p className="mt-3 inline-block rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs text-amber-800">
          Estrutura preparada para pagamentos futuros com Multicaixa Express e PayPal
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`relative flex flex-col rounded-2xl border p-6 transition-shadow hover:shadow-lg ${
              plan.highlight
                ? 'border-amber-500 bg-neutral-950 text-white shadow-xl'
                : 'border-neutral-200 bg-white'
            }`}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-400 to-yellow-600 px-4 py-1 text-xs font-bold text-neutral-950">
                Mais popular
              </span>
            )}
            <h2 className={`text-lg font-bold ${plan.highlight ? 'text-amber-400' : 'text-neutral-950'}`}>{plan.name}</h2>
            <AudienceLabel audience={plan.audience} />
            <p className="mt-3">
              <span className={`text-3xl font-extrabold ${plan.highlight ? 'text-white' : 'text-neutral-950'}`}>
                {plan.price === 0 ? '0 Kz' : plan.price === null ? 'Sob consulta' : `${plan.price.toLocaleString('pt-AO')} Kz`}
              </span>
              <span className={`ml-1 text-xs ${plan.highlight ? 'text-neutral-400' : 'text-neutral-500'}`}>{plan.period}</span>
            </p>
            <ul className="mt-5 flex-1 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.highlight ? 'text-amber-400' : 'text-amber-600'}`} />
                  <span className={plan.highlight ? 'text-neutral-200' : 'text-neutral-700'}>{f}</span>
                </li>
              ))}
            </ul>
            <button
              className={`mt-6 rounded-xl py-3 text-sm font-bold transition-colors ${
                plan.highlight
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-600 text-neutral-950 hover:from-amber-300 hover:to-yellow-500'
                  : 'border border-neutral-300 text-neutral-800 hover:border-amber-500 hover:text-amber-700'
              }`}
            >
              Escolher este plano
            </button>
          </div>
        ))}
      </div>

      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          { icon: CreditCard, title: 'Multicaixa Express', text: 'Pagamentos locais em kwanzas por Multicaixa Express, o método mais usado em Angola.' },
          { icon: Globe, title: 'PayPal', text: 'Pagamentos internacionais em moeda estrangeira para clientes fora do país.' },
          { icon: BadgeCheck, title: 'Sem cobranças agora', text: 'Os pagamentos só serão ativados após a configuração oficial dos operadores. Nada é cobrado nesta fase.' },
        ].map((b) => (
          <div key={b.title} className="rounded-2xl border border-neutral-200 bg-white p-5">
            <b.icon className="h-6 w-6 text-amber-600" />
            <h3 className="mt-2 font-semibold text-neutral-950">{b.title}</h3>
            <p className="mt-1 text-sm text-neutral-500">{b.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
