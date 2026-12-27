import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogOut, Plus, Store, Trash2 } from 'lucide-react';
import { useSession } from '../lib/useSession';
import { ACCOUNT_TYPE_LABELS } from '../lib/types';
import { DEMO_LISTINGS } from '../lib/demoData';
import { getCategory } from '../lib/catalog';
import { ListingCard } from '../components/listings';

export function AccountPage() {
  const { user, signOut } = useSession();
  const navigate = useNavigate();
  const [showPhone, setShowPhone] = useState(false);

  const myListings = useMemo(() => DEMO_LISTINGS.slice(0, 3), []);

  if (!user) return <Navigate to="/entrar" replace />;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-950">Olá, {user.name}</h1>
          <p className="mt-1 text-sm text-neutral-500">{ACCOUNT_TYPE_LABELS[user.accountType]}</p>
        </div>
        <button
          onClick={() => {
            signOut();
            navigate('/');
          }}
          className="flex items-center justify-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-sm text-neutral-600 hover:border-red-400 hover:text-red-600 transition-colors"
        >
          <LogOut className="h-4 w-4" /> Terminar sessão
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h2 className="font-semibold text-neutral-950">Dados do perfil</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-neutral-500">Correio eletrónico</dt>
              <dd className="font-medium text-neutral-900">{user.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-neutral-500">Telemóvel</dt>
              <dd className="flex items-center gap-2 font-medium text-neutral-900">
                {showPhone ? user.phone || 'Não definido' : '••••• ••• •••'}
                <button onClick={() => setShowPhone((v) => !v)} className="text-neutral-400 hover:text-amber-600">
                  {showPhone ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-neutral-500">Tipo de conta</dt>
              <dd className="font-medium text-neutral-900">{ACCOUNT_TYPE_LABELS[user.accountType]}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-neutral-400">
            Perfil de demonstração. A edição completa do perfil será ativada com a autenticação real.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 to-yellow-50 p-5">
          <div className="flex items-center gap-2">
            <Store className="h-5 w-5 text-amber-700" />
            <h2 className="font-semibold text-neutral-950">Plano atual: Gratuito</h2>
          </div>
          <p className="mt-2 text-sm text-neutral-600">
            Publique anúncios sem custo. Faça upgrade para Premium e destaque os seus anúncios para chegar mais rápido aos
            compradores.
          </p>
          <Link
            to="/planos"
            className="mt-4 inline-block rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-amber-400 hover:bg-neutral-800 transition-colors"
          >
            Ver planos Premium
          </Link>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-lg font-bold text-neutral-950">Os meus anúncios</h2>
        <Link
          to="/publicar"
          className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-yellow-600 px-4 py-2 text-sm font-bold text-neutral-950 hover:from-amber-300 hover:to-yellow-500 transition-colors"
        >
          <Plus className="h-4 w-4" /> Novo anúncio
        </Link>
      </div>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-400">
        <Trash2 className="h-3.5 w-3.5" />
        Exemplo: em breve poderá editar, pausar e remover os seus próprios anúncios aqui.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {myListings.map((l) => (
          <ListingCard key={l.id} listing={l} />
        ))}
      </div>
    </main>
  );
}
