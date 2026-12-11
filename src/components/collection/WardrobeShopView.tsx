import React, { useEffect, useState } from 'react';
import { ACCESSORY_CATALOG, DECOR_CATALOG, POSE_META, getGrowthStage } from '../../data/catalog';
import { AccessoryId, DecorId, GameState, PandaPose } from '../../types/game';
import { ArrowLeftIcon } from '../icons/CozyIcons';
import { RedPandaCharacter } from '../panda/RedPandaCharacter';

interface WardrobeShopViewProps {
  state: GameState;
  onBuyOrEquipAccessory: (id: AccessoryId) => void;
  onBuyOrToggleDecor: (id: DecorId) => void;
  onBackHome: () => void;
}

const STAGE_POSES: PandaPose[] = [
  'idle',
  'wave_hello',
  'eat',
  'threat',
  'sploot',
  'nap',
  'roll',
  'explore',
];

const SHORT_ACC_NAMES: Record<AccessoryId, string> = {
  none: 'Polos',
  clover: 'Semanggi',
  ribbon: 'Pita Pink',
  flower_crown: 'Sakura',
  scarf: 'Syal Rajut',
  beret: 'Baret',
  glasses: 'Kacamata',
  mushroom_hat: 'Topi Jamur',
};

const SHORT_DECOR_NAMES: Record<DecorId, string> = {
  moss_log: 'Dahan',
  cushion: 'Bantal',
  lantern: 'Lentera',
  sakura_tree: 'Sakura',
  tent: 'Tenda',
  onsen: 'Onsen',
};

function getDecorImage(id: DecorId): string {
  if (id === 'moss_log') return '/assets/items/acc-none.png';
  if (id === 'sakura_tree') return '/assets/items/acc-flower_crown.png';
  return `/assets/items/decor-${id}.png`;
}

