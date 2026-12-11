export type PandaPose =
  | 'idle'
  | 'wave_hello'
  | 'play_happy'
  | 'explore'
  | 'threat'
  | 'sploot'
  | 'nap'
  | 'roll'
  | 'eat'
  | 'hug_tail'
  | 'peek';

export type GrowthStage = 'cub' | 'playful' | 'fluffy' | 'guardian';

export type WeatherMode = 'auto' | 'sunny' | 'sakura' | 'rain' | 'night';

export type MoodId = 'senang' | 'santai' | 'capek' | 'kangen' | 'peluk';

export type ExpeditionSnackId = 'rebung_cepat' | 'apel_madu' | 'kue_beri';
export type ExpeditionGearId = 'kompas_daun' | 'keranjang_anyam' | 'payung_jamur';
export type RouteConditionId =
  | 'angin_sejuk'
  | 'gerimis_lumut'
  | 'pelangi_lembah'
  | 'hujan_kelopak';

export interface ExpeditionSnack {
  id: ExpeditionSnackId;
  name: string;
  effectLabel: string;
  cost: number;
}

export interface ExpeditionGear {
  id: ExpeditionGearId;
  name: string;
  effectLabel: string;
}

export interface RouteCondition {
  id: RouteConditionId;
  name: string;
  effectLabel: string;
}

export interface EncounterChoice {
  label: string;
  hint: string;
  requiresGear?: ExpeditionGearId;
  coinBonus: number;
  xpBonus: number;
  speedSec: number;
  energyDelta: number;
  outcomeText: string;
}

export interface ExpeditionEncounter {
  id: string;
  title: string;
  story: string;
  choices: EncounterChoice[];
}

export type NavTab = 'habitat' | 'map' | 'games' | 'wardrobe' | 'memories';

export type AccessoryId =
  | 'none'
  | 'flower_crown'
  | 'clover'
  | 'scarf'
  | 'beret'
  | 'glasses'
  | 'ribbon'
  | 'mushroom_hat';

export type DecorId =
  | 'moss_log'
  | 'cushion'
  | 'lantern'
  | 'sakura_tree'
  | 'tent'
  | 'onsen';

export type FoodId = 'bambu' | 'apel' | 'anggur' | 'kue_madu';

export interface FoodItem {
  id: FoodId;
  name: string;
  description: string;
  cost: number;
  hungerGain: number;
  happinessGain: number;
  xpGain: number;
}

export interface AccessoryItem {
  id: AccessoryId;
  name: string;
  description: string;
  cost: number;
}

export interface DecorItem {
  id: DecorId;
  name: string;
  description: string;
  cost: number;
}

export interface MementoItem {
  id: string;
  name: string;
  description: string;
  sourceNodeId: number;
}

export interface MapMilestone {
  id: number;
  name: string;
  subtitle: string;
  requiredLevel: number;
  durationSec: number;
  coinMin: number;
  coinMax: number;
  xpReward: number;
  mementoId: string;
  storySnippet: string;
}

export interface PoseMeta {
  id: PandaPose;
  title: string;
  description: string;
}

export interface LoveNote {
  id: string;
  title: string;
  body: string;
  unlockType: 'always' | 'level' | 'expeditions' | 'poses' | 'mementos' | 'streak';
  unlockTarget: number;
  unlockLabel: string;
  isCustom?: boolean;
}

export interface DailyQuest {
  id: string;
  type: 'pet' | 'feed' | 'game' | 'expedition' | 'mood';
  title: string;
  target: number;
  progress: number;
  rewardCoins: number;
  rewardXp: number;
  claimed: boolean;
}

export interface DiaryEntry {
  id: string;
  dateLabel: string;
  title: string;
  body: string;
  category: 'care' | 'expedition' | 'milestone' | 'mood' | 'welcome';
}

export interface ActiveExpedition {
  nodeId: number;
  startedAt: number;
  endsAt: number;
  snackId: ExpeditionSnackId;
  gearId: ExpeditionGearId;
  conditionId: RouteConditionId;
  synergyActive: boolean;
  bonusCoins: number;
  bonusXp: number;
  pendingEncounterId: string | null;
  encounterResolved: boolean;
  encounterOutcome: string | null;
}

export interface WelcomeBackGift {
  hoursAway: number;
  coins: number;
  message: string;
}

export interface GameState {
  onboarded: boolean;
  pandaName: string;
  recipientName: string;
  senderName: string;
  level: number;
  xp: number;
  coins: number;
  hunger: number;
  happiness: number;
  energy: number;
  currentPose: PandaPose;
  unlockedPoses: PandaPose[];
  equippedAccessory: AccessoryId;
  ownedAccessories: AccessoryId[];
  equippedDecor: DecorId[];
  ownedDecor: DecorId[];
  unlockedMementos: string[];
  nodeStars: Record<number, number>;
  expeditionsCompleted: number;
  activeExpedition: ActiveExpedition | null;
  lastVisitAt: number;
  lastDateKey: string;
  streakDays: number;
  graceUsedDate: string | null;
  lastMoodDate: string | null;
  lastMoodId: MoodId | null;
  dailyQuests: DailyQuest[];
  loveNotes: LoveNote[];
  readLoveNoteIds: string[];
  diary: DiaryEntry[];
  bestCatchScore: number;
  bestWordScore: number;
  weatherMode: WeatherMode;
  musicVolume: number;
  sfxVolume: number;
  motionPaused: boolean;
  totalPets: number;
  totalFeeds: number;
}
