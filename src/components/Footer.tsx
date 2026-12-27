import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const columns: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Plataforma',
    links: [
      { label: 'Anúncios', to: '/anuncios' },
      { label: 'Publicar anúncio', to: '/publicar' },
      { label: 'Planos e preços', to: '/planos' },
      { label: 'Sobre nós', to: '/sobre' },
    ],
  },
  {
    title: 'Categorias populares',
    links: [
      { label: 'Imóveis e Terrenos', to: '/anuncios?categoria=imoveis' },
      { label: 'Veículos', to: '/anuncios?categoria=veiculos' },
      { label: 'Tecnologia', to: '/anuncios?categoria=tecnologia' },
      { label: 'Emprego', to: '/anuncios?categoria=emprego' },
    ],
  },
  {
    title: 'Segurança',
    links: [
      { label: 'Como comprar com segurança', to: '/sobre' },
      { label: 'Denunciar fraude', to: '/sobre' },
      { label: 'Regras de publicação', to: '/sobre' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 text-neutral-400">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 to-yellow-600 font-black text-neutral-950">
                MA
              </span>
              <span className="leading-none">
                <span className="block text-base font-bold tracking-wide text-neutral-50">MERCADO</span>
                <span className="block text-sm font-semibold text-amber-400 -mt-0.5">ANGOLA</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              O mercado digital de Angola. Compre, venda e encontre oportunidades em todo o território nacional.
            </p>
            <p className="mt-4 text-xs text-neutral-500">
              Uma plataforma do grupo PV IMÓVEIS, fundada em Angola.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-neutral-100 uppercase tracking-wider">{col.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-amber-400 transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-neutral-800 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MERCADO ANGOLA by PV IMÓVEIS. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
            Dados protegidos e anúncios verificados
          </p>
        </div>
      </div>
    </footer>
  );
}
