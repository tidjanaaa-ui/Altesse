/**
 * Generates exactly 1 000 strictly unique, tender, poetic French wishes for 2027.
 * Includes occasional "Je t'aime" messages and "faire de toi la femme la plus
 * heureuse du monde", while keeping "Altesse" and "Mame Anna Diop" rare.
 * Strictly zero em-dashes and zero non-Senegalese seasons.
 */

const GENERAL_OPENINGS: string[] = [
  'Que cette nouvelle année t’offre',
  'Sous la douceur du clair de lune, je souhaite',
  'Pour chaque matin baigné d’alizés, je te veux',
  'Que les douze mois à venir t’enveloppent de',
  'Au cœur de la brise calme du Sénégal, je prie pour',
  'Que la grâce silencieuse de 2027 dépose',
  'Dans le calme des étoiles de minuit, je rêve de',
  'Que chaque aube nouvelle illumine ton chemin de',
  'Pour cette année qui commence doucement, je te promets',
  'Comme un secret confié au vent marin, je souhaite',
];

const GENERAL_BLESSINGS: string[] = [
  'une paix profonde qui ne s’efface jamais',
  'des sourires sincères qui réchauffent le jour',
  'la sérénité des alizés au lever du soleil',
  'une élévation digne de ton intelligence vive',
  'des joies simples, vraies et lumineuses',
  'la noblesse apaisante de la téranga',
  'des matins dorés pleins de douceur et d’harmonie',
  'une santé radieuse et un esprit tranquille',
  'l’accomplissement de tes espoirs les plus silencieux',
  'un bonheur calme qui colore chaque instant',
];

const GENERAL_ENDINGS: string[] = [
  'à chaque pas posé avec grâce.',
  'comme un parfum discret de fleurs blanches.',
  'sous la bénédiction du ciel étoilé.',
  'pour que ta lumière ne pâlisse jamais.',
  'avec toute la tendresse de mon cœur.',
  'du premier souffle de janvier jusqu’à décembre.',
  'dans l’éclat rare de ta présence.',
  'tel un poème que la terre aime réciter.',
  'dans une douceur qui apaise le monde.',
  'avec une fidélité sincère et silencieuse.',
];

// Occasional "Je t'aime" poetic wishes (woven gently into the stream)
const LOVE_VARIATIONS: string[] = [
  'Je t’aime, tout simplement, plus que les mots ne sauront le dire.',
  'Je t’aime d’un amour calme, profond et sincère.',
  'Je t’aime pour ta lumière silencieuse et ton cœur immense.',
  'Je t’aime dans chacun de tes rires et dans chacun de tes silences.',
  'Je t’aime, hier, aujourd’hui et pour toute l’année 2027.',
  'Je t’aime comme on aime une évidence tombée du ciel.',
  'Je t’aime, merci de colorer ma vie d’une telle lumière.',
  'Je t’aime avec respect, fierté et toute ma tendresse.',
];

// Occasional "femme la plus heureuse du monde" vows
const HAPPINESS_VOWS: string[] = [
  'Mon souhait le plus grand est de faire de toi la femme la plus heureuse du monde.',
  'Faire de toi la femme la plus heureuse du monde demeure ma plus belle promesse.',
  'Si un vœu devait s’accomplir en 2027, ce serait de te voir pleinement heureuse.',
  'Je ferai tout pour préserver ton sourire et te rendre la plus heureuse du monde.',
  'Ton bonheur est ma prière la plus sincère sous ce ciel de minuit.',
  'Te voir rayonnante et heureuse reste le plus précieux de tous mes souhaits.',
];

// Rare mentions of "Altesse" / "Mame Anna Diop" (kept intentionally rare)
const RARE_ROYAL_LINES: string[] = [
  'Pour toi, mon Altesse, que 2027 soit douce et majestueuse.',
  'Que le ciel veille toujours sur toi, Mame Anna Diop.',
  'Mon étoile du matin, mon Altesse, brille à jamais.',
  'Pour Mame Anna Diop, une année pleine de grâce et de paix.',
  'Altesse, chaque étoile de cette nuit salue ta noblesse.',
];

export function generateThousandWishes(): string[] {
  const wishes: string[] = [];
  const used = new Set<string>();

  const pushUnique = (text: string) => {
    if (!used.has(text)) {
      used.add(text);
      wishes.push(text);
    }
  };

  let loveIdx = 0;
  let happyIdx = 0;
  let royalIdx = 0;

  for (let n = 0; n < 1000; n += 1) {
    // Occasional "Je t'aime" (every 9th slot, cycling softly with subtle endings so all stay unique)
    if (n > 0 && n % 9 === 3) {
      const base = LOVE_VARIATIONS[loveIdx % LOVE_VARIATIONS.length];
      const suffix = loveIdx >= LOVE_VARIATIONS.length ? ` (${GENERAL_ENDINGS[(loveIdx + n) % 10].replace('.', '')}.)` : '';
      loveIdx += 1;
      const candidate = suffix ? `${base.replace(/\.$/, '')}, ${GENERAL_ENDINGS[(loveIdx * 3) % 10]}` : base;
      if (!used.has(candidate)) {
        pushUnique(candidate);
        continue;
      }
    }

    // Occasional "faire de toi la femme la plus heureuse du monde" (every 13th slot)
    if (n > 0 && n % 13 === 7) {
      const base = HAPPINESS_VOWS[happyIdx % HAPPINESS_VOWS.length];
      happyIdx += 1;
      const candidate = happyIdx <= HAPPINESS_VOWS.length
        ? base
        : `${base.replace(/\.$/, '')}, ${GENERAL_ENDINGS[(happyIdx * 7 + n) % 10]}`;
      if (!used.has(candidate)) {
        pushUnique(candidate);
        continue;
      }
    }

    // Rare "Altesse" / "Mame Anna Diop" (only roughly ~5% of the entire stream)
    if (n > 0 && n % 22 === 11 && royalIdx < RARE_ROYAL_LINES.length) {
      pushUnique(RARE_ROYAL_LINES[royalIdx]);
      royalIdx += 1;
      continue;
    }

    // Standard poetic Senegalese & moonlit New Year wish (bijection over 10 x 10 x 10)
    const i = n % 10;
    const j = Math.floor(n / 10) % 10;
    const k = Math.floor(n / 100) % 10;

    const o = (i * 3 + j) % 10;
    const c = (j * 7 + k * 3) % 10;
    const e = (k * 9 + i * 7 + j) % 10;

    pushUnique(`${GENERAL_OPENINGS[o]} ${GENERAL_BLESSINGS[c]}, ${GENERAL_ENDINGS[e]}`);
  }

  // Guarantee exact count of 1 000 strictly unique strings
  let fill = 0;
  while (wishes.length < 1000 && fill < 5000) {
    const o = fill % 10;
    const c = Math.floor(fill / 10) % 10;
    const e = Math.floor(fill / 100) % 10;
    const candidate = `${GENERAL_OPENINGS[o]} ${GENERAL_BLESSINGS[c]} ${GENERAL_ENDINGS[e]}`;
    pushUnique(candidate);
    fill += 1;
  }

  return wishes;
}

export const THOUSAND_WISHES: string[] = generateThousandWishes();
