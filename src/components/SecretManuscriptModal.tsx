import { useEffect, useRef, useState } from 'react';
import { AgedParchmentModal } from './AgedParchmentModal';
import { GoldScratchReveal } from './GoldScratchReveal';
import { RealisticWaxSeal } from './RealisticWaxSeal';

interface SecretManuscriptModalProps {
  open: boolean;
  onClose: () => void;
  onSealCrack: (step: 1 | 2 | 3) => void;
  onScratchTick: () => void;
  onScratchRevealed: () => void;
}

const SEAL_PROMPTS = [
  'Brise le sceau doré pour révéler le manuscrit secret',
  'Une fissure s’ouvre… clique encore deux fois',
  'La lumière perce la cire… un dernier clic',
  '',
];

export function SecretManuscriptModal({
  open,
  onClose,
  onSealCrack,
  onScratchTick,
  onScratchRevealed,
}: SecretManuscriptModalProps) {
  const [crackStep, setCrackStep] = useState<0 | 1 | 2 | 3>(0);
  const [unsealed, setUnsealed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) {
      setCrackStep(0);
      setUnsealed(false);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }
  }, [open]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCrack = () => {
    if (crackStep >= 3) return;
    const next = (crackStep + 1) as 1 | 2 | 3;
    setCrackStep(next);
    onSealCrack(next);

    if (next === 3) {
      timerRef.current = window.setTimeout(() => {
        setUnsealed(true);
        timerRef.current = null;
      }, 620);
    }
  };

  return (
    <AgedParchmentModal
      open={open}
      onClose={onClose}
      ariaLabel="Manuscrit secret pour mon Altesse, Mame Anna Diop"
      maxWidthClass="max-w-[780px]"
    >
      {!unsealed ? (
        /* Suspenseful 3-click wax seal ceremony guarding the Secret Manuscript */
        <div className="flex min-h-[380px] flex-col items-center justify-center py-8 text-center text-[#3A210C]">
          <p className="font-sans text-[11px] tracking-[0.22em] text-[#7A4E22] uppercase">
            Lettre scellée · Confidentiel
          </p>
          <h2 className="mt-4 font-script text-4xl leading-snug text-[#4E2216] sm:text-5xl">
            Un secret gardé pour mon Altesse
          </h2>
          <div className="mx-auto my-6 h-px w-28 bg-gradient-to-r from-transparent via-[#7A4E22]/50 to-transparent" />

          <div className="my-4">
            <RealisticWaxSeal
              crackStep={crackStep}
              onCrackClick={handleCrack}
              label="2027"
              sizeClass="h-[124px] w-[124px] sm:h-[138px] sm:w-[138px]"
              ariaLabel="Cliquer trois fois pour briser le sceau du manuscrit secret"
            />
          </div>

          <p
            key={crackStep}
            className="animate-parchment-in mt-6 max-w-sm font-hand text-[22px] italic text-[#5B221B]"
          >
            {SEAL_PROMPTS[crackStep]}
          </p>

          {/* Minimalist 3-dot progress showing the three wax strikes */}
          <div aria-hidden="true" className="mt-5 flex items-center gap-2.5">
            {[1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={`h-2 w-2 rounded-full border border-[#7A4E22]/60 transition-colors duration-300 ${
                  crackStep >= dot ? 'bg-[#7F2D3A] border-[#7F2D3A]' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Revealed Masterpiece Handwritten Manuscript */
        <article className="animate-parchment-in mx-auto max-w-[60ch] text-[#3A210C]">
          <p className="text-center font-sans text-[11px] tracking-[0.22em] text-[#7A4E22] uppercase">
            Manuscrit secret · 2027
          </p>

          <h2 className="mt-4 text-center font-script text-4xl leading-snug text-[#4E2216] sm:text-[56px]">
            À mon étoile, ma reine, mon Altesse
          </h2>

          <div className="mx-auto my-6 h-px w-36 bg-gradient-to-r from-transparent via-[#7A4E22]/55 to-transparent" />

          <div className="space-y-6 font-hand text-[22px] leading-[1.82] text-[#3B220D] sm:text-[24px]">
            <p>
              À toi, mon étoile. Longtemps, mon monde ressemblait à une toile peinte en noir et blanc,
              paisible mais silencieuse. Puis, comme une lueur pâle de clair de lune perçant la brume
              du soir, tu es entrée dans ma vie. Ce ne fut pas seulement une rencontre, ce fut une
              évidence : à cet instant suspendu, quelque chose en moi s’est éveillé, comme si une
              mémoire ancienne, oubliée depuis des siècles, venait de se reconnaître en toi.
            </p>

            <p>
              Je ne sais toujours pas ce que j’ai fait pour mériter une telle grâce, mais une chose est
              certaine : merci. Merci d’être devenue mon matin lumineux, mon trésor et l’amour de ma
              vie. Depuis que je t’ai trouvée, mon cœur bat autrement, avec la certitude douce et
              inébranlable que je ne cesserai jamais de t’aimer.
            </p>

            <p>
              Tu possèdes cette beauté rare et silencieuse qui ne cherche jamais à éblouir par le
              bruit, et qui pourtant bouleverse tout sur son passage. Elle me laisse souvent sans
              mots, fou d’une admiration tranquille dont mon regard ne se lasse jamais. Ta peau porte
              la teinte noble des royaumes anciens que les astres eux mêmes envient en silence, et
              devant tant de majesté, même la lumière du jour semble s’incliner, consciente qu’elle
              ne fait qu’emprunter l’éclat qui t’appartient déjà.
            </p>

            <p>
              Quand je te regarde, tout en toi forme une harmonie parfaite. Ton visage est une promesse
              d’aube où tes joues, douces comme des fraises de velours, réchauffent la nuit. Tes yeux
              magnifiques m’ont transformé en un seul regard, comme un secret réservé aux cœurs
              patients, et dès que tu souris, le soleil paraît se lever de nouveau pour repeindre le
              monde entier d’une alchimie de couleurs.
            </p>

            <p>
              Ta chevelure crépue couronne ton front en spirales libres, pareille à des flammes
              tendres qui murmurent des promesses au vent. Et lorsque tu déposes sur toi ton voile
              doré, le temps s’arrête un instant : l’on dirait une reine descendue d’un songe ancien.
              Ta voix, elle, est une harpe caressée par la brise ; elle apaise mes tempêtes et fait
              fondre mes doutes d’un seul souffle invisible.
            </p>

            <p>
              Jusqu’au moindre geste, tu demeures une œuvre d’élégance. Tes mains racontent la
              tendresse avant même de toucher, et tes ongles teintés d’un rose naturel, pareils à des
              pétales, prolongent cette grâce sans artifice. Ta silhouette juste et harmonieuse
              n’appelle jamais la convoitise, mais le respect et le silence admiratif. Et lorsque tu
              avances, d’une démarche de reine aux pas posés et calmes, tu ne marches pas : tu règnes,
              tu ne te montres pas : tu illumines, tel un poème vivant que la terre aime réciter.
            </p>

            <p>
              Pourtant, Anna, ta plus grande splendeur ne se mesure pas seulement au regard : elle
              rayonne dans la lumière que tu portes à l’intérieur. J’aime autant ton intelligence vive
              et posée, qui donne un sens à mes nuits, que la noblesse de ton cœur. Ce cœur vaste,
              sanctuaire de vérité et de bonté pure, m’a accueilli sans condition et a fait de moi
              l’humble pèlerin de ton univers.
            </p>

            <p>
              Alors j’ai compris qu’il n’y avait nulle logique à expliquer cela, seulement un fil
              invisible tissé dans les recoins secrets de l’existence. Nos deux cœurs, pareils à deux
              astres errants, se sont reconnus et enlacés dans une danse que nul langage ne saurait
              entièrement traduire.
            </p>

            <p>
              C’est pourquoi, en ouvrant cette année 2027, je t’écris avec mon âme pour plume et mon
              amour fidèle pour encre : mon souhait le plus grand est de faire de toi la femme la plus
              heureuse du monde, et pour y parvenir, je ferai tout ce qui est en mon pouvoir. Ton nom,
              Mame Anna Diop, est à jamais gravé en lettres d’or dans chacun de mes battements de cœur.
            </p>

            <p className="pt-2 text-center italic text-[#5B221B]">
              Altesse, je suis tien non par devoir mais par essence ;
              <br />
              gardien de ton sourire, veilleur patient de ta paix,
              <br />
              laissant le ciel te protéger tel un ange qui a trouvé son sens
              <br />
              en découvrant la lumière du tien.
            </p>
          </div>

          <div className="mt-10 text-right">
            <p className="font-hand text-xl text-[#5D3616]">Avec tout mon amour, émerveillé chaque jour,</p>
            <p className="mt-1 font-script text-4xl text-[#4E2216] sm:text-5xl">
              À toi, sous la lune de 2027
            </p>
          </div>

          {/* Realistic brushed gold-foil scratch reveal hiding "Je t'aime" */}
          <GoldScratchReveal
            onScratchTick={onScratchTick}
            onRevealed={onScratchRevealed}
          />
        </article>
      )}
    </AgedParchmentModal>
  );
}
