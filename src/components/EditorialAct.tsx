import { useState } from 'react';
import { Download, Lock, Volume2, VolumeX } from 'lucide-react';
import { SENEGAL_MONTHS, SenegalMonth } from '../data/months';
import { downloadKeepsakeCard } from '../lib/keepsakeCard';
import { useCountdown } from './CountdownDisplay';
import { GiftBoxSection } from './GiftBoxFinale';
import { WishNotebook } from './WishNotebook';

const IMG_SEALED_LETTER = '/src/assets/images/sealed_white_letter_1798685411731.jpg';
const VIDEO_ALTESSE = '/assets/aistudio/video_altesse.mp4';
const VIDEO_ALTESSE_POSTER = '/assets/aistudio/video_altesse_poster.jpg';
const IMG_PORTRAIT_ETUDE = '/assets/aistudio/IMG_20261231_162959_332_7321652d.jpg';
const IMG_AMIES = '/assets/aistudio/photo_amies.jpg';
const IMG_LUMIERE = '/src/assets/images/triptych_lumiere_1798685413735.jpg';
const IMG_RARETE = '/src/assets/images/triptych_rarete_1798685413125.jpg';

const TRIPTYCH_CARDS = [
  {
    number: 'I',
    title: 'Ta grâce naturelle',
    subtitle: 'Ton éclat doré, en mouvement',
    caption:
      'Un seul sourire de toi suffit à illuminer toute une pièce. Sous ton voile doré, ta douceur et ton assurance racontent une élégance rare, vraie et inoubliable.',
    video: VIDEO_ALTESSE,
    poster: VIDEO_ALTESSE_POSTER,
    image: VIDEO_ALTESSE_POSTER,
    alt: 'Vidéo en boucle de Mame Anna Diop souriante sous son voile doré dans une robe brodée ivoire et corail',
  },
  {
    number: 'II',
    title: 'Ta lumière apaisante',
    subtitle: 'Douceur des alizés sur la véranda dorée',
    caption:
      'Là où tu arrives, l’air s’adoucit. Ton regard clair, ton intelligence fine et ta générosité réchauffent bien au delà de ce que tu imagines.',
    video: undefined as string | undefined,
    poster: undefined as string | undefined,
    image: IMG_LUMIERE,
    alt: 'Lumière dorée du matin filtrant à travers des rideaux de lin ivoire sur une véranda sénégalaise',
  },
  {
    number: 'III',
    title: 'La rareté de ton cœur',
    subtitle: 'Une fleur blanche préservée sur velours bordeaux',
    caption:
      'Ton cœur est pur, loyal et immense. Dans un monde pressé, ta sincérité est un trésor rare que je chéris avec gratitude chaque jour.',
    video: undefined as string | undefined,
    poster: undefined as string | undefined,
    image: IMG_RARETE,
    alt: 'Fleur ivoire rare et lumineuse reposant sur du velours bordeaux et bleu nuit',
  },
];

