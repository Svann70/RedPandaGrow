import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ACCESSORY_CATALOG,
  DECOR_CATALOG,
  EXPEDITION_ENCOUNTERS,
  EXPEDITION_SNACKS,
  FOOD_CATALOG,
  MAP_MILESTONES,
  MEMENTO_CATALOG,
  MOOD_OPTIONS,
  POSE_META,
  ROUTE_CONDITIONS,
  xpNeededForLevel,
} from '../data/catalog';
import {
  AccessoryId,
  DecorId,
  ExpeditionGearId,
  ExpeditionSnackId,
  FoodId,
  GameState,
  LoveNote,
  MoodId,
  PandaPose,
  WeatherMode,
  WelcomeBackGift,
} from '../types/game';
import { soundEngine } from '../utils/sound';
import {
  createInitialGameState,
  formatIndonesianDate,
  getLocalDateKey,
  loadGameState,
  saveGameState,
} from '../utils/storage';
import {
  CloudUser,
  fetchCloudSave,
  isSupabaseConfigured,
  signInWithGoogle,
  signOutCloud,
  supabase,
  upsertCloudSave,
} from '../lib/supabase';

export type CloudSyncStatus = 'idle' | 'syncing' | 'synced' | 'error' | 'unconfigured';

export interface ExpeditionResult {
  nodeName: string;
  coins: number;
  xp: number;
  stars: number;
  mementoName: string | null;
}

