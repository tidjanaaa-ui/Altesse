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
      className="border-t border-[#9A6E26]/28 bg-[#F8ECCA]/78 backdrop-blur-[3px] px-6 py-24 text-[#261406] sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[780px]">
        <header className="text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#7A2230] uppercase">
            Espace personnel · 2027
          </p>
          <h2
            id="notebook-title"
            className="mt-4 font-script text-[clamp(2.8rem,5vw,4.1rem)] leading-[1.12] text-[#4B1A22]"
          >
            Ton Carnet de Souhaits 2027
          </h2>
          <p className="mx-auto mt-4 max-w-[54ch] font-hand text-[21px] leading-[1.78] text-[#351D0A] sm:text-[22px]">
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
              placeholder="Écris un souhait que tu veux voir fleurir en 2027…"
              className="flex-1 rounded-sm border border-[#9A6E26]/55 bg-[#FFF9E8] px-4 py-3 font-hand text-[20px] text-[#261406] placeholder:text-[#7D5E34] focus:border-[#6E1F2C] focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-sm border border-[#6E1F2C] bg-[#6E1F2C] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.16em] text-[#FFF8E8] uppercase transition-colors duration-200 hover:bg-[#521620] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1F2C] whitespace-nowrap shrink-0"
            >
              Lancer une lanterne
            </button>
          </div>
          {notice && (
            <p className="mt-3 text-center font-hand text-[19px] font-bold text-[#6E1F2C]" role="status">
              {notice}
            </p>
          )}
        </form>

        {/* Quiet unboxed counter */}
        {wishes.length > 0 && (
          <p className="mt-10 font-sans text-xs font-semibold tracking-[0.14em] text-[#6E491C] uppercase tabular-nums">
            {wishes.length} {wishes.length > 1 ? 'souhaits inscrits' : 'souhait inscrit'} ·{' '}
            {fulfilledCount} {fulfilledCount > 1 ? 'réalisés' : 'réalisé'}
          </p>
        )}

        {/* Saved wishes list */}
        <div className="mt-4 divide-y divide-[#9A6E26]/32 border-y border-[#9A6E26]/35">
          {wishes.length === 0 ? (
            <p className="py-12 text-center font-hand text-[20px] text-[#5B3B16]">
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
                    className={`mt-1 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 ${
                      wish.fulfilled
                        ? 'border-[#6E1F2C] bg-[#6E1F2C] text-[#FFF8E8]'
                        : 'border-[#8D6424] bg-transparent text-transparent hover:border-[#6E1F2C]'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`font-hand text-[21px] leading-[1.55] ${
                        wish.fulfilled
                          ? 'text-[#6E5028] line-through decoration-[#6E1F2C]/65'
                          : 'font-bold text-[#261406]'
                      }`}
                    >
                      {wish.text}
                    </p>
                    <p className="mt-1 font-sans text-[11px] font-medium tracking-[0.06em] text-[#6E491C]">
                      {wish.createdAt}
                      {wish.fulfilled ? ' · Réalisé' : ''}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeWish(wish.id)}
                  aria-label="Supprimer ce souhait"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm text-[#6E491C] transition-colors hover:bg-[#E7CE93] hover:text-[#6E1F2C]"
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
