export interface SenegalMonth {
  index: number;
  number: string;
  name: string;
  season: 'Saison sèche' | 'Fin de saison sèche' | 'Hivernage' | "Fin d'hivernage";
  seasonDetail: string;
  promise: string;
  highlight?: string;
  isBirthdayMonth?: boolean;
}

export const SENEGAL_MONTHS: SenegalMonth[] = [
  {
    index: 1,
    number: '01',
    name: 'Janvier',
    season: 'Saison sèche',
    seasonDetail: 'Brise fraîche des alizés',
    promise:
      'En janvier, je célèbre ta naissance sous le ciel clair du Sénégal. Une double lumière ouvre notre année : celle de 2027 et celle du 5 janvier, jour béni où le monde a reçu mon Altesse.',
    highlight: '5 janv.',
    isBirthdayMonth: true,
  },
  {
    index: 2,
    number: '02',
    name: 'Février',
    season: 'Saison sèche',
    seasonDetail: 'Douceur du littoral',
    promise:
      'Que février prolonge le calme des alizés dans ta vie. Je te promets des attentions silencieuses, des mots choisis avec soin et ma présence fidèle auprès de toi.',
  },
  {
    index: 3,
    number: '03',
    name: 'Mars',
    season: 'Saison sèche',
    seasonDetail: 'Soleil d’or et ciel limpide',
    promise:
      'Que mars éclaire chacun de tes projets avec la clarté du soleil sénégalais. Je t’accompagnerai dans toutes tes ambitions avec fierté et admiration.',
  },
  {
    index: 4,
    number: '04',
    name: 'Avril',
    season: 'Saison sèche',
    seasonDetail: 'Lumière franche et téranga',
    promise:
      'En avril, je te souhaite la paix des foyers heureux et l’élan de la téranga. Que ton rire continue d’adoucir mes journées comme une brise venue de la mer.',
  },
  {
    index: 5,
    number: '05',
    name: 'Mai',
    season: 'Saison sèche',
    seasonDetail: 'Temps des mangues dorées',
    promise:
      'Mai est le mois des mangues sucrées et des couleurs généreuses. Je te promets une année tout aussi riche en saveurs, en rires complices et en petites fêtes partagées.',
  },
  {
    index: 6,
    number: '06',
    name: 'Juin',
    season: 'Fin de saison sèche',
    seasonDetail: 'Chaleur paisible avant les pluies',
    promise:
      'Alors que s’annonce la fin de saison sèche, que ton cœur reste toujours au frais de ma tendresse. Je te souhaite la patience des grands arbres et la beauté des couchers de soleil.',
  },
  {
    index: 7,
    number: '07',
    name: 'Juillet',
    season: 'Hivernage',
    seasonDetail: 'Bénédiction des premières pluies',
    promise:
      'Juillet apporte l’hivernage et l’odeur bienfaisante de la terre arrosée. Comme cette pluie qui renouvelle tout, je prie pour qu’une grâce immense arrose tes rêves.',
  },
  {
    index: 8,
    number: '08',
    name: 'Août',
    season: 'Hivernage',
    seasonDetail: 'Averses fertiles et renouveau',
    promise:
      'Sous les nuages généreux du mois d’août, que chaque effort que tu sèmes prenne racine. Je te serai toujours un abri sûr, calme et sincère.',
  },
  {
    index: 9,
    number: '09',
    name: 'Septembre',
    season: 'Hivernage',
    seasonDetail: 'Dernières pluies d’abondance',
    promise:
      'En septembre, la nature verdit et rayonne après la bénédiction de l’hivernage. Je te souhaite de récolter la joie pure que tu offres si facilement autour de toi.',
  },
  {
    index: 10,
    number: '10',
    name: 'Octobre',
    season: "Fin d'hivernage",
    seasonDetail: 'Air apaisé et ciels cuivrés',
    promise:
      'Avec la fin d’hivernage viennent des crépuscules d’une rare élégance. Je te promets des moments suspendus où seul compte le bonheur d’être ensemble.',
  },
  {
    index: 11,
    number: '11',
    name: 'Novembre',
    season: 'Saison sèche',
    seasonDetail: 'Retour de la brise légère',
    promise:
      'Novembre ramène la douceur des alizés et des soirées paisibles. Que ce mois consolide tes victoires et multiplie les raisons de sourire.',
  },
  {
    index: 12,
    number: '12',
    name: 'Décembre',
    season: 'Saison sèche',
    seasonDetail: 'Nuits étoilées de fin d’année',
    promise:
      'En décembre, lorsque nous regarderons l’année écoulée sous le ciel velours du Sénégal, je veux pouvoir te redire combien je suis reconnaissant de t’aimer, mon Altesse.',
  },
];
