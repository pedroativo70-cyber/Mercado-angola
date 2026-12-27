import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Plus, ShieldCheck, User } from 'lucide-react';
import { useSession } from '../lib/useSession';
import { ACCOUNT_TYPE_LABELS } from '../lib/types';

export function Header() {
  const { user, signIn, signOut } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignIn = () => {
    signIn({
      name: 'Visitante Demonstração',
      email: 'demo@mercadoangola.ao',
      phone: '+244 9XX XXX XXX',
      accountType: 'comprador',
    });
    setMenuOpen(false);
  };

  return (
    <header className="bg-neutral-950 text-neutral-100 sticky top-0 z-50 shadow-lg shadow-black/20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 to-yellow-600 font-black text-neutral-950">
              MA
            </span>
            <span className="leading-none">
              <span className="block text-base font-bold tracking-wide">MERCADO</span>
              <span className="block text-sm font-semibold text-amber-400 -mt-0.5">ANGOLA</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/" className="hover:text-amber-400 transition-colors">Início</Link>
            <Link to="/anuncios" className="hover:text-amber-400 transition-colors">Anúncios</Link>
            <Link to="/planos" className="hover:text-amber-400 transition-colors">Planos</Link>
            <Link to="/sobre" className="hover:text-amber-400 transition-colors">Sobre</Link>
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-full border border-amber-500/40 px-3 py-1.5 text-sm hover:border-amber-400 transition-colors"
                >
                  <User className="h-4 w-4 text-amber-400" />
                  <span className="hidden sm:inline max-w-[120px] truncate">{user.name}</span>
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-neutral-900 border border-neutral-800 shadow-xl p-2">
                    <p className="px-3 py-2 text-xs text-neutral-400">{ACCOUNT_TYPE_LABELS[user.accountType]}</p>
                    <Link to="/conta" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-neutral-800">
                      <User className="h-4 w-4" /> A minha conta
                    </Link>
                    <button onClick={signOut} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-neutral-800">
                      <LogOut className="h-4 w-4" /> Terminar sessão
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/entrar" className="hidden sm:inline-flex rounded-lg border border-neutral-700 px-4 py-2 text-sm hover:border-amber-400 hover:text-amber-400 transition-colors">
                  Entrar
                </Link>
                <Link to="/criar-conta" className="hidden sm:inline-flex rounded-lg border border-amber-500 px-4 py-2 text-sm font-medium text-amber-400 hover:bg-amber-500 hover:text-neutral-950 transition-colors">
                  Criar conta
                </Link>
              </>
            )}
            <Link
              to="/publicar"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-yellow-600 px-3 sm:px-4 py-2 text-sm font-semibold text-neutral-950 hover:from-amber-300 hover:to-yellow-500 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden xs:inline sm:inline">Publicar</span>
            </Link>
          </div>
        </div>

        <div className="md:hidden flex gap-4 pb-3 text-sm overflow-x-auto">
          <Link to="/" className="whitespace-nowrap">Início</Link>
          <Link to="/anuncios" className="whitespace-nowrap">Anúncios</Link>
          <Link to="/planos" className="whitespace-nowrap">Planos</Link>
          <Link to="/sobre" className="whitespace-nowrap">Sobre</Link>
          {!user && (
            <>
              <Link to="/entrar" className="whitespace-nowrap text-amber-400">Entrar</Link>
              <Link to="/criar-conta" className="whitespace-nowrap text-amber-400">Criar conta</Link>
            </>
          )}
        </div>
      </div>
      <div className="bg-neutral-900/60 border-t border-neutral-800 py-1.5 text-center text-xs text-neutral-400 flex items-center justify-center gap-1.5">
        <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
        Plataforma preparada com autenticação e proteção contra fraudes
      </div>
    </header>
  );
}
