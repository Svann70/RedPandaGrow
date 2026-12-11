import {
  AccessoryItem,
  DecorItem,
  ExpeditionEncounter,
  ExpeditionGear,
  ExpeditionSnack,
  FoodItem,
  GrowthStage,
  MapMilestone,
  MementoItem,
  MoodId,
  PoseMeta,
  RouteCondition,
} from '../types/game';

export const FOOD_CATALOG: FoodItem[] = [
  {
    id: 'bambu',
    name: 'Bambu Muda',
    description: 'Rebung renyah kesukaan semua Red Panda. Gratis kapan saja.',
    cost: 0,
    hungerGain: 18,
    happinessGain: 6,
    xpGain: 12,
  },
  {
    id: 'apel',
    name: 'Apel Merah',
    description: 'Apel manis segar yang bikin pipinya langsung gembul.',
    cost: 15,
    hungerGain: 28,
    happinessGain: 12,
    xpGain: 20,
  },
  {
    id: 'anggur',
    name: 'Anggur Hutan',
    description: 'Buah kecil berair yang penuh energi buat jalan-jalan.',
    cost: 25,
    hungerGain: 35,
    happinessGain: 16,
    xpGain: 28,
  },
  {
    id: 'kue_madu',
    name: 'Kue Madu',
    description: 'Camilan hangat spesial buatan hutan. Mood langsung naik.',
    cost: 40,
    hungerGain: 45,
    happinessGain: 26,
    xpGain: 42,
  },
];

export const ACCESSORY_CATALOG: AccessoryItem[] = [
  {
    id: 'none',
    name: 'Polos Alami',
    description: 'Bulu merah halus tanpa tambahan apa pun.',
    cost: 0,
  },
  {
    id: 'clover',
    name: 'Daun Semanggi',
    description: 'Daun mungil pembawa keberuntungan di atas kepala.',
    cost: 25,
  },
  {
    id: 'ribbon',
    name: 'Pita Merah Manis',
    description: 'Pita mungil di telinga biar makin menggemaskan.',
    cost: 35,
  },
  {
    id: 'flower_crown',
    name: 'Mahkota Sakura',
    description: 'Rangkaian kelopak merah muda lembut di kepala.',
    cost: 45,
  },
  {
    id: 'scarf',
    name: 'Syal Rajut Krem',
    description: 'Syal hangat untuk angin sore yang sejuk.',
    cost: 55,
  },
  {
    id: 'beret',
    name: 'Baret Stroberi',
    description: 'Topi seniman kecil berwarna beri manis.',
    cost: 75,
  },
  {
    id: 'glasses',
    name: 'Kacamata Bulat',
    description: 'Kacamata tipis yang bikin dia tampak serius tapi lucu.',
    cost: 90,
  },
  {
    id: 'mushroom_hat',
    name: 'Topi Jamur Hutan',
    description: 'Topi bulat polkadot terinspirasi jamur di hutan pinus.',
    cost: 120,
  },
];

export const DECOR_CATALOG: DecorItem[] = [
  {
    id: 'moss_log',
    name: 'Dahan Lumut',
    description: 'Tempat favorit untuk rebahan dan tidur siang.',
    cost: 0,
  },
  {
    id: 'cushion',
    name: 'Bantal Hangat',
    description: 'Bantal kain lembut di sebelah batang kayu.',
    cost: 45,
  },
  {
    id: 'lantern',
    name: 'Lentera Kunang',
    description: 'Lampu kertas hangat yang menyala saat malam tiba.',
    cost: 65,
  },
  {
    id: 'sakura_tree',
    name: 'Pohon Sakura Mini',
    description: 'Pohon berbunga lembut di sudut taman hutan.',
    cost: 95,
  },
  {
    id: 'tent',
    name: 'Tenda Kemah Kain',
    description: 'Tenda kecil nyaman untuk berteduh saat hujan rintik.',
    cost: 130,
  },
  {
    id: 'onsen',
    name: 'Kolam Air Hangat',
    description: 'Kolam batu kecil beruap hangat untuk bersantai.',
    cost: 160,
  },
];

