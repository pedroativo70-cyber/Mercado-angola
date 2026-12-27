import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Camera, CheckCircle2, ImagePlus, Send } from 'lucide-react';
import { CATEGORIES, municipalitiesOf, PROVINCES } from '../lib/catalog';
import type { ListingInput, ListingType } from '../lib/types';
import { LISTING_TYPE_LABELS } from '../lib/catalog';
import { useSession } from '../lib/useSession';

const TYPE_OPTIONS: ListingType[] = ['produto', 'servico', 'vaga', 'negocio'];

const inputCls =
  'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30';

export function PublishPage() {
  const navigate = useNavigate();
  const { user } = useSession();
  const [published, setPublished] = useState<ListingInput | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    categoryId: '',
    type: 'produto' as ListingType,
    province: '',
    municipality: '',
    contact: user?.phone ?? '',
  });

  const municipalities = form.province ? municipalitiesOf(form.province) : [];

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(typeof reader.result === 'string' ? reader.result : null);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPublished({
      ...form,
      price: form.price ? Number(form.price) : null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (published) {
    return (
      <main className="mx-auto max-w-lg px-4 py-14 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-amber-500" />
        <h1 className="mt-4 text-2xl font-bold text-neutral-950">Anúncio registado para revisão</h1>
        <p className="mt-2 text-sm text-neutral-600">
          O anúncio <strong>{published.title}</strong> foi registado com sucesso. Após a ativação da base de dados, ficará
          visível publicamente depois de uma verificação rápida de segurança.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link to="/anuncios" className="rounded-xl bg-neutral-950 px-6 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition-colors">
            Ver anúncios
          </Link>
          <button
            onClick={() => {
              setPublished(null);
              setForm({ ...form, title: '', description: '', price: '' });
            }}
            className="rounded-xl border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-700 hover:border-amber-500 transition-colors"
          >
            Publicar outro
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold text-neutral-950">Publicar anúncio</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Preencha os dados do seu anúncio. Anúncios completos e com fotografia atraem mais compradores.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Fotografia do anúncio</label>
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 py-8 text-center hover:border-amber-500 transition-colors">
            {imagePreview ? (
              <img src={imagePreview} alt="Pré-visualização" className="h-32 w-full max-w-xs rounded-lg object-cover" />
            ) : (
              <>
                <ImagePlus className="h-8 w-8 text-neutral-400" />
                <span className="text-sm text-neutral-500">Toque para escolher uma fotografia</span>
                <span className="text-xs text-neutral-400">JPG ou PNG, até 5 MB</span>
              </>
            )}
            <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
          </label>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Título do anúncio *</label>
          <input
            required
            minLength={6}
            maxLength={80}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={inputCls}
            placeholder="Ex.: apartamento T2 remodelado no Kilamba"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Descrição *</label>
          <textarea
            required
            minLength={20}
            rows={5}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={`${inputCls} resize-y`}
            placeholder="Descreva o estado, características e condições de entrega ou pagamento..."
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Tipo de anúncio *</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as ListingType })}
              className={inputCls}
            >
              {TYPE_OPTIONS.map((t) => (
                <option key={t} value={t}>{LISTING_TYPE_LABELS[t]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Preço (Kz)</label>
            <input
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className={inputCls}
              placeholder="Deixe vazio para «Sob consulta»"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Categoria *</label>
          <select
            required
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className={inputCls}
          >
            <option value="">Escolha a categoria</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Província *</label>
            <select
              required
              value={form.province}
              onChange={(e) => setForm({ ...form, province: e.target.value, municipality: '' })}
              className={inputCls}
            >
              <option value="">Escolha a província</option>
              {PROVINCES.map((p) => (
                <option key={p.name} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Município *</label>
            <select
              required
              value={form.municipality}
              onChange={(e) => setForm({ ...form, municipality: e.target.value })}
              disabled={!form.province}
              className={`${inputCls} disabled:bg-neutral-100 disabled:text-neutral-400`}
            >
              <option value="">{form.province ? 'Escolha o município' : 'Escolha primeiro a província'}</option>
              {municipalities.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Contacto do vendedor *</label>
          <input
            required
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            className={inputCls}
            placeholder="+244 9XX XXX XXX (telefone ou WhatsApp)"
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 py-3.5 text-sm font-bold text-neutral-950 hover:from-amber-300 hover:to-yellow-500 transition-colors"
        >
          <Send className="h-4 w-4" /> Publicar anúncio
        </button>
        <p className="text-center text-xs text-neutral-500">
          <Camera className="mr-1 inline h-3.5 w-3.5" />
          Anúncios de demonstração: a publicação real será ativada com a base de dados e a verificação de conteúdos.
        </p>
      </form>
    </main>
  );
}