// Isolated leaf component so the 1Hz countdown never re-renders the whole EditorialAct or video
function JanuaryMonthsGrid({
  januaryActivated,
  onActivateJanuary,
  onOpenBirthdaySurprise,
}: {
  januaryActivated: boolean;
  onActivateJanuary: (month: SenegalMonth) => void;
  onOpenBirthdaySurprise: () => void;
}) {
  const birthdayCountdown = useCountdown('2027-01-05T00:00:00Z');

  return (
    <>
      {januaryActivated && (
        <div className="animate-parchment-in mt-8 flex flex-col items-center justify-between gap-4 rounded-sm border border-[#E4C47C]/55 bg-gradient-to-r from-[#3D151D]/85 via-[#521D27]/85 to-[#3D151D]/85 px-6 py-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="inline-flex items-center gap-2 font-display text-2xl text-[#F7E5B8]">
              {!birthdayCountdown.arrived && <Lock className="h-4 w-4 text-[#E4C47C]" />}
              {birthdayCountdown.arrived
                ? 'Jour sacré · 5 janvier 2027 · Joyeux anniversaire'
                : 'Surprise scellée jusqu’au 5 janvier 2027'}
            </p>
            <p className="mt-1 font-serif text-sm text-[#FBF9F5]/88">
              {birthdayCountdown.arrived
                ? 'Le ciel du Sénégal s’incline pour fêter ta naissance. Ton parchemin doré, ton enveloppe secrète et sa bougie t’attendent, mon Altesse.'
                : 'Un secret d’anniversaire patiente sous scellés. Reviens le 5 janvier à minuit pour découvrir ce qu’il renferme.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBirthdaySurprise}
            className="cursor-pointer rounded-sm border border-[#E4C47C] bg-[#E4C47C] px-6 py-3 font-sans text-xs font-semibold tracking-[0.15em] text-[#1C1206] uppercase transition-colors hover:bg-[#F5DFA4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C47C] whitespace-nowrap shrink-0"
          >
            {birthdayCountdown.arrived
              ? 'Ouvrir la double surprise du 5 janvier'
              : 'Voir le compte à rebours du 5 janvier'}
          </button>
        </div>
      )}

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SENEGAL_MONTHS.map((month) => {
          if (month.isBirthdayMonth) {
            return (
              <div
                key={month.index}
                onClick={() => onActivateJanuary(month)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onActivateJanuary(month);
                  }
                }}
                className="group flex cursor-pointer flex-col justify-between rounded-[2px] border border-[#E4C47C]/75 bg-gradient-to-br from-[#4B1A24] via-[#2C1018] to-[#1A0E16] p-7 transition-all duration-200 hover:border-[#F5DDA0] hover:shadow-[0_18px_45px_rgba(127,45,58,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C47C]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-sans text-[11px] tracking-[0.18em] text-[#E4C47C] uppercase tabular-nums">
                      {month.number} · {month.season}
                    </span>
                    <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#F5DDA0]">
                      {month.highlight}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[30px] font-medium text-[#FBF9F5]">
                    {month.name}
                  </h3>
                  <p className="mt-1 font-serif text-xs italic text-[#E4C47C]/90">
                    {month.seasonDetail}
                  </p>
                  <p className="mt-4 font-serif text-[15px] leading-[1.75] text-[#FBF9F5]/88">
                    {month.promise}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E4C47C]/30 pt-4">
                  <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.14em] text-[#F5DDA0] uppercase underline decoration-[#E4C47C]/60 underline-offset-4 group-hover:decoration-[#F5DDA0]">
                    {!birthdayCountdown.arrived && <Lock className="h-3.5 w-3.5" />}
                    {birthdayCountdown.arrived
                      ? januaryActivated
                        ? 'Rejouer la mélodie du 5 janvier'
                        : 'Cliquer pour fêter le 5 janvier'
                      : 'Surprise verrouillée · 5 janv.'}
                  </span>
                </div>
              </div>
            );
          }

          return (
            <article
              key={month.index}
              className="flex flex-col rounded-[2px] border border-[#C9A45C]/18 bg-[#0E1424]/75 p-7"
            >
              <p className="font-sans text-[11px] tracking-[0.16em] text-[#C9A45C]/85 uppercase tabular-nums">
                {month.number} · {month.season}
              </p>
              <h3 className="mt-3 font-display text-[28px] font-medium text-[#FBF9F5]">
                {month.name}
              </h3>
              <p className="mt-1 font-serif text-xs italic text-[#E4C47C]/70">
                {month.seasonDetail}
              </p>
              <p className="mt-4 font-serif text-[15px] leading-[1.75] text-[#FBF9F5]/78">
                {month.promise}
              </p>
            </article>
          );
        })}
      </div>
    </>
  );
}

interface EditorialActProps {
  ambientPlaying: boolean;
  onToggleAmbient: () => void;
  onLaunchWish: () => void;
  onOpenManuscript: () => void;
  onSelectJanuaryBirthday: () => void;
  onOpenBirthdaySurprise: () => void;
  onOpenGift: () => void;
  onTriggerFireworks: () => void;
  onReplayEnvelope: () => void;
}

