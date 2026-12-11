import { useEffect, useState } from 'react';
import { getGrowthStage, getNextStageInfo, GROWTH_STAGES_META } from './data/catalog';
import { GamesHubView } from './components/games/GamesHubView';
import { HabitatView } from './components/habitat/HabitatView';
import { ForestMapView } from './components/map/ForestMapView';
import { WelcomeScreen } from './components/onboarding/WelcomeScreen';
import { ScrapbookView } from './components/collection/ScrapbookView';
import { SettingsModal } from './components/settings/SettingsModal';
import { WardrobeShopView } from './components/collection/WardrobeShopView';
import { useGameState } from './hooks/useGameState';
import { NavTab } from './types/game';
import { getPandaSpriteSrc } from './utils/pandaSprite';
import { isLoveNoteUnlocked } from './utils/storage';

export function App() {
  const {
    state,
    welcomeGift,
    dismissWelcomeGift,
    levelUpToast,
    dismissLevelUp,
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
    cloudUser,
    cloudStatus,
    cloudError,
    lastSyncedAt,
    signInGoogle,
    signOutGoogle,
    syncNow,
  } = useGameState();

  const [activeTab, setActiveTab] = useState<NavTab>('habitat');
  const [feedDrawerOpen, setFeedDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.motionPaused = state.motionPaused ? 'true' : 'false';
  }, [state.motionPaused]);

  useEffect(() => {
    if (!welcomeGift && levelUpToast === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (welcomeGift) dismissWelcomeGift();
        if (levelUpToast !== null) dismissLevelUp();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dismissLevelUp, dismissWelcomeGift, levelUpToast, welcomeGift]);

  const unreadLettersCount = state.loveNotes.filter(
    (n) => isLoveNoteUnlocked(n, state) && !state.readLoveNoteIds.includes(n.id),
  ).length;

  if (!state.onboarded) {
    return (
      <WelcomeScreen
        initialPandaName={state.pandaName}
        initialRecipientName={state.recipientName}
        canSignInGoogle={cloudStatus !== 'unconfigured'}
        cloudError={cloudError}
        onStart={completeOnboarding}
        onSignInGoogle={signInGoogle}
      />
    );
  }

  const latestDiary = state.diary[0];
  const isHome = activeTab === 'habitat';

  return (
    <div className="app-backdrop">
      <div className="sanctuary-layout">
        {/* Mobile-First Portrait App Stage */}
        <main className="phone-stage">
          <div className="stage-scroll">
            {activeTab === 'habitat' && (
              <HabitatView
                state={state}
                unreadLettersCount={unreadLettersCount}
                feedDrawerOpen={feedDrawerOpen}
                onSetFeedDrawerOpen={setFeedDrawerOpen}
                onPetHead={petHead}
                onTickleBelly={tickleBelly}
                onGroom={groomPanda}
                onFeed={feedPanda}
                onCyclePose={() => cyclePose()}
                onSubmitMood={submitMood}
                onCycleWeather={(weatherMode) => updateSettings({ weatherMode })}
                onClaimQuest={claimQuest}
                onOpenSettings={() => setSettingsOpen(true)}
                onOpenWardrobe={() => setActiveTab('wardrobe')}
                onOpenMemories={() => setActiveTab('memories')}
              />
            )}

            {activeTab === 'map' && (
              <ForestMapView
                state={state}
                onStartExpedition={startExpedition}
                onResolveEncounter={resolveExpeditionEncounter}
                onCheerExpedition={cheerExpedition}
                onClaimExpedition={claimExpedition}
              />
            )}

            {activeTab === 'games' && (
              <GamesHubView state={state} onRecordWin={recordGameWin} />
            )}

            {activeTab === 'wardrobe' && (
              <WardrobeShopView
                state={state}
                onBuyOrEquipAccessory={buyOrEquipAccessory}
                onBuyOrToggleDecor={buyOrToggleDecor}
                onBackHome={() => setActiveTab('habitat')}
              />
            )}

            {activeTab === 'memories' && (
              <ScrapbookView
                state={state}
                onMarkLoveNoteRead={markLoveNoteRead}
                onTryPoseInHabitat={(pose) => {
                  cyclePose(pose);
                  setActiveTab('habitat');
                }}
              />
            )}
          </div>

          {/* Floating Status Toast */}
          {statusMessage && (
            <div
              role="status"
              className="pointer-events-none"
              style={{
                position: 'absolute',
                top: '122px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 55,
                background: '#3B2216',
                color: '#FBF6EC',
                padding: '7px 15px',
                borderRadius: '999px',
                border: '2px solid #F4B83A',
                fontSize: '0.82rem',
                fontWeight: 700,
                boxShadow: '0 8px 18px rgba(59, 34, 22, 0.32)',
                whiteSpace: 'nowrap',
                maxWidth: '90%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {statusMessage}
            </div>
          )}

          {/* SINGLE Unified 3-Button Curved Scalloped Bottom Navbar */}
          <nav className="unified-nav-wrap" aria-label="Menu utama RedPandaGrow">
            <svg
              viewBox="0 0 400 84"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 0,
                width: '100%',
                height: '84px',
              }}
            >
              <path
                d="M0 24 Q74 14 142 24 Q200 -14 258 24 Q326 14 400 24 L400 84 L0 84 Z"
                fill="#211510"
              />
            </svg>
            <div
              aria-hidden="true"
              className="pointer-events-none"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '82px',
                bottom: 0,
                background: '#211510',
              }}
            />

            <div
              style={{
                position: 'relative',
                zIndex: 2,
                height: '100%',
                display: 'grid',
                gridTemplateColumns: '1fr 1.15fr 1fr',
                alignItems: 'end',
                padding: '0 24px calc(8px + env(safe-area-inset-bottom, 0px))',
                gap: '12px',
              }}
            >
              {/* Left Glossy Green Button: Makan (when Home) / Taman (when away) */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                <button
                  type="button"
                  onClick={() => {
                    if (isHome) {
                      setFeedDrawerOpen(true);
                    } else {
                      setActiveTab('habitat');
                    }
                  }}
                  aria-label={isHome ? 'Rawat dan beri makan camilan' : 'Kembali ke Taman'}
                  className="genius-circle-green"
                >
                  <img
                    src={isHome ? '/assets/icons/food.png' : '/assets/icons/home.png'}
                    alt=""
                    width={32}
                    height={32}
                  />
                </button>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#F5DFC2' }}>
                  {isHome ? 'Makan' : 'Taman'}
                </span>
              </div>

              {/* Center Raised Glossy Orange Hero Button: Jelajahi */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', marginTop: '-16px' }}>
                <button
                  type="button"
                  aria-current={activeTab === 'map' ? 'page' : undefined}
                  onClick={() => setActiveTab('map')}
                  aria-label="Jelajahi Peta Hutan"
                  className="genius-circle-orange"
                  style={{
                    boxShadow:
                      activeTab === 'map'
                        ? '0 5px 0 #9D3910, 0 0 0 4px #F4B83A, 0 10px 20px rgba(20, 12, 8, 0.5)'
                        : undefined,
                  }}
                >
                  <img src="/assets/icons/explore.png" alt="" width={40} height={40} />
                </button>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FDE08D' }}>
                  Jelajahi
                </span>
              </div>

              {/* Right Glossy Green Button: Main */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                <button
                  type="button"
                  aria-current={activeTab === 'games' ? 'page' : undefined}
                  onClick={() => setActiveTab('games')}
                  aria-label="Main Mini-Game Hutan"
                  className="genius-circle-green"
                  style={{
                    boxShadow:
                      activeTab === 'games'
                        ? '0 4px 0 #316A1D, 0 0 0 3px #F4B83A, 0 8px 16px rgba(20, 12, 8, 0.42)'
                        : undefined,
                  }}
                >
                  <img src="/assets/icons/play.png" alt="" width={32} height={32} />
                </button>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#F5DFC2' }}>
                  Main
                </span>
              </div>
            </div>
          </nav>
        </main>

        {/* Desktop Companion Side Desk: Handcrafted Storybook Parchment Field Journal */}
        <aside className="side-desk" aria-label="Jurnal Hutan Red Panda">
          <div className="woodland-journal">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '2px dashed #CBB99D',
                paddingBottom: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={getPandaSpriteSrc(
                    getGrowthStage(state.level).stage,
                    'idle',
                    state.equippedAccessory,
                  )}
                  alt=""
                  width={48}
                  height={48}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: '#DCECE3',
                    border: '2px solid #5C3824',
                    objectFit: 'contain',
                  }}
                />
                <div>
                  <h2 style={{ fontSize: '1.35rem', color: '#3B2216' }}>
                    Jurnal Hutan {state.pandaName}
                  </h2>
                  <p style={{ fontSize: '0.84rem', color: '#5C3D2E', fontWeight: 700 }}>
                    Streak berkunjung: {state.streakDays} hari | Total elus: {state.totalPets} kali
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('wardrobe')}
                className="btn-tactile btn-cream"
                style={{ padding: '6px 12px', fontSize: '0.84rem' }}
              >
                <img src="/assets/icons/wardrobe.png" alt="" width={22} height={22} />
                <span>Lemari</span>
              </button>
            </div>

            {/* Integrated Daily Quests List */}
            <div>
              <h3 style={{ fontSize: '1.08rem', color: '#3B2216', marginBottom: '10px' }}>
                Catatan Misi Hari Ini
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {state.dailyQuests.map((q) => {
                  const complete = q.progress >= q.target;
                  return (
                    <div
                      key={q.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        padding: '8px 12px',
                        borderRadius: '14px',
                        background: 'rgba(255, 255, 255, 0.72)',
                        border: '1.5px solid #D9C4A3',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#3B2216' }}>
                          {q.title}
                        </div>
                        <div className="tabular-nums" style={{ fontSize: '0.78rem', color: '#5C3D2E', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <span>{q.progress}/{q.target}</span>
                          <span>|</span>
                          <img src="/assets/icons/coin.png" alt="" width={14} height={14} />
                          <span>+{q.rewardCoins} Koin</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={!complete || q.claimed}
                        onClick={() => claimQuest(q.id)}
                        className={`btn-tactile ${complete && !q.claimed ? 'btn-honey' : 'btn-cream'}`}
                        style={{ minWidth: '88px', minHeight: '38px', padding: '4px 12px', fontSize: '0.82rem' }}
                      >
                        {q.claimed ? 'Selesai' : complete ? 'Klaim' : 'Berjalan'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Latest Diary Story */}
            {latestDiary && (
              <div
                style={{
                  borderTop: '2px dashed #CBB99D',
                  paddingTop: '12px',
                }}
              >
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#8C4B16', marginBottom: '2px' }}>
                  Kisah Terbaru ({latestDiary.dateLabel})
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.02rem', color: '#3B2216', marginBottom: '4px' }}>
                  {latestDiary.title}
                </div>
                <p style={{ fontSize: '0.88rem', color: '#5C3D2E', fontWeight: 600 }}>
                  {latestDiary.body}
                </p>
              </div>
            )}

            {/* Wax-Sealed Love Letters Shortcut */}
            <div
              style={{
                borderTop: '2px dashed #CBB99D',
                paddingTop: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src="/assets/icons/letter.png" alt="" width={34} height={34} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1rem', color: '#3B2216' }}>
                    Surat Manis & Kenangan
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#5C3D2E', fontWeight: 700 }}>
                    {unreadLettersCount > 0
                      ? `Ada ${unreadLettersCount} surat baru menunggu dibuka.`
                      : 'Tulis surat baru di Pengaturan kapan saja.'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('memories')}
                className="btn-tactile btn-russet"
                style={{ flexShrink: 0 }}
              >
                Buka Surat
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Welcome Back Gift Modal (Zero Guilt) */}
      {welcomeGift && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wb-title"
          onClick={dismissWelcomeGift}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 75,
            background: 'rgba(38, 22, 14, 0.58)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            className="plaque-stone"
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', maxWidth: '360px', padding: '22px', textAlign: 'center' }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
              <img src="/assets/icons/gift.png" alt="" width={54} height={54} />
            </div>
            <h2 id="wb-title" style={{ fontSize: '1.35rem', color: '#3B2216', marginBottom: '8px' }}>
              Selamat Datang Kembali!
            </h2>
            <p style={{ fontSize: '0.92rem', color: '#5C3D2E', fontWeight: 600, marginBottom: '16px' }}>
              {welcomeGift.message}
            </p>
            <button
              type="button"
              onClick={dismissWelcomeGift}
              className="btn-tactile btn-honey"
              style={{ width: '100%' }}
            >
              Terima +{welcomeGift.coins} Koin Bambu
            </button>
          </div>
        </div>
      )}

      {/* Level Up Celebration */}
      {levelUpToast !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lv-up-title"
          onClick={dismissLevelUp}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 75,
            background: 'rgba(38, 22, 14, 0.58)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
            <div
              className="plaque-stone"
              onClick={(e) => e.stopPropagation()}
              style={{ width: '100%', maxWidth: '370px', padding: '20px', textAlign: 'center' }}
            >
              {(() => {
                const newStage = getGrowthStage(levelUpToast);
                const prevStage = getGrowthStage(Math.max(1, levelUpToast - 1));
                const evolved = newStage.stage !== prevStage.stage;
                const newMeta =
                  GROWTH_STAGES_META.find((m) => m.stage === newStage.stage) ?? GROWTH_STAGES_META[0];
                const prevMeta =
                  GROWTH_STAGES_META.find((m) => m.stage === prevStage.stage) ?? GROWTH_STAGES_META[0];
                const nextInfo = getNextStageInfo(levelUpToast);

                return (
                  <>
                    <div
                      style={{
                        display: 'inline-block',
                        padding: '3px 12px',
                        borderRadius: '999px',
                        background: evolved ? '#F4B83A' : '#DCECE3',
                        border: '1.5px solid #3B2216',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#3B2216',
                        marginBottom: '8px',
                      }}
                    >
                      {evolved ? `Evolusi Baru: ${newStage.label}!` : `Level ${levelUpToast} Tercapai!`}
                    </div>

                    {evolved ? (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '12px',
                          margin: '6px 0 12px',
                        }}
                      >
                        <img
                          src={getPandaSpriteSrc(
                            prevStage.stage,
                            'idle',
                            state.equippedAccessory,
                          )}
                          alt={prevMeta.label}
                          width={74}
                          height={74}
                          style={{ width: '74px', height: '74px', objectFit: 'contain', opacity: 0.72 }}
                        />
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: '#B8421E', fontWeight: 700 }}>
                          &rarr;
                        </span>
                        <div
                          style={{
                            width: '108px',
                            height: '108px',
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(244,184,58,0.45) 0%, transparent 72%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <img
                            src={getPandaSpriteSrc(
                              newStage.stage,
                              'idle',
                              state.equippedAccessory,
                            )}
                            alt={newMeta.label}
                            width={102}
                            height={102}
                            className="anim-panda-bounce"
                            style={{ width: '102px', height: '102px', objectFit: 'contain' }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0 10px' }}>
                        <img
                          src={getPandaSpriteSrc(
                            newStage.stage,
                            'idle',
                            state.equippedAccessory,
                          )}
                          alt={newMeta.label}
                          width={96}
                          height={96}
                          className="anim-panda-bounce"
                          style={{ width: '96px', height: '96px', objectFit: 'contain' }}
                        />
                      </div>
                    )}

                    <h2 id="lv-up-title" style={{ fontSize: '1.38rem', color: '#B8421E', marginBottom: '6px' }}>
                      {evolved
                        ? `${state.pandaName} Tumbuh Jadi ${newStage.label}!`
                        : `${state.pandaName} Naik ke Level ${levelUpToast}!`}
                    </h2>
                    <p style={{ fontSize: '0.88rem', color: '#3B2216', fontWeight: 700, marginBottom: '12px' }}>
                      {evolved
                        ? newMeta.description
                        : nextInfo
                          ? `${nextInfo.levelsLeft} level lagi untuk berevolusi menjadi ${nextInfo.next.label}!`
                          : `${state.pandaName} sudah mencapai tahap tertinggi sebagai Penjaga Hutan!`}
                    </p>
                    {evolved && (
                      <div
                        style={{
                          padding: '6px 10px',
                          borderRadius: '12px',
                          background: '#E9F3E7',
                          border: '1.5px solid #3F6B4E',
                          fontSize: '0.78rem',
                          fontWeight: 800,
                          color: '#234B30',
                          marginBottom: '14px',
                        }}
                      >
                        Keunggulan Terbuka: {newMeta.perkLabel}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={dismissLevelUp}
                      className="btn-tactile btn-russet"
                      style={{ width: '100%' }}
                    >
                      {evolved ? 'Lihat Wujud Baruku!' : 'Yeay, Lanjutkan!'}
                    </button>
                  </>
                );
              })()}
            </div>
        </div>
      )}

      <SettingsModal
        open={settingsOpen}
        state={state}
        cloudUser={cloudUser}
        cloudStatus={cloudStatus}
        cloudError={cloudError}
        lastSyncedAt={lastSyncedAt}
        onSignInGoogle={signInGoogle}
        onSignOutGoogle={signOutGoogle}
        onSyncNow={syncNow}
        onUpdateSettings={updateSettings}
        onSaveLoveNotes={saveLoveNotes}
        onImportState={importFullState}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}

export default App;