export const MEMENTO_CATALOG: MementoItem[] = [
  {
    id: 'daun_emas',
    name: 'Daun Bambu Emas',
    description: 'Daun bambu berkilau yang dia pilih khusus untukmu.',
    sourceNodeId: 1,
  },
  {
    id: 'jamur_cahaya',
    name: 'Jamur Bercahaya',
    description: 'Jamur mini dari jembatan tua yang berpendar lembut.',
    sourceNodeId: 2,
  },
  {
    id: 'kerikil_hati',
    name: 'Batu Kerikil Hati',
    description: 'Batu sungai halus berbentuk hati dari tepi danau.',
    sourceNodeId: 3,
  },
  {
    id: 'kelopak_sakura',
    name: 'Kelopak Sakura Kering',
    description: 'Kelopak wangi yang tersimpan rapi di balik bulunya.',
    sourceNodeId: 4,
  },
  {
    id: 'handuk_onsen',
    name: 'Handuk Onsen Mini',
    description: 'Handuk kecil lembut beraroma kayu pinus hangat.',
    sourceNodeId: 5,
  },
  {
    id: 'lentera_bintang',
    name: 'Lentera Bintang Kecil',
    description: 'Suvenir paling langka dari puncak tertinggi hutan.',
    sourceNodeId: 6,
  },
];

export const MAP_MILESTONES: MapMilestone[] = [
  {
    id: 1,
    name: 'Lembah Bambu Muda',
    subtitle: 'Jalan santai mencari rebung segar dan kupu-kupu.',
    requiredLevel: 1,
    durationSec: 15,
    coinMin: 25,
    coinMax: 40,
    xpReward: 30,
    mementoId: 'daun_emas',
    storySnippet: 'Mengejar kupu-kupu kuning di antara rumpun bambu muda.',
  },
  {
    id: 2,
    name: 'Jembatan Lumut',
    subtitle: 'Menyeberangi sungai jernih beralas lumut empuk.',
    requiredLevel: 2,
    durationSec: 30,
    coinMin: 40,
    coinMax: 60,
    xpReward: 48,
    mementoId: 'jamur_cahaya',
    storySnippet: 'Menemukan jamur kecil yang bersinar lembut di bawah jembatan.',
  },
  {
    id: 3,
    name: 'Danau Awan Tenang',
    subtitle: 'Melihat pantulan awan putih di permukaan air biru.',
    requiredLevel: 4,
    durationSec: 45,
    coinMin: 55,
    coinMax: 80,
    xpReward: 70,
    mementoId: 'kerikil_hati',
    storySnippet: 'Mengumpulkan batu kerikil halus sambil mencelupkan ekornya.',
  },
  {
    id: 4,
    name: 'Bukit Sakura',
    subtitle: 'Lari kecil di atas karpet kelopak bunga merah muda.',
    requiredLevel: 6,
    durationSec: 60,
    coinMin: 75,
    coinMax: 105,
    xpReward: 95,
    mementoId: 'kelopak_sakura',
    storySnippet: 'Berguling-guling di rumput sampai kepalanya penuh kelopak sakura.',
  },
  {
    id: 5,
    name: 'Pemandian Air Panas',
    subtitle: 'Berendam hangat ditemani kabut pegunungan.',
    requiredLevel: 9,
    durationSec: 90,
    coinMin: 105,
    coinMax: 145,
    xpReward: 130,
    mementoId: 'handuk_onsen',
    storySnippet: 'Mengantuk di tepi kolam hangat dengan handuk kecil di kepala.',
  },
  {
    id: 6,
    name: 'Puncak Bintang Hutan',
    subtitle: 'Menatap langit malam paling jernih bersama kunang-kunang.',
    requiredLevel: 12,
    durationSec: 120,
    coinMin: 140,
    coinMax: 195,
    xpReward: 180,
    mementoId: 'lentera_bintang',
    storySnippet: 'Menghitung bintang jatuh dan menyimpan doa kecil untukmu.',
  },
];

