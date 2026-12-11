import { DEFAULT_LOVE_NOTES } from '../data/loveNotes';
import { DailyQuest, GameState, LoveNote, WelcomeBackGift } from '../types/game';

const STORAGE_KEY = 'redpandagrow_state_v1';

export function getLocalDateKey(ts = Date.now()): string {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatIndonesianDate(ts = Date.now()): string {
  return new Date(ts).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function createDailyQuests(dateKey: string): DailyQuest[] {
  return [
    {
      id: `${dateKey}_pet`,
      type: 'pet',
      title: 'Elus Red Panda 3 kali',
      target: 3,
      progress: 0,
      rewardCoins: 20,
      rewardXp: 18,
      claimed: false,
    },
    {
      id: `${dateKey}_feed`,
      type: 'feed',
      title: 'Beri makan camilan 1 kali',
      target: 1,
      progress: 0,
      rewardCoins: 18,
      rewardXp: 16,
      claimed: false,
    },
    {
      id: `${dateKey}_game`,
      type: 'game',
      title: 'Mainkan 1 mini-game seru',
      target: 1,
      progress: 0,
      rewardCoins: 28,
      rewardXp: 24,
      claimed: false,
    },
  ];
}

export interface GiftPayload {
  pandaName?: string;
  recipientName?: string;
  senderName?: string;
  customNotes?: LoveNote[];
}

export function encodeGiftLink(payload: GiftPayload): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  const base64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#gift=${base64}`;
}

export function decodeGiftHash(): GiftPayload | null {
  try {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#gift=')) return null;
    const raw = hash.slice(6).replace(/-/g, '+').replace(/_/g, '/');
    const pad = raw.length % 4 === 0 ? '' : '='.repeat(4 - (raw.length % 4));
    const bin = atob(raw + pad);
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as GiftPayload;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function createInitialGameState(): GameState {
  const now = Date.now();
  const today = getLocalDateKey(now);
  const gift = decodeGiftHash();

  let notes = [...DEFAULT_LOVE_NOTES];
  if (gift?.customNotes && Array.isArray(gift.customNotes) && gift.customNotes.length > 0) {
    const existingIds = new Set(notes.map((n) => n.id));
    const merged = notes.map((n) => {
      const override = gift.customNotes?.find((c) => c.id === n.id);
      return override ? { ...n, ...override } : n;
    });
    const extras = gift.customNotes.filter((c) => !existingIds.has(c.id));
    notes = [...merged, ...extras];
  }

  return {
    onboarded: false,
    pandaName: gift?.pandaName?.trim() || 'Mochi',
    recipientName: gift?.recipientName?.trim() || '',
    senderName: gift?.senderName?.trim() || '',
    level: 1,
    xp: 0,
    coins: 65,
    hunger: 82,
    happiness: 88,
    energy: 86,
    currentPose: 'idle',
    unlockedPoses: ['idle', 'peek', 'wave_hello'],
    equippedAccessory: 'none',
    ownedAccessories: ['none'],
    equippedDecor: ['moss_log'],
    ownedDecor: ['moss_log'],
    unlockedMementos: [],
    nodeStars: {},
    expeditionsCompleted: 0,
    activeExpedition: null,
    lastVisitAt: now,
    lastDateKey: today,
    streakDays: 1,
    graceUsedDate: null,
    lastMoodDate: null,
    lastMoodId: null,
    dailyQuests: createDailyQuests(today),
    loveNotes: notes,
    readLoveNoteIds: [],
    diary: [
      {
        id: `diary_init_${now}`,
        dateLabel: formatIndonesianDate(now),
        title: 'Hari Pertama di Hutan Kecil',
        body: 'Seekor Red Panda mungil mengintip malu dari balik batang kayu, siap menjadi teman mainmu.',
        category: 'welcome',
      },
    ],
    bestCatchScore: 0,
    bestWordScore: 0,
    weatherMode: 'auto',
    musicVolume: 0.3,
    sfxVolume: 0.65,
    motionPaused: false,
    totalPets: 0,
    totalFeeds: 0,
  };
}

export function loadGameState(): {
  state: GameState;
  welcomeGift: WelcomeBackGift | null;
} {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: createInitialGameState(), welcomeGift: null };
    }
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const fallback = createInitialGameState();
    const state: GameState = {
      ...fallback,
      ...parsed,
      unlockedPoses: parsed.unlockedPoses?.length ? parsed.unlockedPoses : fallback.unlockedPoses,
      ownedAccessories: parsed.ownedAccessories?.length
        ? parsed.ownedAccessories
        : fallback.ownedAccessories,
      ownedDecor: parsed.ownedDecor?.length ? parsed.ownedDecor : fallback.ownedDecor,
      equippedDecor: parsed.equippedDecor?.length ? parsed.equippedDecor : fallback.equippedDecor,
      loveNotes: parsed.loveNotes?.length ? parsed.loveNotes : fallback.loveNotes,
      diary: parsed.diary?.length ? parsed.diary : fallback.diary,
      dailyQuests: parsed.dailyQuests?.length ? parsed.dailyQuests : fallback.dailyQuests,
    };

    const now = Date.now();
    const hoursAway = Math.max(0, (now - (state.lastVisitAt || now)) / 3600000);
    const todayKey = getLocalDateKey(now);

    // Guilt-free offline relaxation (never drops to zero or punishes)
    if (hoursAway >= 1) {
      const gentleDecay = Math.min(28, Math.floor(hoursAway * 3));
      state.hunger = Math.max(38, state.hunger - gentleDecay);
      state.happiness = Math.max(46, state.happiness - Math.floor(gentleDecay * 0.7));
      state.energy = Math.min(100, state.energy + Math.floor(hoursAway * 8));
    }

    // Daily quests & forgiving streak update
    if (state.lastDateKey !== todayKey) {
      const prevDate = new Date(`${state.lastDateKey}T00:00:00`);
      const currDate = new Date(`${todayKey}T00:00:00`);
      const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / 86400000);

      if (diffDays === 1) {
        state.streakDays += 1;
      } else if (diffDays === 2 && state.graceUsedDate !== state.lastDateKey) {
        // 1-day grace shield so missing one day never feels punishing
        state.streakDays += 1;
        state.graceUsedDate = todayKey;
      } else if (diffDays > 2) {
        state.streakDays = 1;
      }

      state.dailyQuests = createDailyQuests(todayKey);
      state.lastDateKey = todayKey;
    }

    let welcomeGift: WelcomeBackGift | null = null;
    if (state.onboarded && hoursAway >= 2) {
      const bonusCoins = Math.min(45, 20 + Math.floor(hoursAway * 2));
      state.coins += bonusCoins;
      welcomeGift = {
        hoursAway: Math.round(hoursAway),
        coins: bonusCoins,
        message: `Selama kamu istirahat, ${state.pandaName} mengejar kupu-kupu di taman dan menemukan beberapa Koin Bambu untukmu!`,
      };
      state.diary = [
        {
          id: `diary_wb_${now}`,
          dateLabel: formatIndonesianDate(now),
          title: 'Oleh-Oleh Rindu',
          body: `${state.pandaName} menunggu dengan sabar sambil mengumpulkan ${bonusCoins} Koin Bambu untuk menyambutmu pulang.`,
          category: 'welcome' as const,
        },
        ...state.diary,
      ].slice(0, 40);
    }

    state.lastVisitAt = now;
    return { state, welcomeGift };
  } catch {
    return { state: createInitialGameState(), welcomeGift: null };
  }
}

export function saveGameState(state: GameState): void {
  try {
    const toSave: GameState = { ...state, lastVisitAt: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function isLoveNoteUnlocked(note: LoveNote, state: GameState): boolean {
  switch (note.unlockType) {
    case 'always':
      return true;
    case 'level':
      return state.level >= note.unlockTarget;
    case 'expeditions':
      return state.expeditionsCompleted >= note.unlockTarget;
    case 'poses':
      return state.unlockedPoses.length >= note.unlockTarget;
    case 'mementos':
      return state.unlockedMementos.length >= note.unlockTarget;
    case 'streak':
      return state.streakDays >= note.unlockTarget || state.level >= 9;
    default:
      return false;
  }
}