export function EditorialAct({
  ambientPlaying,
  onToggleAmbient,
  onLaunchWish,
  onOpenManuscript,
  onSelectJanuaryBirthday,
  onOpenBirthdaySurprise,
  onOpenGift,
  onTriggerFireworks,
  onReplayEnvelope,
}: EditorialActProps) {
  const [januaryActivated, setJanuaryActivated] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const markImageError = (key: string) => {
    setImageErrors((prev) => ({ ...prev, [key]: true }));
  };

  const handleMonthClick = (month: SenegalMonth) => {
    if (month.isBirthdayMonth) {
      setJanuaryActivated(true);
      onSelectJanuaryBirthday();
    }
  };

  const handleDownloadCard = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadKeepsakeCard();
    } finally {
      setDownloading(false);
    }
  };

  const scrollToNotebook = () => {
    const el = document.getElementById('vos-voeux');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onLaunchWish();
  };

  return (
    <div className="relative z-20 min-h-screen w-full">
      {/* Sticky Top Navigation — STRICTLY NO brand word on the left, NO star icon on button */}
      <header className="sticky top-0 z-30 border-b border-[#C9A45C]/18 bg-[#070A12]/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
          {/* Left side intentionally empty (no brand/logo word as requested) */}
          <div className="hidden w-16 shrink-0 md:block" aria-hidden="true" />

          {/* Clean single-line navigation links */}
          <nav
            aria-label="Navigation principale"
            className="flex items-center gap-4 overflow-x-auto font-sans text-[12px] tracking-[0.06em] text-[#FBF9F5]/82 sm:gap-7 sm:text-[13px]"
          >
            <a
              href="#la-lettre"
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E4C47C]"
            >
              La Lettre
            </a>
            <a
              href="#ce-que-tu-es"
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E4C47C]"
            >
              Ce que tu es
            </a>
            <a
              href="#douze-mois"
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E4C47C]"
            >
              12 Mois
            </a>
            <a
              href="#vos-voeux"
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E4C47C]"
            >
              Tes Vœux
            </a>
          </nav>

          {/* Right controls: discreet piano toggle + Lancer un vœu (NO star icon) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              data-audio-toggle="true"
              onClick={onToggleAmbient}
              aria-label={
                ambientPlaying
                  ? 'Couper le piano nocturne'
                  : 'Activer le piano nocturne'
              }
              title={ambientPlaying ? 'Couper le piano' : 'Piano nocturne'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#C9A45C]/30 text-[#E4C47C] transition-colors hover:border-[#E4C47C] hover:bg-[#C9A45C]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C47C]"
            >
              {ambientPlaying ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={scrollToNotebook}
              className="hidden cursor-pointer rounded-sm border border-[#E4C47C]/70 bg-[#C9A45C]/15 px-4 py-2 font-sans text-[12px] font-medium tracking-[0.08em] text-[#FBF9F5] transition-all duration-200 hover:bg-[#C9A45C] hover:text-[#070A12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C47C] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              Lancer un vœu
            </button>
          </div>
        </div>
      </header>

      {/* Two-Column Luxury Editorial Hero */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 sm:py-24 lg:py-28">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Dedication welcome */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <h1 className="font-display text-[clamp(2.45rem,4.6vw,4.15rem)] font-medium leading-[1.08] text-[#FBF9F5]">
              Pour mon Altesse,
              <br />
              Mame Anna Diop
            </h1>
            <div className="mt-7 h-px w-24 bg-[#C9A45C]/60" />
            <p className="mt-7 max-w-[54ch] font-serif text-[17px] leading-[1.82] text-[#FBF9F5]/82">
              Une nouvelle année s’ouvre sous la douceur des alizés de janvier. Toi qui es l’éclat
              de la lune dans mes nuits calmes, voici une maison de mots écrite pour célébrer l’aube
              de 2027 et le jour précieux où tu es venue au monde.
            </p>
          </div>

          {/* Right column: Clickable sealed white letter photo opening the Secret Manuscript */}
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <button
              type="button"
              onClick={onOpenManuscript}
              aria-label="Ouvrir la lettre blanche scellée et lire le manuscrit secret"
              className="group relative w-full max-w-[390px] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-[#C9A45C]/35 bg-[#0C101E] shadow-[0_32px_70px_rgba(3,5,10,0.72)]">
                {!imageErrors.letter ? (
                  <img
                    src={IMG_SEALED_LETTER}
                    alt="Lettre blanche en papier coton scellée à la cire dorée sur velours bleu nuit entourée de pétales"
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => markImageError('letter')}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131829] via-[#0B0F1C] to-[#26121A] p-8 text-center">
                    <p className="font-script text-4xl text-[#E4C47C]">Manuscrit secret</p>
                    <p className="mt-2 font-serif text-sm text-[#FBF9F5]/80">Mame Anna Diop</p>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A12]/80 via-[#070A12]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-display text-2xl italic text-[#FBF9F5]">
                    La lettre scellée
                  </p>
                  <p className="mt-1 font-sans text-[11px] tracking-[0.16em] text-[#E4C47C] uppercase">
                    Cliquer pour briser le sceau
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Section: La Grande Lettre (Archival warm paper #FBF9F5 with drop cap & margin notes) */}
      <section
        id="la-lettre"
        aria-labelledby="grand-letter-heading"
        className="bg-[#FBF9F5] px-6 py-24 text-[#1C1917] sm:px-10 sm:py-32"
      >
        <div className="mx-auto max-w-[1080px]">
          <header className="border-b border-[#D8CEBE] pb-10">
            <p className="font-sans text-[11px] tracking-[0.22em] text-[#7F2D3A] uppercase">
              La Grande Lettre · 1er janvier 2027
            </p>
            <h2
              id="grand-letter-heading"
              className="mt-4 font-display text-[clamp(2.2rem,3.8vw,3.35rem)] font-medium leading-[1.12] text-[#1C1917]"
            >
              À toi, qui donnes à l’année toute sa noblesse
            </h2>
          </header>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Main editorial prose column */}
            <div className="max-w-[65ch] space-y-7 font-serif text-[17px] leading-[1.88] text-[#292524] lg:col-span-8">
              <p className="editorial-dropcap">
                Mon Altesse, lorsqu’une année s’efface et que la suivante se lève sous le clair de
                lune du Sénégal, j’éprouve le besoin sincère de m’arrêter un instant pour te dire
                merci. Non par simple coutume de minuit, mais parce que ma vie, autrefois écrite en
                noir et blanc, s’est mise à rayonner de couleurs le jour où nos chemins se sont
                rencontrés.
              </p>

              <p>
                Avec toi, Mame Anna Diop, même les heures les plus simples prennent une noblesse
                silencieuse. Ta beauté posée, ton voile doré qui te donne l’allure d’une reine, la
                calme assurance de tes pas et la justesse de ton esprit transforment chaque moment
                en un souvenir précieux. En te regardant avancer avec tant de dignité et de
                douceur, je me demande encore quelle grâce m’a conduit jusqu’à toi.
              </p>

              <p>
                C’est pour cela que mes vœux de 2027 vont d’abord vers ce qui compte le plus : la
                paix profonde de tes matins, une santé intacte, un sommeil léger et la fierté
                tranquille de rester fidèle à la femme rare que tu es. Que la saison sèche t’apporte
                la caresse des alizés, que mai te soit doux comme ses mangues dorées et que
                l’hivernage futur bénisse chacun de tes projets.
              </p>

              <blockquote className="my-10 border-y border-[#D8CEBE] py-7 font-display text-2xl italic leading-[1.45] text-[#7F2D3A] sm:text-[28px]">
                « Mon souhait le plus grand est de faire de toi la femme la plus heureuse du monde,
                et de veiller fidèlement sur ton sourire à chaque aube de 2027. »
              </blockquote>

              <p>
                Je ne te promets pas de grands discours sans lendemain, mais une présence vraie, une
                écoute attentive et une loyauté sans faille. Dans les grandes victoires comme dans
                les jours de silence, je veux demeurer cet abri sûr qui te respecte, te soutient et
                se réjouit simplement de te voir rayonner.
              </p>

              <p className="pt-2 font-script text-4xl text-[#5B1D27] sm:text-[42px]">
                Pour toi, ma reine, pour 2027 et longtemps encore.
              </p>
            </div>

            {/* Right margin notes column with candid portrait */}
            <aside className="space-y-9 border-t border-[#D8CEBE] pt-8 font-serif text-[14px] leading-[1.7] text-[#57534E] lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-2">
              {/* Strategically placed candid portrait echoing her calm focus & bright intellect */}
              {!imageErrors.portraitEtude && (
                <figure className="pb-2">
                  <div className="overflow-hidden rounded-[2px] border border-[#C9A45C]/45 bg-[#EFE8DA] p-1.5 shadow-[0_14px_32px_rgba(62,42,18,0.12)]">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1px]">
                      <img
                        src={IMG_PORTRAIT_ETUDE}
                        alt="Portrait calme de Mame Anna Diop en chemise blanche et foulard fleuri"
                        loading="lazy"
                        decoding="async"
                        onError={() => markImageError('portraitEtude')}
                        className="h-full w-full object-cover object-[50%_18%]"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-3 text-center font-serif text-[13px] italic leading-relaxed text-[#6E5233]">
                    La clarté de ton esprit et la noblesse silencieuse de ton regard.
                  </figcaption>
                </figure>
              )}
              <div className="border-t border-[#E6DEC8] pt-6">
                <p className="font-sans text-[10px] tracking-[0.18em] text-[#7F2D3A] uppercase">
                  Note en marge I
                </p>
                <p className="mt-2 italic">
                  « Altesse » n’est pas un titre inventé pour un soir de fête. C’est la manière la
                  plus juste de nommer la dignité naturelle de ta présence.
                </p>
              </div>
              <div className="border-t border-[#E6DEC8] pt-6">
                <p className="font-sans text-[10px] tracking-[0.18em] text-[#7F2D3A] uppercase">
                  Note en marge II
                </p>
                <p className="mt-2 italic">
                  Le mois de janvier porte chez nous la double grâce de la nouvelle année et de ton
                  anniversaire, le 5 janvier, sous la brise fraîche du Sénégal.
                </p>
              </div>
              <div className="border-t border-[#E6DEC8] pt-6">
                <p className="font-sans text-[10px] tracking-[0.18em] text-[#7F2D3A] uppercase">
                  Note en marge III
                </p>
                <p className="mt-2 italic">
                  La téranga n’est pas qu’une hospitalité : dans ta bouche et dans tes gestes, elle
                  devient une véritable manière d’aimer.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section: Ce que tu es (Photographic Triptych on midnight velvet) */}
      <section
        id="ce-que-tu-es"
        aria-labelledby="triptych-heading"
        className="px-6 py-24 sm:px-10 sm:py-32"
      >
        <div className="mx-auto max-w-[1200px]">
          <header className="max-w-2xl">
            <p className="font-sans text-[11px] tracking-[0.22em] text-[#E4C47C]/88 uppercase">
              Portrait en trois éclats
            </p>
            <h2
              id="triptych-heading"
              className="mt-4 font-display text-[clamp(2.1rem,3.8vw,3.2rem)] font-medium text-[#FBF9F5]"
            >
              Ce que tu es à mes yeux
            </h2>
          </header>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {TRIPTYCH_CARDS.map((card) => (
              <figure key={card.number} className="flex flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-[#C9A45C]/25 bg-[#0C101E]">
                  {card.video && !imageErrors[card.number] ? (
                    <video
                      src={card.video}
                      poster={card.poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={card.alt}
                      onError={() => markImageError(card.number)}
                      className="h-full w-full object-cover object-[50%_20%]"
                    />
                  ) : !imageErrors[card.number] ? (
                    <img
                      src={card.image}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      onError={() => markImageError(card.number)}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131829] to-[#23141D] p-6 text-center">
                      <span className="font-display text-3xl text-[#E4C47C]">{card.title}</span>
                    </div>
                  )}
                </div>
                <figcaption className="mt-5 flex flex-1 flex-col">
                  <p className="font-sans text-[11px] tracking-[0.18em] text-[#C9A45C] uppercase">
                    {card.number} · {card.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-[26px] font-medium text-[#FBF9F5]">
                    {card.title}
                  </h3>
                  <p className="mt-3 font-serif text-[15px] leading-[1.78] text-[#FBF9F5]/78">
                    {card.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Strategically placed shared-joy memory featuring her & her friends */}
          {!imageErrors.amies && (
            <div className="mt-20 grid items-center gap-10 border-t border-[#C9A45C]/18 pt-16 lg:grid-cols-12 lg:gap-14">
              <figure className="lg:col-span-6">
                <div className="overflow-hidden rounded-[2px] border border-[#C9A45C]/30 bg-[#0C101E] p-2 shadow-[0_26px_64px_rgba(3,5,10,0.65)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1px]">
                    <img
                      src={IMG_AMIES}
                      alt="Souvenir lumineux de Mame Anna Diop entourée de ses amies dans un éclat de rire"
                      loading="lazy"
                      decoding="async"
                      onError={() => markImageError('amies')}
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </figure>
              <div className="lg:col-span-6">
                <p className="font-sans text-[11px] tracking-[0.22em] text-[#E4C47C]/88 uppercase">
                  Joie partagée · La téranga du cœur
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.18] text-[#FBF9F5]">
                  La chaleur de tes rires et de ceux que tu aimes
                </h3>
                <div className="mt-5 h-px w-20 bg-[#C9A45C]/55" />
                <p className="mt-5 max-w-[52ch] font-serif text-[16px] leading-[1.82] text-[#FBF9F5]/80">
                  Ce que j’admire aussi chez toi, c’est la lumière que tu sèmes autour de toi.
                  Près de tes amies, dans ces éclats de rire simples et vrais sous la nuit, on lit
                  toute la bonté de ton âme. Que 2027 t’entoure toujours d’affection sincère, de
                  loyauté et de soirées aussi heureuses que celle-ci.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section: 12 Mois de promesses (Senegalese seasons strictly) */}
      <section
        id="douze-mois"
        aria-labelledby="months-heading"
        className="border-t border-[#C9A45C]/18 bg-[#0A0F1D] px-6 py-24 sm:px-10 sm:py-32"
      >
        <div className="mx-auto max-w-[1200px]">
          <header className="flex flex-col justify-between gap-6 border-b border-[#C9A45C]/22 pb-10 md:flex-row md:items-end">
            <div>
              <p className="font-sans text-[11px] tracking-[0.22em] text-[#E4C47C]/88 uppercase">
                Calendrier des saisons du Sénégal
              </p>
              <h2
                id="months-heading"
                className="mt-4 font-display text-[clamp(2.1rem,3.8vw,3.2rem)] font-medium text-[#FBF9F5]"
              >
                Douze mois de promesses
              </h2>
            </div>
            <p className="max-w-sm font-serif text-[15px] leading-relaxed text-[#FBF9F5]/75">
              De la fraîcheur des alizés de saison sèche jusqu’aux pluies bénies de l’hivernage.
              Clique sur janvier pour révéler la surprise du 5.
            </p>
          </header>

          <JanuaryMonthsGrid
            januaryActivated={januaryActivated}
            onActivateJanuary={handleMonthClick}
            onOpenBirthdaySurprise={onOpenBirthdaySurprise}
          />
        </div>
      </section>

      {/* Section: Ton Carnet de Souhaits 2027 (localStorage) */}
      <WishNotebook onWishLaunched={onLaunchWish} />

      {/* Section: Final Gift Box Surprise */}
      <GiftBoxSection onOpenGift={onOpenGift} />

      {/* Midnight Blue Footer */}
      <footer className="border-t border-[#C9A45C]/25 bg-[#070A12] px-6 py-20 text-center sm:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="font-script text-4xl text-[#E4C47C] sm:text-5xl">
            Pour mon Altesse, Mame Anna Diop
          </p>
          <p className="mx-auto mt-4 max-w-md font-serif text-[15px] leading-relaxed text-[#FBF9F5]/72">
            Conserve ce souvenir de l’année 2027 et du 5 janvier, né sous la brise étoilée du Sénégal.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleDownloadCard}
              disabled={downloading}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#E4C47C] bg-[#C9A45C] px-7 py-3 font-sans text-xs font-semibold tracking-[0.16em] text-[#070A12] uppercase transition-colors hover:bg-[#E4C47C] disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C47C] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              {downloading ? 'Création en cours…' : 'Télécharger la carte souvenir'}
            </button>

            {/* STRICTLY NO star icon */}
            <button
              type="button"
              onClick={onTriggerFireworks}
              className="cursor-pointer rounded-sm border border-[#C9A45C]/55 bg-transparent px-7 py-3 font-sans text-xs font-medium tracking-[0.16em] text-[#FBF9F5] uppercase transition-colors hover:border-[#E4C47C] hover:bg-[#C9A45C]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C47C] whitespace-nowrap shrink-0"
            >
              Feux d’artifice
            </button>

            <button
              type="button"
              onClick={onReplayEnvelope}
              className="cursor-pointer rounded-sm border border-[#FBF9F5]/22 bg-transparent px-7 py-3 font-sans text-xs font-medium tracking-[0.16em] text-[#FBF9F5]/85 uppercase transition-colors hover:border-[#C9A45C]/65 hover:text-[#E4C47C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C47C] whitespace-nowrap shrink-0"
            >
              Revoir l’enveloppe
            </button>
          </div>

          <div className="gold-rule mx-auto mt-14 h-px w-36" />
          <p className="mt-6 font-sans text-[11px] tracking-[0.18em] text-[#FBF9F5]/50 uppercase">
            Sénégal · 2027 · Mame Anna Diop
          </p>
        </div>
      </footer>
    </div>
  );
}
