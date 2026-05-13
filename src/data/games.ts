export type Game = {
  slug: string;
  name: string;
  tag: string;
  status: string;
  year: string;
  short: string;
  long: string;
  features: string[];
  tags: string[];
  engine: string;
  platform: string;
  accent: string;
  downloadUrl: string;
  video?: string;
  videoAspect?: 'landscape' | 'portrait';
  team: {
    name: string;
    members: string[];
  };
};

export const games: Game[] = [
  {
    slug: 'roll-of-ruin',
    name: 'Roll of Ruin',
    tag: '3D Survivor · D&D · Средневековье',
    status: 'В разработке',
    year: '2026',
    short:
      '3D-выживалка с видом сверху в средневековом сеттинге. Бросай кубики, прокачивайся и зачищай орды врагов в духе D&D.',
    long:
      'Roll of Ruin — это 3D-выживалка с изометрическим видом, в которой каждое сражение решает не только реакция, но и удачный бросок кубика. Сеттинг — мрачное средневековье с тяжёлыми доспехами, магией и существами из бестиария D&D. Развивай персонажа, собирай билды, ныряй в подземелья и узнавай, насколько далеко тебя унесёт удача.',
    features: [
      'Изометрический 3D-вид, ручная стилизация',
      'Боевая система на основе бросков кубиков (D&D-inspired)',
      'Десятки билдов: оружие, заклинания, реликвии',
      'Прогрессия между забегами и постоянный мета-апгрейд',
      'Тёмное фэнтези и атмосферный саундтрек',
    ],
    tags: ['3D', 'Survivor', 'D&D', 'Top-down', 'Roguelite'],
    engine: 'Unity',
    platform: 'Windows',
    accent: 'linear-gradient(135deg, #7c3aed 0%, #22d3ee 100%)',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1E9PE4RmaXrFlKe464OcqkdbPE6H6r9AS',
    video: '/roll-of-ruin-gameplay.mp4',
    videoAspect: 'landscape',
    team: {
      name: '4epuha inc',
      members: ['Максим Мунтян', 'Ярик Бортник'],
    },
  },
  {
    slug: 'swipe-survivor',
    name: 'Swipe Survivor',
    tag: '2D Survivor · Свайп-механика',
    status: 'В разработке',
    year: '2026',
    short:
      '2D-выживалка, где герой стоит в центре арены и не двигается. Свайп в нужную сторону — удар. Прокачивай уровень и собирай скиллы.',
    long:
      'Swipe Survivor — это динамичная 2D-выживалка с уникальным управлением: герой стоит в центре арены и не может двигаться. На него со всех сторон идут толпы монстров, и единственный способ выжить — свайпать в направлении врагов, нанося удары. С каждым уровнем открываются новые скиллы и пассивки, которые превращают простой свайп в смертоносный танец.',
    features: [
      'Уникальная свайп-механика — управление одним пальцем',
      'Орды врагов и динамичный темп боя',
      'Прокачка уровня и десятки активных и пассивных скиллов',
      'Стилизованная 2D-графика и яркие эффекты',
      'Короткие забеги, удобное управление с одной руки',
    ],
    tags: ['2D', 'Survivor', 'Swipe', 'Roguelite', 'Android'],
    engine: 'Unity',
    platform: 'Android',
    accent: 'linear-gradient(135deg, #f43f5e 0%, #a78bfa 100%)',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1lfB_hQPBbb4i5p7N16RJuDgMMacgtqZl',
    video: '/swipe-survivor-gameplay.mp4',
    videoAspect: 'portrait',
    team: {
      name: 'ahupe4',
      members: ['Илья Глиба', 'Ваня Дондов'],
    },
  },
];

export const getGame = (slug: string) => games.find((g) => g.slug === slug);
