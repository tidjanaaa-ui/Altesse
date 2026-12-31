import { FormEvent, useEffect, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';

interface PersonalWish {
  id: string;
  text: string;
  fulfilled: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'altesse_carnet_voeux_2027';

function loadInitialWishes(): PersonalWish[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is PersonalWish =>
        item &&
        typeof item.id === 'string' &&
        typeof item.text === 'string' &&
        typeof item.fulfilled === 'boolean' &&
        typeof item.createdAt === 'string'
    );
  } catch {
    return [];
  }
}

interface WishNotebookProps {
  onWishLaunched: () => void;
}

export function WishNotebook({ onWishLaunched }: WishNotebookProps) {
  const [wishes, setWishes] = useState<PersonalWish[]>(loadInitialWishes);
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Storage may be unavailable in strict private contexts.
    }
  }, [wishes]);

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(null), 2800);
    return () => window.clearTimeout(id);
  }, [notice]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;

    const todayLabel = new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());

    const nextWish: PersonalWish = {
      id: `${Date.now()}-${wishes.length}`,
      text: cleaned,
      fulfilled: false,
      createdAt: todayLabel,
    };

    setWishes((prev) => [nextWish, ...prev]);
    setDraft('');
    setNotice('Une lanterne dorée s’est élevée vers le ciel avec ton vœu.');
    onWishLaunched();
  };

  const toggleFulfilled = (id: string) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, fulfilled: !w.fulfilled } : w))
    );
  };

  const removeWish = (id: string) => {
    setWishes((prev) => prev.filter((w) => w.id !== id));
  };

  const fulfilledCount = wishes.filter((w) => w.fulfilled).length;

  return (
    <section
      id="vos-voeux"
      aria-labelledby="notebook-title"
      className="bg-[#F4EFE6] px-6 py-24 text-[#1C1917] sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[780px]">
        <header className="text-center">
          <p className="font-sans text-[11px] tracking-[0.22em] text-[#7F2D3A] uppercase">
            Espace personnel · 2027
          </p>
          <h2
            id="notebook-title"
            className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#1C1917]"
          >
            Ton Carnet de Souhaits 2027
          </h2>
          <p className="mx-auto mt-4 max-w-[54ch] font-serif text-[16px] leading-[1.78] text-[#57534E]">
            Dépose ici les désirs, les projets et les prières que tu veux confier à cette nouvelle
            année. Chaque souhait écrit s’envole comme une lanterne et reste gardé précieusement sur
            cet appareil.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mt-12">
          <label htmlFor="wish-input" className="sr-only">
            Écrire un vœu pour 2027
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="wish-input"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={220}
              placeholder="Écris un souhait que tu souhaites voir fleurir en 2027…"
              className="flex-1 rounded-sm border border-[#C9B99B] bg-[#FBF9F5] px-4 py-3.5 font-serif text-[15px] text-[#1C1917] placeholder:text-[#8A7F6E] focus:border-[#7F2D3A] focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-sm border border-[#7F2D3A] bg-[#7F2D3A] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.16em] text-[#FBF9F5] uppercase transition-colors duration-200 hover:bg-[#5B1D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F2D3A] whitespace-nowrap shrink-0"
            >
              Lancer une lanterne
            </button>
          </div>
          {notice && (
            <p className="mt-3 text-center font-serif text-sm italic text-[#7F2D3A]" role="status">
              {notice}
            </p>
          )}
        </form>

        {/* Quiet unboxed counter */}
        {wishes.length > 0 && (
          <p className="mt-10 font-sans text-xs tracking-[0.14em] text-[#6B6255] uppercase tabular-nums">
            {wishes.length} {wishes.length > 1 ? 'souhaits inscrits' : 'souhait inscrit'} ·{' '}
            {fulfilledCount} {fulfilledCount > 1 ? 'réalisés' : 'réalisé'}
          </p>
        )}

        {/* Saved wishes list */}
        <div className="mt-4 divide-y divide-[#D9CEB8] border-y border-[#D9CEB8]">
          {wishes.length === 0 ? (
            <p className="py-12 text-center font-serif text-[15px] italic text-[#736A5D]">
              Ton carnet est vierge pour l’instant. Inscris ton premier vœu de 2027 pour allumer ta
              première lanterne dorée.
            </p>
          ) : (
            wishes.map((wish) => (
              <div
                key={wish.id}
                className="flex items-start justify-between gap-4 py-5 transition-opacity duration-200"
              >
                <div className="flex flex-1 items-start gap-4">
                  <button
                    type="button"
                    onClick={() => toggleFulfilled(wish.id)}
                    aria-label={
                      wish.fulfilled
                        ? 'Marquer ce souhait comme à réaliser'
                        : 'Marquer ce souhait comme réalisé'
                    }
                    className={`mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 ${
                      wish.fulfilled
                        ? 'border-[#7F2D3A] bg-[#7F2D3A] text-[#FBF9F5]'
                        : 'border-[#B8A689] bg-transparent text-transparent hover:border-[#7F2D3A]'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`font-serif text-[16px] leading-relaxed ${
                        wish.fulfilled
                          ? 'text-[#736A5D] line-through decoration-[#7F2D3A]/60'
                          : 'text-[#1C1917]'
                      }`}
                    >
                      {wish.text}
                    </p>
                    <p className="mt-1 font-sans text-[11px] tracking-[0.06em] text-[#786E60]">
                      {wish.createdAt}
                      {wish.fulfilled ? ' · Réalisé' : ''}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeWish(wish.id)}
                  aria-label="Supprimer ce souhait"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm text-[#7A7062] transition-colors hover:bg-[#E7DEC9] hover:text-[#7F2D3A]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