export function useGameState() {
  const [initialBundle] = useState(() => loadGameState());
  const [state, setState] = useState<GameState>(initialBundle.state);
  const [welcomeGift, setWelcomeGift] = useState<WelcomeBackGift | null>(
    initialBundle.welcomeGift,
  );
  const [levelUpToast, setLevelUpToast] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [cloudUser, setCloudUser] = useState<CloudUser | null>(null);
  const [cloudStatus, setCloudStatus] = useState<CloudSyncStatus>(
    isSupabaseConfigured ? 'idle' : 'unconfigured',
  );
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const latestStateRef = useRef<GameState>(state);
  const hydratedUserIdRef = useRef<string | null>(null);
  const skipNextCloudPushRef = useRef(false);

  useEffect(() => {
    latestStateRef.current = state;
    saveGameState(state);
    soundEngine.setVolumes(state.musicVolume, state.sfxVolume);
  }, [state]);

  const hydrateFromCloud = useCallback(async (user: CloudUser) => {
    setCloudUser(user);
    setCloudError(null);
    setCloudStatus('syncing');

    const { row, error } = await fetchCloudSave(user.id);
    if (error) {
      setCloudStatus('error');
      setCloudError(error);
      hydratedUserIdRef.current = user.id;
      return;
    }

    const local = latestStateRef.current;
    if (row?.game_state) {
      const cloudPartial = row.game_state;
      const cloudLevel = typeof cloudPartial.level === 'number' ? cloudPartial.level : 1;
      const cloudXp = typeof cloudPartial.xp === 'number' ? cloudPartial.xp : 0;
      const cloudExp =
        typeof cloudPartial.expeditionsCompleted === 'number'
          ? cloudPartial.expeditionsCompleted
          : 0;

      const cloudIsNewerOrLocalFresh =
        !local.onboarded ||
        cloudLevel > local.level ||
        (cloudLevel === local.level &&
          (cloudXp > local.xp || cloudExp > local.expeditionsCompleted));

      if (cloudIsNewerOrLocalFresh) {
        const merged: GameState = {
          ...createInitialGameState(),
          ...cloudPartial,
          onboarded: true,
        };
        skipNextCloudPushRef.current = true;
        setState(merged);
        setLastSyncedAt(row.updated_at);
        setCloudStatus('synced');
        hydratedUserIdRef.current = user.id;
        return;
      }
    }

    // Push current local progress to cloud if cloud was empty or behind local
    const { updatedAt, error: pushErr } = await upsertCloudSave(user.id, local);
    if (pushErr) {
      setCloudStatus('error');
      setCloudError(pushErr);
    } else {
      setLastSyncedAt(updatedAt);
      setCloudStatus('synced');
    }
    hydratedUserIdRef.current = user.id;
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        setCloudStatus('error');
        setCloudError(error.message);
        return;
      }
      if (data.session?.user) {
        void hydrateFromCloud(data.session.user);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (session?.user) {
        if (hydratedUserIdRef.current !== session.user.id) {
          void hydrateFromCloud(session.user);
        }
      } else {
        hydratedUserIdRef.current = null;
        setCloudUser(null);
        setLastSyncedAt(null);
        setCloudStatus(isSupabaseConfigured ? 'idle' : 'unconfigured');
      }
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [hydrateFromCloud]);

  useEffect(() => {
    if (!cloudUser || hydratedUserIdRef.current !== cloudUser.id) return;
    if (skipNextCloudPushRef.current) {
      skipNextCloudPushRef.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      setCloudStatus('syncing');
      void upsertCloudSave(cloudUser.id, latestStateRef.current).then(({ updatedAt, error }) => {
        if (error) {
          setCloudStatus('error');
          setCloudError(error);
        } else {
          setCloudError(null);
          setLastSyncedAt(updatedAt);
          setCloudStatus('synced');
        }
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [state, cloudUser]);

  const signInGoogle = useCallback(async () => {
    setCloudError(null);
    setCloudStatus('syncing');
    const err = await signInWithGoogle();
    if (err) {
      setCloudStatus('error');
      setCloudError(err);
    }
  }, []);

  const signOutGoogle = useCallback(async () => {
    setCloudError(null);
    const err = await signOutCloud();
    if (err) {
      setCloudError(err);
      return;
    }
    hydratedUserIdRef.current = null;
    setCloudUser(null);
    setLastSyncedAt(null);
    setCloudStatus(isSupabaseConfigured ? 'idle' : 'unconfigured');
  }, []);

  const syncNow = useCallback(async () => {
    if (!cloudUser) return;
    setCloudStatus('syncing');
    setCloudError(null);
    const { updatedAt, error } = await upsertCloudSave(cloudUser.id, latestStateRef.current);
    if (error) {
      setCloudStatus('error');
      setCloudError(error);
    } else {
      setLastSyncedAt(updatedAt);
      setCloudStatus('synced');
    }
  }, [cloudUser]);

  const showToast = useCallback((msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const applyXpAndCoins = (
    draft: GameState,
    xpDelta: number,
    coinDelta: number,
  ): { next: GameState; leveledUpTo: number | null } => {
    const adjustedXp = draft.level >= 8 && xpDelta > 0 ? Math.max(xpDelta + 1, Math.round(xpDelta * 1.1)) : xpDelta;
    const adjustedCoins =
      draft.level >= 12 && coinDelta > 0 ? Math.max(coinDelta + 1, Math.round(coinDelta * 1.2)) : coinDelta;
    let level = draft.level;
    let xp = draft.xp + adjustedXp;
    let leveledUpTo: number | null = null;
    while (xp >= xpNeededForLevel(level)) {
      xp -= xpNeededForLevel(level);
      level += 1;
      leveledUpTo = level;
    }
    const next: GameState = {
      ...draft,
      level,
      xp,
      coins: Math.max(0, draft.coins + adjustedCoins),
    };
    if (leveledUpTo !== null) {
      next.diary = [
        {
          id: `diary_lv_${leveledUpTo}_${Date.now()}`,
          dateLabel: formatIndonesianDate(),
          title: `Naik ke Level ${leveledUpTo}!`,
          body: `${draft.pandaName} makin sehat, ceria, dan bulunya terasa lebih lembut.`,
          category: 'milestone' as const,
        },
        ...next.diary,
      ].slice(0, 40);
    }
    return { next, leveledUpTo };
  };

  const advanceQuest = (draft: GameState, type: 'pet' | 'feed' | 'game' | 'expedition'): GameState => {
    const quests = draft.dailyQuests.map((q) => {
      if (q.type !== type || q.progress >= q.target) return q;
      return { ...q, progress: Math.min(q.target, q.progress + 1) };
    });
    return { ...draft, dailyQuests: quests };
  };

  const unlockPoseInDraft = (draft: GameState, pose: PandaPose): GameState => {
    if (draft.unlockedPoses.includes(pose)) {
      return { ...draft, currentPose: pose };
    }
    return {
      ...draft,
      currentPose: pose,
      unlockedPoses: [...draft.unlockedPoses, pose],
    };
  };

  const completeOnboarding = useCallback((pandaName: string, recipientName: string) => {
    soundEngine.unlockAndSync(state.musicVolume, state.sfxVolume);
    soundEngine.playVictory();
    setState((prev) => {
      const cleanPanda = pandaName.trim() || prev.pandaName || 'Mochi';
      const cleanRecipient = recipientName.trim() || prev.recipientName;
      return {
        ...prev,
        onboarded: true,
        pandaName: cleanPanda,
        recipientName: cleanRecipient,
        currentPose: 'idle',
      };
    });
  }, [state.musicVolume, state.sfxVolume]);

  const petHead = useCallback(() => {
    soundEngine.unlockAndSync(state.musicVolume, state.sfxVolume);
    soundEngine.playPurr();
    let leveled: number | null = null;
    setState((prev) => {
      const nextPose: PandaPose = prev.totalPets % 4 === 3 ? 'hug_tail' : 'idle';
      let draft = unlockPoseInDraft(prev, nextPose);
      draft = advanceQuest(draft, 'pet');
      draft.happiness = Math.min(100, draft.happiness + 7);
      draft.totalPets += 1;
      const applied = applyXpAndCoins(draft, 8, 2);
      leveled = applied.leveledUpTo;
      return applied.next;
    });
    if (leveled !== null) setLevelUpToast(leveled);
  }, [state.musicVolume, state.sfxVolume]);

  const tickleBelly = useCallback(() => {
    soundEngine.unlockAndSync(state.musicVolume, state.sfxVolume);
    soundEngine.playThreat();
    let leveled: number | null = null;
    setState((prev) => {
      const poseCycle: PandaPose[] = ['threat', 'roll', 'sploot'];
      const chosen = poseCycle[prev.totalPets % poseCycle.length];
      let draft = unlockPoseInDraft(prev, chosen);
      draft = advanceQuest(draft, 'pet');
      draft.happiness = Math.min(100, draft.happiness + 9);
      draft.totalPets += 1;
      const applied = applyXpAndCoins(draft, 10, 3);
      leveled = applied.leveledUpTo;
      return applied.next;
    });
    if (leveled !== null) setLevelUpToast(leveled);
  }, [state.musicVolume, state.sfxVolume]);

  const groomPanda = useCallback(() => {
    soundEngine.unlockAndSync(state.musicVolume, state.sfxVolume);
    soundEngine.playPurr();
    let leveled: number | null = null;
    setState((prev) => {
      let draft = unlockPoseInDraft(prev, 'roll');
      draft = advanceQuest(draft, 'pet');
      draft.happiness = Math.min(100, draft.happiness + 12);
      draft.energy = Math.min(100, draft.energy + 4);
      const applied = applyXpAndCoins(draft, 12, 4);
      leveled = applied.leveledUpTo;
      return applied.next;
    });
    showToast('Bulu disisir rapi! Halus dan wangi sekali.');
    if (leveled !== null) setLevelUpToast(leveled);
  }, [showToast, state.musicVolume, state.sfxVolume]);

  const feedPanda = useCallback(
    (foodId: FoodId): boolean => {
      const item = FOOD_CATALOG.find((f) => f.id === foodId);
      if (!item) return false;
      if (state.coins < item.cost) {
        showToast('Koin Bambu belum cukup. Main mini-game yuk!');
        return false;
      }
      soundEngine.unlockAndSync(state.musicVolume, state.sfxVolume);
      soundEngine.playEat();
      let leveled: number | null = null;
      setState((prev) => {
        if (prev.coins < item.cost) return prev;
        let draft = unlockPoseInDraft(prev, 'eat');
        draft = advanceQuest(draft, 'feed');
        draft.hunger = Math.min(100, draft.hunger + item.hungerGain);
        draft.happiness = Math.min(100, draft.happiness + item.happinessGain);
        draft.energy = Math.min(100, draft.energy + 8);
        draft.totalFeeds += 1;
        const applied = applyXpAndCoins(draft, item.xpGain, -item.cost);
        leveled = applied.leveledUpTo;
        return applied.next;
      });
      showToast(`Nyam nyam! ${item.name} dimakan lahap.`);
      if (leveled !== null) setLevelUpToast(leveled);
      return true;
    },
    [showToast, state.coins, state.musicVolume, state.sfxVolume],
  );

  const cyclePose = useCallback((explicitPose?: PandaPose) => {
    soundEngine.playClick();
    setState((prev) => {
      if (explicitPose) {
        return unlockPoseInDraft(prev, explicitPose);
      }
      const order: PandaPose[] = [
        'idle',
        'wave_hello',
        'play_happy',
        'nap',
        'sploot',
        'hug_tail',
        'peek',
        'threat',
        'roll',
        'explore',
      ];
      const idx = order.indexOf(prev.currentPose);
      const nextPose = order[(idx + 1) % order.length];
      if (nextPose === 'nap') {
        return {
          ...unlockPoseInDraft(prev, 'nap'),
          energy: Math.min(100, prev.energy + 10),
        };
      }
      return unlockPoseInDraft(prev, nextPose);
    });
  }, []);

  const submitMood = useCallback(
    (moodId: MoodId, noteText: string) => {
      const mood = MOOD_OPTIONS.find((m) => m.id === moodId);
      if (!mood) return;
      const todayKey = getLocalDateKey();
      soundEngine.playCoin();
      let leveled: number | null = null;
      setState((prev) => {
        const firstToday = prev.lastMoodDate !== todayKey;
        const rewardCoins = firstToday ? 20 : 5;
        const rewardXp = firstToday ? 18 : 6;
        let draft: GameState = {
          ...prev,
          lastMoodDate: todayKey,
          lastMoodId: moodId,
          happiness: Math.min(100, prev.happiness + 10),
          diary: [
            {
              id: `diary_mood_${Date.now()}`,
              dateLabel: formatIndonesianDate(),
              title: `Perasaan Hari Ini: ${mood.label}`,
              body: noteText.trim()
                ? `${noteText.trim()} (${prev.pandaName}: "${mood.pandaReply}")`
                : `${prev.pandaName}: "${mood.pandaReply}"`,
              category: 'mood' as const,
            },
            ...prev.diary,
          ].slice(0, 40),
        };
        draft = unlockPoseInDraft(draft, moodId === 'capek' ? 'nap' : 'hug_tail');
        const applied = applyXpAndCoins(draft, rewardXp, rewardCoins);
        leveled = applied.leveledUpTo;
        return applied.next;
      });
      showToast('Mood tersimpan di Buku Harian (+20 Koin).');
      if (leveled !== null) setLevelUpToast(leveled);
    },
    [showToast],
  );

  const claimQuest = useCallback((questId: string) => {
    soundEngine.playCoin();
    let leveled: number | null = null;
    setState((prev) => {
      const target = prev.dailyQuests.find((q) => q.id === questId);
      if (!target || target.claimed || target.progress < target.target) return prev;
      const updatedQuests = prev.dailyQuests.map((q) =>
        q.id === questId ? { ...q, claimed: true } : q,
      );
      const draft: GameState = { ...prev, dailyQuests: updatedQuests };
      const applied = applyXpAndCoins(draft, target.rewardXp, target.rewardCoins);
      leveled = applied.leveledUpTo;
      return applied.next;
    });
    if (leveled !== null) setLevelUpToast(leveled);
  }, []);

  const startExpedition = useCallback(
    (
      nodeId: number,
      snackId: ExpeditionSnackId = 'rebung_cepat',
      gearId: ExpeditionGearId = 'kompas_daun',
    ) => {
      const node = MAP_MILESTONES.find((m) => m.id === nodeId);
      const snack = EXPEDITION_SNACKS.find((s) => s.id === snackId) || EXPEDITION_SNACKS[0];
      if (!node) return;
      if (state.level < node.requiredLevel) {
        showToast(`Butuh Level ${node.requiredLevel} untuk ke ${node.name}.`);
        return;
      }
      if (state.activeExpedition) {
        showToast('Ekspedisi masih berjalan. Tunggu sebentar ya!');
        return;
      }
      if (state.coins < snack.cost) {
        showToast(`Butuh ${snack.cost} Koin untuk bekal ${snack.name}.`);
        return;
      }

      soundEngine.playClick();
      const now = Date.now();
      const synergyActive = state.hunger >= 70 && state.happiness >= 70;
      const cond = ROUTE_CONDITIONS[Math.floor(Math.random() * ROUTE_CONDITIONS.length)];
      const encounter =
        EXPEDITION_ENCOUNTERS[Math.floor(Math.random() * EXPEDITION_ENCOUNTERS.length)];

      let durationMult = 1;
      if (snackId === 'rebung_cepat') durationMult *= 0.8;
      if (cond.id === 'angin_sejuk') durationMult *= 0.85;
      if (synergyActive) durationMult *= 0.9;
      const finalDurationSec = Math.max(8, Math.round(node.durationSec * durationMult));

      setState((prev) => ({
        ...prev,
        coins: prev.coins - snack.cost,
        activeExpedition: {
          nodeId,
          startedAt: now,
          endsAt: now + finalDurationSec * 1000,
          snackId,
          gearId,
          conditionId: cond.id,
          synergyActive,
          bonusCoins: gearId === 'keranjang_anyam' ? 12 : 0,
          bonusXp: cond.id === 'gerimis_lumut' ? 10 : 0,
          pendingEncounterId: encounter.id,
          encounterResolved: false,
          encounterOutcome: null,
        },
      }));
    },
    [showToast, state.activeExpedition, state.coins, state.happiness, state.hunger, state.level],
  );

  const resolveExpeditionEncounter = useCallback(
    (choiceIndex: number) => {
      const active = state.activeExpedition;
      if (!active || !active.pendingEncounterId || active.encounterResolved) return;
      const encounter = EXPEDITION_ENCOUNTERS.find((e) => e.id === active.pendingEncounterId);
      const choice = encounter?.choices[choiceIndex];
      if (!choice) return;
      if (choice.requiresGear && choice.requiresGear !== active.gearId) return;

      soundEngine.playCoin();
      setState((prev) => {
        if (!prev.activeExpedition) return prev;
        const speedMs = choice.speedSec * 1000;
        const nextEndsAt = Math.max(Date.now(), prev.activeExpedition.endsAt - speedMs);
        return {
          ...prev,
          energy: Math.max(15, Math.min(100, prev.energy + choice.energyDelta)),
          activeExpedition: {
            ...prev.activeExpedition,
            endsAt: nextEndsAt,
            bonusCoins: (prev.activeExpedition.bonusCoins || 0) + choice.coinBonus,
            bonusXp: (prev.activeExpedition.bonusXp || 0) + choice.xpBonus,
            encounterResolved: true,
            encounterOutcome: choice.outcomeText,
          },
        };
      });
    },
    [state.activeExpedition],
  );

  const claimExpedition = useCallback((): ExpeditionResult | null => {
    const active = state.activeExpedition;
    if (!active || Date.now() < active.endsAt) return null;
    const node = MAP_MILESTONES.find((m) => m.id === active.nodeId);
    if (!node) return null;

    let baseCoins =
      node.coinMin + Math.floor(Math.random() * (node.coinMax - node.coinMin + 1));
    let baseXp = node.xpReward;

    if (active.snackId === 'apel_madu') baseCoins = Math.round(baseCoins * 1.3);
    if (active.snackId === 'kue_beri') baseXp = Math.round(baseXp * 1.4);
    if (active.synergyActive) {
      baseCoins = Math.round(baseCoins * 1.25);
      baseXp = Math.round(baseXp * 1.25);
    }
    if (active.conditionId === 'pelangi_lembah') baseCoins += 12;
    if (active.conditionId === 'hujan_kelopak') {
      baseCoins = Math.round(baseCoins * 1.15);
      baseXp = Math.round(baseXp * 1.15);
    }
    if (active.gearId === 'payung_jamur') baseXp += 12;

    const totalCoins = baseCoins + (active.bonusCoins || 0);
    const totalXp = baseXp + (active.bonusXp || 0);
    const energyCost = active.gearId === 'payung_jamur' ? 4 : 10;

    const stars = Math.min(3, Math.max(1, (state.nodeStars[node.id] || 0) + 1));
    const memento = MEMENTO_CATALOG.find((m) => m.id === node.mementoId);
    const alreadyHasMemento = state.unlockedMementos.includes(node.mementoId);
    const gotMemento = !alreadyHasMemento && memento ? memento.name : null;

    soundEngine.playVictory();
    let leveled: number | null = null;
    setState((prev) => {
      const unlockedMementos =
        memento && !prev.unlockedMementos.includes(memento.id)
          ? [...prev.unlockedMementos, memento.id]
          : prev.unlockedMementos;
      const unlockedPoses = prev.unlockedPoses.includes('explore')
        ? prev.unlockedPoses
        : [...prev.unlockedPoses, 'explore' as PandaPose];
      let draft: GameState = {
        ...prev,
        activeExpedition: null,
        expeditionsCompleted: prev.expeditionsCompleted + 1,
        unlockedMementos,
        unlockedPoses,
        nodeStars: {
          ...prev.nodeStars,
          [node.id]: Math.max(prev.nodeStars[node.id] || 0, stars),
        },
        energy: Math.max(25, prev.energy - energyCost),
        diary: [
          {
            id: `diary_exp_${Date.now()}`,
            dateLabel: formatIndonesianDate(),
            title: `Jalan-Jalan ke ${node.name}`,
            body: `${prev.pandaName} pulang dengan gembira: ${node.storySnippet}${active.encounterOutcome ? ` (${active.encounterOutcome})` : ''}${gotMemento ? ` Membawa oleh-oleh ${gotMemento}!` : ''}`,
            category: 'expedition' as const,
          },
          ...prev.diary,
        ].slice(0, 40),
      };
      draft = advanceQuest(draft, 'expedition');
      const applied = applyXpAndCoins(draft, totalXp, totalCoins);
      leveled = applied.leveledUpTo;
      return applied.next;
    });
    if (leveled !== null) setLevelUpToast(leveled);

    return {
      nodeName: node.name,
      coins: totalCoins,
      xp: totalXp,
      stars,
      mementoName: gotMemento,
    };
  }, [state.activeExpedition, state.nodeStars, state.unlockedMementos]);

  const cheerExpedition = useCallback((): boolean => {
    if (!state.activeExpedition) return false;
    const now = Date.now();
    if (now >= state.activeExpedition.endsAt) return false;
    soundEngine.playPurr();
    let leveled: number | null = null;
    setState((prev) => {
      if (!prev.activeExpedition) return prev;
      const nextEndsAt = Math.max(Date.now(), prev.activeExpedition.endsAt - 5000);
      const draft: GameState = {
        ...prev,
        activeExpedition: { ...prev.activeExpedition, endsAt: nextEndsAt },
        happiness: Math.min(100, prev.happiness + 3),
      };
      const applied = applyXpAndCoins(draft, 2, 0);
      leveled = applied.leveledUpTo;
      return applied.next;
    });
    if (leveled !== null) setLevelUpToast(leveled);
    return true;
  }, [state.activeExpedition]);

  const recordGameWin = useCallback(
    (gameType: 'catch' | 'word', score: number, coins: number, xp: number) => {
      soundEngine.playVictory();
      let leveled: number | null = null;
      setState((prev) => {
        const unlockedPoses = prev.unlockedPoses.includes('play_happy')
          ? prev.unlockedPoses
          : [...prev.unlockedPoses, 'play_happy' as PandaPose];
        let draft: GameState = {
          ...prev,
          unlockedPoses,
          bestCatchScore:
            gameType === 'catch' ? Math.max(prev.bestCatchScore, score) : prev.bestCatchScore,
          bestWordScore:
            gameType === 'word' ? Math.max(prev.bestWordScore, score) : prev.bestWordScore,
          happiness: Math.min(100, prev.happiness + 12),
        };
        draft = advanceQuest(draft, 'game');
        const applied = applyXpAndCoins(draft, xp, coins);
        leveled = applied.leveledUpTo;
        return applied.next;
      });
      if (leveled !== null) setLevelUpToast(leveled);
    },
    [],
  );

  const buyOrEquipAccessory = useCallback(
    (id: AccessoryId) => {
      const item = ACCESSORY_CATALOG.find((a) => a.id === id);
      if (!item) return;
      if (state.ownedAccessories.includes(id)) {
        soundEngine.playClick();
        setState((prev) => {
          const nextAccessory: AccessoryId = prev.equippedAccessory === id ? 'none' : id;
          return {
            ...prev,
            equippedAccessory: nextAccessory,
          };
        });
        return;
      }
      if (state.coins < item.cost) {
        showToast(`Butuh ${item.cost} Koin Bambu untuk ${item.name}.`);
        return;
      }
      soundEngine.playCoin();
      setState((prev) => {
        if (prev.coins < item.cost || prev.ownedAccessories.includes(id)) return prev;
        return {
          ...prev,
          coins: prev.coins - item.cost,
          ownedAccessories: [...prev.ownedAccessories, id],
          equippedAccessory: id,
        };
      });
      showToast(`${item.name} terpasang!`);
    },
    [showToast, state.coins, state.ownedAccessories],
  );

  const buyOrToggleDecor = useCallback(
    (id: DecorId) => {
      const item = DECOR_CATALOG.find((d) => d.id === id);
      if (!item) return;
      if (state.ownedDecor.includes(id)) {
        soundEngine.playClick();
        setState((prev) => {
          const exists = prev.equippedDecor.includes(id);
          return {
            ...prev,
            equippedDecor: exists
              ? prev.equippedDecor.filter((d) => d !== id)
              : [...prev.equippedDecor, id],
          };
        });
        return;
      }
      if (state.coins < item.cost) {
        showToast(`Butuh ${item.cost} Koin Bambu untuk ${item.name}.`);
        return;
      }
      soundEngine.playCoin();
      setState((prev) => {
        if (prev.coins < item.cost || prev.ownedDecor.includes(id)) return prev;
        return {
          ...prev,
          coins: prev.coins - item.cost,
          ownedDecor: [...prev.ownedDecor, id],
          equippedDecor: [...prev.equippedDecor, id],
        };
      });
      showToast(`${item.name} dipasang di taman!`);
    },
    [showToast, state.coins, state.ownedDecor],
  );

  const markLoveNoteRead = useCallback((noteId: string) => {
    soundEngine.playLetterOpen();
    setState((prev) =>
      prev.readLoveNoteIds.includes(noteId)
        ? prev
        : { ...prev, readLoveNoteIds: [...prev.readLoveNoteIds, noteId] },
    );
  }, []);

  const updateSettings = useCallback(
    (patch: {
      pandaName?: string;
      recipientName?: string;
      senderName?: string;
      weatherMode?: WeatherMode;
      musicVolume?: number;
      sfxVolume?: number;
      motionPaused?: boolean;
    }) => {
      setState((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const saveLoveNotes = useCallback((notes: LoveNote[]) => {
    setState((prev) => ({ ...prev, loveNotes: notes }));
    showToast('Surat manis berhasil diperbarui.');
  }, [showToast]);

  const importFullState = useCallback(
    (jsonText: string): boolean => {
      try {
        const parsed = JSON.parse(jsonText) as Partial<GameState>;
        if (!parsed || typeof parsed.pandaName !== 'string' || typeof parsed.level !== 'number') {
          return false;
        }
        const merged: GameState = { ...createInitialGameState(), ...parsed };
        setState(merged);
        showToast('Data permainan berhasil dipulihkan.');
        return true;
      } catch {
        return false;
      }
    },
    [showToast],
  );

  const getPoseTitle = useCallback((pose: PandaPose) => {
    return POSE_META.find((p) => p.id === pose)?.title || 'Pose Lucu';
  }, []);

  return {
    state,
    welcomeGift,
    dismissWelcomeGift: () => setWelcomeGift(null),
    levelUpToast,
    dismissLevelUp: () => setLevelUpToast(null),
    statusMessage,
    completeOnboarding,
    petHead,
    tickleBelly,
    groomPanda,
    feedPanda,
    cyclePose,
    submitMood,
    claimQuest,
    startExpedition,
    resolveExpeditionEncounter,
    cheerExpedition,
    claimExpedition,
    recordGameWin,
    buyOrEquipAccessory,
    buyOrToggleDecor,
    markLoveNoteRead,
    updateSettings,
    saveLoveNotes,
    importFullState,
    getPoseTitle,
    cloudUser,
    cloudStatus,
    cloudError,
    lastSyncedAt,
    signInGoogle,
    signOutGoogle,
    syncNow,
  };
}