export const POSE_META: PoseMeta[] = [
  {
    id: 'idle',
    title: 'Duduk Manis',
    description: 'Pose santai sambil menggoyangkan ekor belangnya.',
  },
  {
    id: 'wave_hello',
    title: 'Sapa Manis',
    description: 'Melambaikan tangan mungil dengan senyum paling ramah.',
  },
  {
    id: 'play_happy',
    title: 'Sorak Ceria',
    description: 'Melompat gembira sambil mengayunkan tongkat bintang.',
  },
  {
    id: 'explore',
    title: 'Penjelajah Hutan',
    description: 'Siap berjalan jauh membawa tas daun dan tongkat kayu.',
  },
  {
    id: 'threat',
    title: 'Pose Seram Menggemas',
    description: 'Berdiri tegak mengangkat dua tangan mungil supaya terlihat tinggi.',
  },
  {
    id: 'sploot',
    title: 'Rebahan Gepeng',
    description: 'Tengkurap rata di lantai saking nyamannya.',
  },
  {
    id: 'nap',
    title: 'Tidur di Dahan',
    description: 'Menggantung manja di atas batang kayu dengan mata terpejam.',
  },
  {
    id: 'roll',
    title: 'Guling Gembira',
    description: 'Berguling telentang sambil melambaikan keempat kakinya.',
  },
  {
    id: 'eat',
    title: 'Ngemil Lahap',
    description: 'Memegang camilan dengan dua tangan mungil sambil mengunyah.',
  },
  {
    id: 'hug_tail',
    title: 'Peluk Ekor Sendiri',
    description: 'Meringkuk memeluk ekor tebalnya seperti bantal bulu.',
  },
  {
    id: 'peek',
    title: 'Mengintip Malu',
    description: 'Menyembul pelan dari balik kayu sambil menatapmu.',
  },
];

export const MOOD_OPTIONS: {
  id: MoodId;
  label: string;
  pandaReply: string;
}[] = [
  {
    id: 'senang',
    label: 'Lagi Senang',
    pandaReply: 'Ikut senang sekali! Hari ini kita rayakan dengan guling-guling di rumput.',
  },
  {
    id: 'santai',
    label: 'Tenang & Santai',
    pandaReply: 'Enaknya duduk bareng sambil dengar angin hutan yang pelan.',
  },
  {
    id: 'capek',
    label: 'Agak Capek',
    pandaReply: 'Sini istirahat dulu, tidak usah buru-buru. Kamu sudah hebat hari ini.',
  },
  {
    id: 'kangen',
    label: 'Lagi Kangen',
    pandaReply: 'Peluk virtual paling hangat sudah dikirim! Buka juga surat manismu kalau ada waktu.',
  },
  {
    id: 'peluk',
    label: 'Butuh Pelukan',
    pandaReply: 'Ekor tebal siap jadi bantal! Peluk erat sampai hatimu hangat lagi.',
  },
];

export const EXPEDITION_LOGS: string[] = [
  'Melompat kecil melewati akar pohon berlumut yang empuk.',
  'Mengendus bunga hutan sambil menggoyangkan ekor belangnya.',
  'Berhenti sebentar melihat kupu-kupu kuning menari di daun.',
  'Menyusuri tepi sungai jernih sambil membawa tongkat kayunya.',
  'Mengumpulkan kerikil lucu untuk oleh-oleh pulang nanti.',
  'Mendengar suara angin sore yang sejuk di puncak bukit.',
  'Mengecek isi tas daunnya biar tidak ada camilan yang tertinggal.',
  'Hampir sampai tujuan, semangat jalannya makin kencang!',
];

export const EXPEDITION_SNACKS: ExpeditionSnack[] = [
  {
    id: 'rebung_cepat',
    name: 'Rebung Cepat',
    effectLabel: '-20% durasi jalan',
    cost: 0,
  },
  {
    id: 'apel_madu',
    name: 'Apel Madu',
    effectLabel: '+30% Koin Bambu',
    cost: 10,
  },
  {
    id: 'kue_beri',
    name: 'Kue Beri',
    effectLabel: '+40% XP & Suvenir',
    cost: 15,
  },
];

export const EXPEDITION_GEAR: ExpeditionGear[] = [
  {
    id: 'kompas_daun',
    name: 'Kompas Daun',
    effectLabel: 'Buka jalur rahasia',
  },
  {
    id: 'keranjang_anyam',
    name: 'Keranjang Anyam',
    effectLabel: '+12 Koin temuan',
  },
  {
    id: 'payung_jamur',
    name: 'Payung Jamur',
    effectLabel: 'Hemat energi & +XP',
  },
];

