import React, { useState } from 'react';
import { getGrowthStage, xpNeededForLevel } from '../../data/catalog';
import { DecorId, FoodId, GameState, MoodId, WeatherMode } from '../../types/game';
import { CloudRainIcon, GearIcon, MoonIcon, SakuraIcon, SunIcon } from '../icons/CozyIcons';
import { ForestHabitat, resolveEffectiveSky } from '../panda/ForestHabitat';
import { RedPandaCharacter } from '../panda/RedPandaCharacter';
import { FeedDrawer } from './FeedDrawer';
import { MoodCheckInModal } from './MoodCheckInModal';
import { PetStatsModal } from './PetStatsModal';

interface HabitatViewProps {
  state: GameState;
  unreadLettersCount: number;
  feedDrawerOpen: boolean;
  onSetFeedDrawerOpen: (open: boolean) => void;
  onPetHead: () => void;
  onTickleBelly: () => void;
  onGroom: () => void;
  onFeed: (id: FoodId) => boolean;
  onCyclePose: () => void;
  onSubmitMood: (moodId: MoodId, note: string) => void;
  onCycleWeather: (next: WeatherMode) => void;
  onClaimQuest: (questId: string) => void;
  onOpenSettings: () => void;
  onOpenWardrobe: () => void;
  onOpenMemories: () => void;
}

