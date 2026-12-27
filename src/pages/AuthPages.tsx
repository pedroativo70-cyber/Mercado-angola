import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, Lock, Mail, Phone, Store, User } from 'lucide-react';
import type { AccountType } from '../lib/types';
import { ACCOUNT_TYPE_LABELS } from '../lib/types';
import { useSession } from '../lib/useSession';

const ACCOUNT_OPTIONS: { id: AccountType; icon: typeof User; text: string }[] = [
  { id: 'comprador', icon: User, text: 'Quero comprar e contactar vendedores' },
  { id: 'vendedor', icon: Store, text: 'Quero vender produtos ou serviços' },
  { id: 'empresa', icon: Building2, text: 'Empresa com loja e equipa' },
];

function AccountTypePicker({ value, onChange }: { value: AccountType; onChange: (t: AccountType) => void }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
      {ACCOUNT_OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          className={`rounded-xl border p-3 text-left transition-colors ${
            value === o.id
              ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-500/30'
              : 'border-neutral-300 hover:border-neutral-400'
          }`}
        >
          <o.icon className={`h-5 w-5 ${value === o.id ? 'text-amber-600' : 'text-neutral-400'}`} />
          <p className="mt-1.5 text-sm font-semibold text-neutral-900">{ACCOUNT_TYPE_LABELS[o.id].replace('Conta de ', '')}</p>
          <p className="mt-0.5 text-xs text-neutral-500">{o.text}</p>
        </button>
      ))}
    </div>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const { signIn } = useSession();
  const [accountType, setAccountType] = useState<AccountType>('comprador');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const inputCls =
    'w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password) return;
    signIn({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      accountType,
    });
    navigate('/conta');
  };

  return (
    <main className="mx-auto max-w-lg px-4 py-10">
      <h1 className="text-2xl font-bold text-neutral-950">Criar conta</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Junte-se ao maior mercado digital de Angola. É rápido e gratuito.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">Tipo de conta</label>
          <AccountTypePicker value={accountType} onChange={setAccountType} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Nome completo</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="O seu nome" />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Correio eletrónico</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} placeholder="exemplo@correio.ao" />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Telemóvel</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} placeholder="+244 9XX XXX XXX" />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Palavra-passe</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input required type="password" minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={inputCls} placeholder="Mínimo de 6 caracteres" />
          </div>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 py-3 text-sm font-bold text-neutral-950 hover:from-amber-300 hover:to-yellow-500 transition-colors"
        >
          Criar a minha conta
        </button>
        <p className="text-center text-xs text-neutral-500">
          Ao criar a conta aceita as regras de utilização e a política de privacidade da plataforma.
        </p>
      </form>

      <p className="mt-5 text-center text-sm text-neutral-600">
        Já tem conta?{' '}
        <Link to="/entrar" className="font-semibold text-amber-700 hover:text-amber-600">Entrar</Link>
      </p>
    </main>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const { signIn } = useSession();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password) {
      setError('Preencha o correio eletrónico e a palavra-passe.');
      return;
    }
    signIn({
      name: form.email.split('@')[0],
      email: form.email.trim(),
      phone: '',
      accountType: 'comprador',
    });
    navigate('/conta');
  };

  const inputCls =
    'w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30';

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-bold text-neutral-950">Entrar</h1>
      <p className="mt-1 text-sm text-neutral-500">Acesse a sua conta para gerir os seus anúncios.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
        {error && <p className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">{error}</p>}
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Correio eletrónico</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} placeholder="exemplo@correio.ao" />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Palavra-passe</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={inputCls} placeholder="A sua palavra-passe" />
          </div>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 py-3 text-sm font-bold text-neutral-950 hover:from-amber-300 hover:to-yellow-500 transition-colors"
        >
          Entrar
        </button>
        <p className="rounded-lg bg-neutral-100 border border-neutral-200 p-3 text-xs text-neutral-500">
          Demonstração: o início de sessão real será ativado com a integração da base de dados e autenticação segura.
        </p>
      </form>

      <p className="mt-5 text-center text-sm text-neutral-600">
        Ainda não tem conta?{' '}
        <Link to="/criar-conta" className="font-semibold text-amber-700 hover:text-amber-600">Criar conta</Link>
      </p>
    </main>
  );
}