export const ROUTE_CONDITIONS: RouteCondition[] = [
  {
    id: 'angin_sejuk',
    name: 'Angin Sejuk',
    effectLabel: 'Langkah lebih ringan (-15% waktu)',
  },
  {
    id: 'gerimis_lumut',
    name: 'Gerimis Lumut',
    effectLabel: 'Udara segar (+10 XP)',
  },
  {
    id: 'pelangi_lembah',
    name: 'Pelangi Lembah',
    effectLabel: 'Keberuntungan ekstra (+12 Koin)',
  },
  {
    id: 'hujan_kelopak',
    name: 'Hujan Kelopak',
    effectLabel: 'Suasana hangat (+15% Koin & XP)',
  },
];

export const EXPEDITION_ENCOUNTERS: ExpeditionEncounter[] = [
  {
    id: 'tupai_kenari',
    title: 'Bertemu Tupai Penjaga',
    story: 'Seekor tupai kecil melambai dari balik pohon sambil memegang kacang kenari berkilau.',
    choices: [
      {
        label: 'Tukar dengan camilan',
        hint: '+15 Koin',
        coinBonus: 15,
        xpBonus: 8,
        speedSec: 0,
        energyDelta: 0,
        outcomeText: 'Tupai senang sekali dan menghadiahkan 15 Koin Bambu!',
      },
      {
        label: 'Ajak main kejar-kejaran',
        hint: '+18 XP, -3d',
        coinBonus: 4,
        xpBonus: 18,
        speedSec: 3,
        energyDelta: -3,
        outcomeText: 'Berlari gembira bareng tupai bikin langkah makin cepat!',
      },
      {
        label: 'Ikuti petunjuk Kompas Daun',
        hint: 'Jalur Rahasia: +25 Koin, +15 XP',
        requiresGear: 'kompas_daun',
        coinBonus: 25,
        xpBonus: 15,
        speedSec: 4,
        energyDelta: 4,
        outcomeText: 'Kompas Daun mengarah ke peti kayu kecil berisi harta hutan!',
      },
    ],
  },
  {
    id: 'simpang_pelangi',
    title: 'Persimpangan Jembatan Pelangi',
    story: 'Ada dua jalan setapak: jembatan bambu pendek atau jalan taman bunga yang wangi.',
    choices: [
      {
        label: 'Lewati jembatan cepat',
        hint: '-5 detik, +10 XP',
        coinBonus: 5,
        xpBonus: 10,
        speedSec: 5,
        energyDelta: -2,
        outcomeText: 'Menyeberang jembatan bambu dengan lincah dan hemat waktu!',
      },
      {
        label: 'Petik buah di taman bunga',
        hint: '+18 Koin, +5 Energi',
        coinBonus: 18,
        xpBonus: 6,
        speedSec: 0,
        energyDelta: 5,
        outcomeText: 'Berhasil mengumpulkan koin dan buah manis di taman bunga!',
      },
      {
        label: 'Terobos jalan pintas Kompas',
        hint: 'Jalur Rahasia: +22 Koin, -5d',
        requiresGear: 'kompas_daun',
        coinBonus: 22,
        xpBonus: 14,
        speedSec: 5,
        energyDelta: 0,
        outcomeText: 'Jalan rahasia di balik semak bambu mengantar langsung ke dekat tujuan!',
      },
    ],
  },
  {
    id: 'kupu_emas',
    title: 'Kupu-Kupu Emas Melintas',
    story: 'Seekor kupu-kupu bersayap emas terbang pelan di depan hidung mungilnya.',
    choices: [
      {
        label: 'Ikuti arah terbangnya',
        hint: '+20 Koin, +10 XP',
        coinBonus: 20,
        xpBonus: 10,
        speedSec: 2,
        energyDelta: 0,
        outcomeText: 'Kupu-kupu emas menunjukkan rumpun bambu penuh koin!',
      },
      {
        label: 'Sapa ramah lalu lanjut',
        hint: '+14 XP, +6 Energi',
        coinBonus: 8,
        xpBonus: 14,
        speedSec: 3,
        energyDelta: 6,
        outcomeText: 'Kupu-kupu hinggap di telinga sebentar lalu memberi semangat!',
      },
      {
        label: 'Petakan rute dengan Kompas',
        hint: 'Jalur Rahasia: +28 Koin',
        requiresGear: 'kompas_daun',
        coinBonus: 28,
        xpBonus: 16,
        speedSec: 4,
        energyDelta: 3,
        outcomeText: 'Rute emas tercatat rapi di peta! Hadiah koin berlipat!',
      },
    ],
  },
  {
    id: 'mata_air',
    title: 'Mata Air Jernih Pegunungan',
    story: 'Suara gemericik air jernih terdengar menenangkan di sisi jalan setapak.',
    choices: [
      {
        label: 'Minum air segar dulu',
        hint: '+10 Energi, +12 XP',
        coinBonus: 6,
        xpBonus: 12,
        speedSec: 2,
        energyDelta: 10,
        outcomeText: 'Segarnya air pegunungan bikin energi langsung pulih!',
      },
      {
        label: 'Cari kerikil berkilau di tepi',
        hint: '+18 Koin',
        coinBonus: 18,
        xpBonus: 8,
        speedSec: 0,
        energyDelta: 0,
        outcomeText: 'Menemukan koin dan kerikil cantik di dasar air jernih!',
      },
      {
        label: 'Cek sumber rahasia Kompas',
        hint: 'Jalur Rahasia: +24 Koin, +18 XP',
        requiresGear: 'kompas_daun',
        coinBonus: 24,
        xpBonus: 18,
        speedSec: 4,
        energyDelta: 6,
        outcomeText: 'Kompas membawa ke mata air tersembunyi yang sangat indah!',
      },
    ],
  },
];

