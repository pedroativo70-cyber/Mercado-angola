import { Link } from 'react-router-dom';
import { BadgeCheck, Building2, Lock, MapPinned, ShieldCheck, TrendingUp } from 'lucide-react';

export function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-bold text-neutral-950 sm:text-3xl">Sobre o MERCADO ANGOLA</h1>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
        O <strong>MERCADO ANGOLA</strong> é um marketplace nacional fundado pela <strong>PV IMÓVEIS</strong>, criado para
        ligar compradores e vendedores em todo o território de Angola. De Luanda ao Cunene, do Namibe ao Lunda Norte, qualquer
        pessoa ou empresa pode comprar, vender, anunciar produtos, oferecer serviços e encontrar oportunidades de negócio num
        só lugar.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          {
            icon: MapPinned,
            title: 'Cobertura nacional',
            text: 'Anúncios organizados por província e município, para comprar perto de si em qualquer ponto do país.',
          },
          {
            icon: ShieldCheck,
            title: 'Segurança e confiança',
            text: 'Estrutura preparada para autenticação segura, controlo de anúncios e prevenção de fraudes com denúncias e verificação.',
          },
          {
            icon: TrendingUp,
            title: 'Para crescer',
            text: 'Planos gratuitos e Premium para particulares e empresas, pensados para acompanhar o crescimento do seu negócio.',
          },
          {
            icon: Lock,
            title: 'Dados protegidos',
            text: 'Arquitetura preparada para proteção de dados pessoais e de contactos, conforme as melhores práticas de segurança.',
          },
        ].map((b) => (
          <div key={b.title} className="rounded-2xl border border-neutral-200 bg-white p-5">
            <b.icon className="h-6 w-6 text-amber-600" />
            <h2 className="mt-2 font-semibold text-neutral-950">{b.title}</h2>
            <p className="mt-1 text-sm text-neutral-500">{b.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-neutral-950 p-6 text-white sm:p-8">
        <div className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-amber-400" />
          <h2 className="text-lg font-bold">Uma plataforma do grupo PV IMÓVEIS</h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-neutral-300">
          Com a experiência da PV IMÓVEIS no mercado angolano, o MERCADO ANGOLA nasce com a ambição de se tornar um dos
          maiores mercados digitais do país, ligando a economia nacional com tecnologia moderna e confiável.
        </p>
        <Link
          to="/publicar"
          className="mt-5 inline-block rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 px-6 py-3 text-sm font-bold text-neutral-950 hover:from-amber-300 hover:to-yellow-500 transition-colors"
        >
          Comece a anunciar gratuitamente
        </Link>
      </div>

      <p className="mt-8 flex items-center justify-center gap-1.5 text-xs text-neutral-400">
        <BadgeCheck className="h-4 w-4 text-amber-500" />
        Versão de demonstração — os anúncios apresentados são dados demonstrativos, claramente identificados.
      </p>
    </main>
  );
}