export const WardrobeShopView: React.FC<WardrobeShopViewProps> = ({
  state,
  onBuyOrEquipAccessory,
  onBuyOrToggleDecor,
  onBackHome,
}) => {
  const [subTab, setSubTab] = useState<'accessories' | 'decor'>('accessories');
  const [previewAcc, setPreviewAcc] = useState<AccessoryId>(state.equippedAccessory);
  const [previewDecor, setPreviewDecor] = useState<DecorId>(
    state.equippedDecor[0] ?? 'cushion',
  );
  const [previewPose, setPreviewPose] = useState<PandaPose>('idle');
  const [poseCaption, setPoseCaption] = useState<string | null>(null);
  const [sparkleKey, setSparkleKey] = useState<number>(0);

  const stageInfo = getGrowthStage(state.level);

  useEffect(() => {
    setPreviewAcc(state.equippedAccessory);
  }, [state.equippedAccessory]);

  const cycleStagePose = () => {
    const idx = STAGE_POSES.indexOf(previewPose);
    const nextPose = STAGE_POSES[(idx + 1) % STAGE_POSES.length];
    setPreviewPose(nextPose);
    setSparkleKey((k) => k + 1);
    const label = POSE_META.find((p) => p.id === nextPose)?.title ?? nextPose;
    setPoseCaption(label);
    window.setTimeout(() => {
      setPoseCaption((prev) => (prev === label ? null : prev));
    }, 1800);
  };

  const triggerStagePop = () => {
    setSparkleKey((k) => k + 1);
  };

  const activeAccItem =
    ACCESSORY_CATALOG.find((a) => a.id === previewAcc) ?? ACCESSORY_CATALOG[0];
  const activeDecorItem =
    DECOR_CATALOG.find((d) => d.id === previewDecor) ?? DECOR_CATALOG[0];

  const isAccOwned = state.ownedAccessories.includes(activeAccItem.id);
  const isAccEquipped = state.equippedAccessory === activeAccItem.id;
  const canAffordAcc = state.coins >= activeAccItem.cost;

  const isDecorOwned = state.ownedDecor.includes(activeDecorItem.id);
  const isDecorEquipped = state.equippedDecor.includes(activeDecorItem.id);
  const canAffordDecor = state.coins >= activeDecorItem.cost;

  const liveDecorSet = new Set<DecorId>(state.equippedDecor);
  if (subTab === 'decor') {
    liveDecorSet.add(previewDecor);
  }

  const stageBg =
    subTab === 'accessories'
      ? '/assets/bg/bg-wardrobe.webp'
      : liveDecorSet.has('sakura_tree')
        ? '/assets/bg/bg-sakura.webp'
        : '/assets/bg/bg-day.webp';

  const displayAccessory: AccessoryId =
    subTab === 'accessories' ? previewAcc : state.equippedAccessory;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: '100%',
        background: '#4B2B1C',
      }}
    >
      {/* Full-Bleed Live Interactive Dressing & Garden Stage */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          position: 'relative',
          width: '100%',
          flex: 1,
          minHeight: '280px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
          background: '#2E4F39',
        }}
      >
        <img
          src={stageBg}
          alt={
            subTab === 'accessories'
              ? 'Ruang lemari kayu hangat dengan cermin bundar'
              : 'Latar taman hutan langsung'
          }
          width={720}
          height={1280}
          className="pointer-events-none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: subTab === 'accessories' ? 'center 72%' : 'center 64%',
            transition: 'opacity 0.25s ease',
          }}
        />

        {/* Top Legibility Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(24,18,12,0.52) 0%, transparent 32%, rgba(24,18,12,0.28) 100%)',
          }}
        />

        {/* Live Garden Decorations Previewed Directly in Scene */}
        {subTab === 'decor' && (
          <>
            {liveDecorSet.has('tent') && (
              <img
                src="/assets/items/decor-tent.png"
                alt=""
                width={100}
                height={100}
                aria-hidden="true"
                className="pointer-events-none"
                style={{
                  position: 'absolute',
                  left: '6px',
                  bottom: '54px',
                  width: '96px',
                  height: '96px',
                  objectFit: 'contain',
                  zIndex: 2,
                  filter:
                    previewDecor === 'tent'
                      ? 'drop-shadow(0 0 12px rgba(244,184,58,0.88))'
                      : 'drop-shadow(0 4px 6px rgba(28,18,12,0.32))',
                }}
              />
            )}

            {liveDecorSet.has('cushion') && (
              <img
                src="/assets/items/decor-cushion.png"
                alt=""
                width={76}
                height={76}
                aria-hidden="true"
                className="pointer-events-none"
                style={{
                  position: 'absolute',
                  left: '22px',
                  bottom: '22px',
                  width: '74px',
                  height: '74px',
                  objectFit: 'contain',
                  zIndex: 3,
                  filter:
                    previewDecor === 'cushion'
                      ? 'drop-shadow(0 0 12px rgba(244,184,58,0.88))'
                      : 'drop-shadow(0 4px 6px rgba(28,18,12,0.32))',
                }}
              />
            )}

            {liveDecorSet.has('lantern') && (
              <img
                src="/assets/items/decor-lantern.png"
                alt=""
                width={82}
                height={82}
                aria-hidden="true"
                className="pointer-events-none"
                style={{
                  position: 'absolute',
                  right: '14px',
                  bottom: '62px',
                  width: '78px',
                  height: '78px',
                  objectFit: 'contain',
                  zIndex: 2,
                  filter:
                    previewDecor === 'lantern'
                      ? 'drop-shadow(0 0 14px rgba(244,184,58,0.9))'
                      : 'drop-shadow(0 4px 6px rgba(28,18,12,0.32))',
                }}
              />
            )}

            {liveDecorSet.has('onsen') && (
              <div
                aria-hidden="true"
                className="pointer-events-none"
                style={{
                  position: 'absolute',
                  right: '6px',
                  bottom: '18px',
                  width: '96px',
                  height: '96px',
                  zIndex: 3,
                }}
              >
                <span
                  className="anim-steam"
                  style={{
                    position: 'absolute',
                    left: '34px',
                    top: '4px',
                    width: '13px',
                    height: '13px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.62)',
                  }}
                />
                <span
                  className="anim-steam"
                  style={{
                    position: 'absolute',
                    left: '54px',
                    top: '-2px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.48)',
                    animationDelay: '1.1s',
                  }}
                />
                <img
                  src="/assets/items/decor-onsen.png"
                  alt=""
                  width={96}
                  height={96}
                  style={{
                    width: '96px',
                    height: '96px',
                    objectFit: 'contain',
                    filter:
                      previewDecor === 'onsen'
                        ? 'drop-shadow(0 0 12px rgba(244,184,58,0.88))'
                        : 'drop-shadow(0 4px 6px rgba(28,18,12,0.32))',
                  }}
                />
              </div>
            )}

            {liveDecorSet.has('sakura_tree') && (
              <div
                className="pointer-events-none"
                style={{ position: 'absolute', inset: 0, zIndex: 2 }}
                aria-hidden="true"
              >
                {[18, 46, 74, 88].map((left, i) => (
                  <span
                    key={left}
                    className="anim-petal"
                    style={{
                      position: 'absolute',
                      left: `${left}%`,
                      top: '-8px',
                      width: '11px',
                      height: '7px',
                      borderRadius: '8px 0 8px 0',
                      background: '#F6A4B8',
                      animationDelay: `${i * 1.1}s`,
                    }}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* Floating Translucent Top Bar: Back + Lemari|Taman Pill Switcher + Coins */}
        <header
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'grid',
            gridTemplateColumns: 'auto 1fr auto',
            alignItems: 'center',
            gap: '8px',
            padding: 'calc(10px + env(safe-area-inset-top, 0px)) 12px 4px',
          }}
        >
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Kembali ke Taman"
            className="floating-icon-btn"
            style={{ width: '44px', height: '44px' }}
          >
            <ArrowLeftIcon size={18} />
          </button>

          <div
            role="tablist"
            aria-label="Pilih mode Lemari atau Taman"
            style={{
              justifySelf: 'center',
              display: 'inline-grid',
              gridTemplateColumns: '1fr 1fr',
              padding: '3px',
              borderRadius: '999px',
              background: 'rgba(251, 246, 236, 0.94)',
              border: '2px solid #3B2216',
              boxShadow: '0 3px 0 #2E180F',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'accessories'}
              onClick={() => setSubTab('accessories')}
              style={{
                minHeight: '36px',
                padding: '4px 14px',
                borderRadius: '999px',
                border: 'none',
                background: subTab === 'accessories' ? '#F4B83A' : 'transparent',
                color: '#3B2216',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.86rem',
                transition: 'background 0.15s ease',
              }}
            >
              Lemari
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'decor'}
              onClick={() => setSubTab('decor')}
              style={{
                minHeight: '36px',
                padding: '4px 14px',
                borderRadius: '999px',
                border: 'none',
                background: subTab === 'decor' ? '#F4B83A' : 'transparent',
                color: '#3B2216',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.86rem',
                transition: 'background 0.15s ease',
              }}
            >
              Taman
            </button>
          </div>

          <div className="coin-badge tabular-nums">
            <img src="/assets/icons/coin.png" alt="" width={18} height={18} />
            <span>{state.coins}</span>
          </div>
        </header>

        {/* Floating Quick Pose Cycle Icon (Single subtle secondary cue) */}
        <button
          type="button"
          onClick={cycleStagePose}
          aria-label="Ganti pose pratinjau Red Panda"
          title="Ganti pose"
          className="floating-icon-btn"
          style={{
            position: 'absolute',
            right: '12px',
            bottom: '34px',
            zIndex: 12,
            width: '44px',
            height: '44px',
          }}
        >
          <img src="/assets/icons/pose.png" alt="" width={26} height={26} />
        </button>

        {/* Center Direct-Tap Interactive Dressed Red Panda Stage */}
        <div
          style={{
            position: 'relative',
            zIndex: 6,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingBottom: '26px',
            flex: 1,
          }}
        >
          {poseCaption && (
            <div
              className="hud-pill-stone pointer-events-none"
              style={{
                marginBottom: '4px',
                padding: '3px 11px',
                fontSize: '0.73rem',
                fontWeight: 800,
                zIndex: 10,
              }}
            >
              Pose: {poseCaption}
            </div>
          )}

          {sparkleKey > 0 && (
            <div
              key={sparkleKey}
              aria-hidden="true"
              className="pointer-events-none"
              style={{ position: 'absolute', inset: '20% 25%', zIndex: 9 }}
            >
              <span
                className="anim-sparkle"
                style={{
                  position: 'absolute',
                  left: '14%',
                  top: '22%',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#F4B83A',
                  boxShadow: '0 0 8px #F4B83A',
                }}
              />
              <span
                className="anim-sparkle"
                style={{
                  position: 'absolute',
                  right: '16%',
                  top: '18%',
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  boxShadow: '0 0 8px #F4B83A',
                  animationDelay: '0.08s',
                }}
              />
            </div>
          )}

          <button
            type="button"
            onClick={cycleStagePose}
            aria-label={`Ketuk ${state.pandaName} untuk ganti pose`}
            style={{
              width: '216px',
              background: 'radial-gradient(circle at 50% 56%, rgba(255,244,218,0.28) 0%, transparent 68%)',
              border: 'none',
              padding: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <RedPandaCharacter
              pose={previewPose}
              stage={stageInfo.stage}
              accessory={displayAccessory}
              sizeMode="normal"
            />
          </button>
        </div>
      </div>

      {/* Warm Wooden Shelf Drawer with Single Contextual Action Strip + Visual Grid */}
      <section
        aria-label={subTab === 'accessories' ? 'Koleksi outfit Lemari' : 'Koleksi dekorasi Taman'}
        style={{
          position: 'relative',
          zIndex: 14,
          marginTop: '-18px',
          background: 'linear-gradient(180deg, #5C3522 0%, #442517 100%)',
          borderTop: '4px solid #3B2216',
          borderTopLeftRadius: '26px',
          borderTopRightRadius: '26px',
          padding: '12px 12px calc(102px + env(safe-area-inset-bottom, 0px))',
          boxShadow: 'inset 0 2px 0 rgba(255, 224, 178, 0.22)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {/* Single Contextual Action Strip for Selected Item */}
        {subTab === 'accessories' ? (
          <div
            style={{
              background: '#FBF6EC',
              border: '2px solid #3B2216',
              borderRadius: '16px',
              padding: '8px 10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.8)',
            }}
          >
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.94rem', color: '#3B2216' }}>
                {activeAccItem.name}
              </div>
              <p
                style={{
                  fontSize: '0.71rem',
                  fontWeight: 600,
                  color: '#5C3D2E',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {activeAccItem.description}
              </p>
            </div>
            <button
              type="button"
              disabled={(!isAccOwned && !canAffordAcc) || (activeAccItem.id === 'none' && isAccEquipped)}
              onClick={() => {
                triggerStagePop();
                onBuyOrEquipAccessory(activeAccItem.id);
              }}
              className={`btn-tactile ${
                isAccEquipped ? 'btn-moss' : isAccOwned ? 'btn-honey' : 'btn-russet'
              }`}
              style={{ minHeight: '42px', padding: '4px 14px', fontSize: '0.82rem', flexShrink: 0 }}
            >
              {isAccEquipped
                ? activeAccItem.id === 'none'
                  ? 'Dipakai'
                  : 'Lepas'
                : isAccOwned
                  ? 'Pakai'
                  : `Beli · ${activeAccItem.cost}`}
            </button>
          </div>
        ) : (
          <div
            style={{
              background: '#FBF6EC',
              border: '2px solid #3B2216',
              borderRadius: '16px',
              padding: '8px 10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.8)',
            }}
          >
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.94rem', color: '#3B2216' }}>
                {activeDecorItem.name}
              </div>
              <p
                style={{
                  fontSize: '0.71rem',
                  fontWeight: 600,
                  color: '#5C3D2E',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {activeDecorItem.description}
              </p>
            </div>
            <button
              type="button"
              disabled={!isDecorOwned && !canAffordDecor}
              onClick={() => {
                triggerStagePop();
                onBuyOrToggleDecor(activeDecorItem.id);
              }}
              className={`btn-tactile ${
                isDecorEquipped ? 'btn-moss' : isDecorOwned ? 'btn-honey' : 'btn-russet'
              }`}
              style={{ minHeight: '42px', padding: '4px 14px', fontSize: '0.82rem', flexShrink: 0 }}
            >
              {isDecorEquipped
                ? 'Terpasang'
                : isDecorOwned
                  ? 'Pasang'
                  : `Beli · ${activeDecorItem.cost}`}
            </button>
          </div>
        )}

        {/* Clean Visual Icon Shelf Grid */}
        {subTab === 'accessories' ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '7px',
            }}
          >
            {ACCESSORY_CATALOG.map((item) => {
              const owned = state.ownedAccessories.includes(item.id);
              const equipped = state.equippedAccessory === item.id;
              const selected = previewAcc === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  aria-label={`${item.name}${equipped ? ', sedang dipakai' : owned ? ', sudah dimiliki' : `, harga ${item.cost} koin`}`}
                  onClick={() => {
                    setPreviewAcc(item.id);
                    triggerStagePop();
                  }}
                  style={{
                    position: 'relative',
                    minWidth: 0,
                    overflow: 'hidden',
                    minHeight: '70px',
                    padding: '6px 4px',
                    borderRadius: '14px',
                    border: selected
                      ? '2.5px solid #F4B83A'
                      : equipped
                        ? '2px solid #4B8352'
                        : '1.5px solid #8A5B3E',
                    background: selected ? '#FFF4D8' : '#FBF6EC',
                    boxShadow: selected
                      ? '0 0 0 2px rgba(244,184,58,0.45), 0 3px 0 #2E180F'
                      : '0 3px 0 #2E180F',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '3px',
                  }}
                >
                  {equipped ? (
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        width: '16px',
                        height: '16px',
                        borderRadius: '999px',
                        background: '#3F6B4E',
                        color: '#FFFFFF',
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      ✓
                    </span>
                  ) : (
                    !owned && (
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: '4px',
                          right: '4px',
                          padding: '0 5px',
                          borderRadius: '999px',
                          background: '#7C3F0E',
                          color: '#FFFFFF',
                          fontSize: '0.58rem',
                          fontWeight: 800,
                        }}
                      >
                        {item.cost}
                      </span>
                    )
                  )}
                  <img
                    src={`/assets/items/acc-${item.id}.png`}
                    alt=""
                    width={40}
                    height={40}
                    style={{ width: '40px', height: '40px', objectFit: 'contain' }}
                  />
                  <span
                    style={{
                      width: '100%',
                      fontSize: '0.67rem',
                      fontWeight: 800,
                      color: '#3B2216',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      textAlign: 'center',
                    }}
                  >
                    {SHORT_ACC_NAMES[item.id]}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '8px',
            }}
          >
            {DECOR_CATALOG.map((item) => {
              const owned = state.ownedDecor.includes(item.id);
              const equipped = state.equippedDecor.includes(item.id);
              const selected = previewDecor === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  aria-label={`${item.name}${equipped ? ', terpasang' : owned ? ', sudah dimiliki' : `, harga ${item.cost} koin`}`}
                  onClick={() => {
                    setPreviewDecor(item.id);
                    triggerStagePop();
                  }}
                  style={{
                    position: 'relative',
                    minWidth: 0,
                    overflow: 'hidden',
                    minHeight: '74px',
                    padding: '6px 6px',
                    borderRadius: '14px',
                    border: selected
                      ? '2.5px solid #F4B83A'
                      : equipped
                        ? '2px solid #4B8352'
                        : '1.5px solid #8A5B3E',
                    background: selected ? '#E9F3E7' : '#FBF6EC',
                    boxShadow: selected
                      ? '0 0 0 2px rgba(244,184,58,0.45), 0 3px 0 #2E180F'
                      : '0 3px 0 #2E180F',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                  }}
                >
                  {equipped ? (
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: '5px',
                        right: '5px',
                        width: '16px',
                        height: '16px',
                        borderRadius: '999px',
                        background: '#3F6B4E',
                        color: '#FFFFFF',
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      ✓
                    </span>
                  ) : (
                    !owned && (
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: '5px',
                          right: '5px',
                          padding: '0 5px',
                          borderRadius: '999px',
                          background: '#7C3F0E',
                          color: '#FFFFFF',
                          fontSize: '0.6rem',
                          fontWeight: 800,
                        }}
                      >
                        {item.cost}
                      </span>
                    )
                  )}
                  <img
                    src={getDecorImage(item.id)}
                    alt=""
                    width={42}
                    height={42}
                    style={{ width: '42px', height: '42px', objectFit: 'contain' }}
                  />
                  <span
                    style={{
                      width: '100%',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: '#3B2216',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      textAlign: 'center',
                    }}
                  >
                    {SHORT_DECOR_NAMES[item.id]}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