export interface GrowthStageMeta {
  stage: GrowthStage;
  label: string;
  minLv: number;
  maxLv: number | null;
  description: string;
  perkLabel: string;
  portraitSrc: string;
}

export const GROWTH_STAGES_META: GrowthStageMeta[] = [
  {
    stage: 'cub',
    label: 'Bayi Mungil',
    minLv: 1,
    maxLv: 3,
    description: 'Baru belajar berjalan dengan pipi merona dan ekor belang mungil.',
    perkLabel: 'Tahap Awal: Imut & butuh banyak elusan',
    portraitSrc: '/assets/panda/stages/cub/idle.png',
  },
  {
    stage: 'playful',
    label: 'Panda Lincah',
    minLv: 4,
    maxLv: 7,
    description: 'Makin lincah berlari, melompat ceria, dan pandai bergaya dengan semua outfit.',
    perkLabel: 'Buka pose lincah & jalur Danau Awan',
    portraitSrc: '/assets/panda/idle.png',
  },
  {
    stage: 'fluffy',
    label: 'Ekor Mengembang',
    minLv: 8,
    maxLv: 11,
    description: 'Ekornya mengembang super empuk dan bulunya makin berkilau hangat.',
    perkLabel: 'Bonus +10% XP dari elus & camilan',
    portraitSrc: '/assets/panda/stages/fluffy/idle.png',
  },
  {
    stage: 'guardian',
    label: 'Penjaga Hutan',
    minLv: 12,
    maxLv: null,
    description: 'Red Panda dewasa agung bermahkota tunas emas dengan aura kunang-kunang.',
    perkLabel: 'Bonus +20% Koin Bambu dari aktivitas',
    portraitSrc: '/assets/panda/stages/guardian/idle.png',
  },
];

export function xpNeededForLevel(level: number): number {
  return 60 + (level - 1) * 35;
}

export function getGrowthStage(level: number): {
  stage: GrowthStage;
  label: string;
} {
  if (level <= 3) return { stage: 'cub', label: 'Bayi Mungil' };
  if (level <= 7) return { stage: 'playful', label: 'Panda Lincah' };
  if (level <= 11) return { stage: 'fluffy', label: 'Ekor Mengembang' };
  return { stage: 'guardian', label: 'Penjaga Hutan' };
}

export function getNextStageInfo(level: number): {
  next: GrowthStageMeta;
  levelsLeft: number;
} | null {
  const next = GROWTH_STAGES_META.find((m) => m.minLv > level);
  if (!next) return null;
  return { next, levelsLeft: next.minLv - level };
}