export const HabitatView: React.FC<HabitatViewProps> = ({
  state,
  unreadLettersCount,
  feedDrawerOpen,
  onSetFeedDrawerOpen,
  onPetHead,
  onTickleBelly,
  onGroom,
  onFeed,
  onCyclePose,
  onSubmitMood,
  onCycleWeather,
  onClaimQuest,
  onOpenSettings,
  onOpenWardrobe,
  onOpenMemories,
}) => {
  const [moodOpen, setMoodOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [ephemeralBubble, setEphemeralBubble] = useState<string | null>(null);
  const [flyingFood, setFlyingFood] = useState<{ id: number; food: FoodId } | null>(null);

  const stageInfo = getGrowthStage(state.level);
  const xpTarget = xpNeededForLevel(state.level);
  const xpPct = Math.min(100, Math.round((state.xp / xpTarget) * 100));
  const sky = resolveEffectiveSky(state.weatherMode);
  const claimableCount = state.dailyQuests.filter(
    (q) => !q.claimed && q.progress >= q.target,
  ).length;

  const weatherOrder: WeatherMode[] = ['auto', 'sunny', 'sakura', 'rain', 'night'];
  const weatherLabel: Record<WeatherMode, string> = {
    auto: 'Otomatis',
    sunny: 'Cerah',
    sakura: 'Sakura',
    rain: 'Hujan',
    night: 'Malam',
  };

  const showQuickCaption = (text: string) => {
    setEphemeralBubble(text);
    window.setTimeout(() => {
      setEphemeralBubble((prev) => (prev === text ? null : prev));
    }, 3200);
  };

  const handleWeatherTap = () => {
    const idx = weatherOrder.indexOf(state.weatherMode);
    onCycleWeather(weatherOrder[(idx + 1) % weatherOrder.length]);
  };

  const handlePetHead = () => {
    onPetHead();
    const lines = [
      'Enak banget dielus kepalanya!',
      'Pipiku sampai memerah karena senang.',
      'Kamu orang favoritku di seluruh hutan.',
      'Ekor belangku langsung bergoyang!',
    ];
    showQuickCaption(lines[state.totalPets % lines.length]);
  };

  const handleTickleBelly = () => {
    onTickleBelly();
    const lines = [
      'Awas! Aku angkat tangan biar terlihat seram!',
      'Hihi geli perutnya, guling-guling dulu!',
      'Rebahan gepeng paling nyaman di sini.',
    ];
    showQuickCaption(lines[state.totalPets % lines.length]);
  };

  const handleDecorInteract = (decorId: DecorId) => {
    const reactions: Record<DecorId, string> = {
      tent: 'Tenda kemah ini nyaman banget buat berteduh!',
      cushion: 'Empuknya bantal hangat favoritku!',
      lantern: 'Lentera kunang-kunang menyala terang!',
      onsen: 'Uap kolam air hangat bikin badan rileks!',
      moss_log: 'Dahan lumut paling asyik buat tidur siang.',
      sakura_tree: 'Kelopak bunga sakuranya wangi sekali!',
    };
    showQuickCaption(reactions[decorId]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: '100%' }}>
      <ForestHabitat
        weatherMode={state.weatherMode}
        equippedDecor={state.equippedDecor}
        onInteractDecor={handleDecorInteract}
      >
        {/* Top Translucent Scrim Header + Candy Progress Bar + Illustrated Gift Milestone */}
        <div
          style={{
            padding: 'calc(12px + env(safe-area-inset-top, 0px)) 14px 14px',
            position: 'relative',
            zIndex: 20,
            background:
              'linear-gradient(180deg, rgba(28, 18, 12, 0.56) 0%, rgba(28, 18, 12, 0.22) 72%, transparent 100%)',
          }}
        >
          {/* Row 1: Coin Capsule (Left) | Centered Title + Level (Center) | Weather + Settings (Right) */}
          <header
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '10px',
            }}
          >
            <div style={{ justifySelf: 'start' }}>
              <div className="coin-badge tabular-nums" aria-label={`${state.coins} Koin Bambu`}>
                <img src="/assets/icons/coin.png" alt="" width={20} height={20} />
                <span>{state.coins}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStatsOpen(true)}
              aria-label={`Buka roadmap tumbuh kembang ${state.pandaName}, Level ${state.level} ${stageInfo.label}`}
              style={{
                textAlign: 'center',
                minWidth: 0,
                background: 'transparent',
                border: 'none',
                padding: '2px 6px',
                borderRadius: '12px',
              }}
            >
              <h1
                style={{
                  fontSize: '1.25rem',
                  color: '#FFFFFF',
                  textShadow: '0 2px 6px rgba(28, 18, 12, 0.6)',
                  whiteSpace: 'nowrap',
                }}
              >
                {state.pandaName}
              </h1>
              <div
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  color: '#FDE08D',
                  textShadow: '0 1px 4px rgba(28, 18, 12, 0.68)',
                  whiteSpace: 'nowrap',
                }}
              >
                Level {state.level} | {stageInfo.label}
              </div>
            </button>

            <div style={{ justifySelf: 'end', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                type="button"
                onClick={handleWeatherTap}
                aria-label={`Ubah cuaca hutan, saat ini ${weatherLabel[state.weatherMode]}`}
                title={`Cuaca: ${weatherLabel[state.weatherMode]}`}
                style={{
                  minWidth: '40px',
                  minHeight: '40px',
                  borderRadius: '50%',
                  border: '2px solid rgba(255, 255, 255, 0.55)',
                  background: 'rgba(28, 18, 12, 0.42)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {sky === 'night' ? (
                  <MoonIcon size={18} />
                ) : sky === 'rain' ? (
                  <CloudRainIcon size={18} />
                ) : sky === 'sakura' ? (
                  <SakuraIcon size={18} />
                ) : (
                  <SunIcon size={18} />
                )}
              </button>

              <button
                type="button"
                onClick={onOpenSettings}
                aria-label="Buka pengaturan dan surat pasangan"
                style={{
                  minWidth: '40px',
                  minHeight: '40px',
                  borderRadius: '50%',
                  border: '2px solid rgba(255, 255, 255, 0.55)',
                  background: 'rgba(28, 18, 12, 0.42)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <GearIcon size={18} />
              </button>
            </div>
          </header>

          {/* Row 2: Candy-Striped Progress Bar + Illustrated Gift Milestone Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              role="progressbar"
              aria-valuenow={xpPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Progres level ${state.level}: ${xpPct}%`}
              className="candy-progress-track"
            >
              <div className="candy-progress-fill" style={{ width: `${Math.max(8, xpPct)}%` }} />
            </div>

            <button
              type="button"
              onClick={() => setStatsOpen(true)}
              aria-label={`Buka status dan misi harian ${state.pandaName}`}
              style={{
                position: 'relative',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '2.5px solid #3B2216',
                background: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(28, 18, 12, 0.35)',
                flexShrink: 0,
              }}
            >
              <img src="/assets/icons/gift.png" alt="" width={28} height={28} />
              {claimableCount > 0 && (
                <span
                  aria-label={`${claimableCount} misi siap diklaim`}
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    minWidth: '18px',
                    height: '18px',
                    padding: '0 4px',
                    borderRadius: '999px',
                    background: '#B8421E',
                    color: '#FFFFFF',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #FFFFFF',
                  }}
                >
                  {claimableCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Clean Full-Screen Hero Stage + Edge Floating Illustrated Icon Buttons */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            padding: '10px 14px calc(98px + env(safe-area-inset-bottom, 0px))',
            flex: 1,
          }}
        >
          {/* Left Edge Quick Pose Icon Button */}
          <button
            type="button"
            onClick={() => {
              onCyclePose();
              showQuickCaption('Pose baru! Lihat betapa lucunya aku.');
            }}
            aria-label="Ganti pose Red Panda"
            title="Ganti pose lucu"
            className="floating-icon-btn"
            style={{ position: 'absolute', left: '12px', top: '12px', zIndex: 25 }}
          >
            <img src="/assets/icons/pose.png" alt="" width={30} height={30} />
          </button>

          {/* Right Edge Floating Illustrated Buttons: Lemari, Surat, Mood */}
          <div
            style={{
              position: 'absolute',
              right: '12px',
              top: '12px',
              zIndex: 25,
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <button
              type="button"
              onClick={onOpenWardrobe}
              aria-label="Buka Lemari Aksesoris dan Dekorasi"
              title="Lemari"
              className="floating-icon-btn"
            >
              <img src="/assets/icons/wardrobe.png" alt="" width={30} height={30} />
            </button>

            <button
              type="button"
              onClick={onOpenMemories}
              aria-label="Buka Surat Manis dan Kenangan"
              title="Surat & Kenangan"
              className="floating-icon-btn"
              style={{ position: 'relative' }}
            >
              <img src="/assets/icons/letter.png" alt="" width={28} height={28} />
              {unreadLettersCount > 0 && (
                <span
                  aria-label={`${unreadLettersCount} surat belum dibaca`}
                  className="tabular-nums pointer-events-none"
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    minWidth: '18px',
                    height: '18px',
                    padding: '0 4px',
                    borderRadius: '999px',
                    background: '#B8421E',
                    color: '#FFFFFF',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #FFFFFF',
                  }}
                >
                  {unreadLettersCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMoodOpen(true)}
              aria-label="Catat suasana hati hari ini"
              title="Mood Hari Ini"
              className="floating-icon-btn"
            >
              <img src="/assets/icons/mood.png" alt="" width={28} height={28} />
            </button>
          </div>

          {/* Interactive Care Thought Bubble when hungry or low mood */}
          {!ephemeralBubble && (state.hunger < 65 || state.happiness < 65) && (
            <button
              type="button"
              onClick={() => {
                if (state.hunger < 65) {
                  onSetFeedDrawerOpen(true);
                } else {
                  setMoodOpen(true);
                }
              }}
              aria-label={
                state.hunger < 65
                  ? `${state.pandaName} sedang lapar, buka menu camilan`
                  : `${state.pandaName} ingin disapa, catat mood hari ini`
              }
              className="anim-thought-bob"
              style={{
                position: 'relative',
                zIndex: 14,
                marginBottom: '6px',
                padding: '6px 11px',
                borderRadius: '999px',
                background: 'rgba(251, 246, 236, 0.96)',
                border: '2px solid #3B2216',
                boxShadow: '0 4px 10px rgba(28, 18, 12, 0.28)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#3B2216',
                fontSize: '0.76rem',
                fontWeight: 800,
              }}
            >
              <img
                src={state.hunger < 65 ? '/assets/items/food-apel.png' : '/assets/icons/mood.png'}
                alt=""
                width={20}
                height={20}
              />
              <span>{state.hunger < 65 ? 'Lapar nih...' : 'Mau dielus...'}</span>
            </button>
          )}

          {/* Ephemeral Reaction Bubble (only shown briefly on interaction so stage stays clean!) */}
          {ephemeralBubble && (
            <div
              className="hud-pill-stone"
              style={{
                padding: '6px 14px',
                maxWidth: '270px',
                textAlign: 'center',
                fontSize: '0.84rem',
                fontWeight: 700,
                marginBottom: '6px',
                zIndex: 12,
              }}
            >
              {ephemeralBubble}
            </div>
          )}

          {/* Giant Center Watercolor Red Panda + Flying Snack Animation */}
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
            {flyingFood && (
              <div
                key={flyingFood.id}
                aria-hidden="true"
                className="anim-snack-feed pointer-events-none"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '28%',
                  zIndex: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <img
                  src={`/assets/items/food-${flyingFood.food}.png`}
                  alt=""
                  width={68}
                  height={68}
                  style={{
                    width: '68px',
                    height: '68px',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 6px 10px rgba(42,26,14,0.34))',
                  }}
                />
              </div>
            )}

            <RedPandaCharacter
              pose={state.currentPose}
              stage={stageInfo.stage}
              accessory={state.equippedAccessory}
              sizeMode="hero"
              interactive
              priority
              onPetHead={handlePetHead}
              onTickleBelly={handleTickleBelly}
            />
          </div>
        </div>
      </ForestHabitat>

      <FeedDrawer
        open={feedDrawerOpen}
        coins={state.coins}
        onSelectFood={(id) => {
          if (onFeed(id)) {
            const animId = Date.now();
            setFlyingFood({ id: animId, food: id });
            window.setTimeout(() => {
              setFlyingFood((prev) => (prev?.id === animId ? null : prev));
            }, 1080);
            showQuickCaption('Nyam nyam! Enak banget camilannya.');
          }
        }}
        onGroom={() => {
          onGroom();
          showQuickCaption('Buluku disisir halus, rasanya nyaman!');
        }}
        onClose={() => onSetFeedDrawerOpen(false)}
      />

      <MoodCheckInModal
        open={moodOpen}
        pandaName={state.pandaName}
        initialMood={state.lastMoodId}
        onSubmit={onSubmitMood}
        onClose={() => setMoodOpen(false)}
      />

      <PetStatsModal
        open={statsOpen}
        state={state}
        onClaimQuest={onClaimQuest}
        onClose={() => setStatsOpen(false)}
      />
    </div>
  );
};
