import React, { useEffect, useMemo, useState } from 'react';
import {
  EXPEDITION_ENCOUNTERS,
  EXPEDITION_GEAR,
  EXPEDITION_LOGS,
  EXPEDITION_SNACKS,
  MAP_MILESTONES,
  ROUTE_CONDITIONS,
  getGrowthStage,
} from '../../data/catalog';
import { ExpeditionResult } from '../../hooks/useGameState';
import {
  ExpeditionGearId,
  ExpeditionSnackId,
  GameState,
  MapMilestone,
  RouteConditionId,
} from '../../types/game';
import { CloseIcon, StarIcon } from '../icons/CozyIcons';
import { VictoryModal } from '../games/VictoryModal';
import { getPandaFallbackSrc, getPandaSpriteSrc } from '../../utils/pandaSprite';

interface ForestMapViewProps {
  state: GameState;
  onStartExpedition: (
    nodeId: number,
    snackId: ExpeditionSnackId,
    gearId: ExpeditionGearId,
  ) => void;
  onResolveEncounter: (choiceIndex: number) => void;
  onCheerExpedition: () => boolean;
  onClaimExpedition: () => ExpeditionResult | null;
}

const NODE_COORDS: Record<number, { x: number; y: number }> = {
  1: { x: 24, y: 80 },
  2: { x: 73, y: 67 },
  3: { x: 27, y: 54 },
  4: { x: 74, y: 42 },
  5: { x: 29, y: 28 },
  6: { x: 68, y: 15 },
};

const SNACK_ICONS: Record<ExpeditionSnackId, string> = {
  rebung_cepat: '/assets/items/food-bambu.png',
  apel_madu: '/assets/items/food-apel.png',
  kue_beri: '/assets/items/food-kue_madu.png',
};

const GEAR_ICONS: Record<ExpeditionGearId, string> = {
  kompas_daun: '/assets/icons/explore.png',
  keranjang_anyam: '/assets/icons/gift.png',
  payung_jamur: '/assets/items/acc-mushroom_hat.png',
};

function resolveConditionPalette(cond?: RouteConditionId | null) {
  if (cond === 'gerimis_lumut') {
    return {
      sky: 'linear-gradient(180deg, #91AEB3 0%, #CEE0DC 62%, #76A279 100%)',
      hillBack: '#4F7A5B',
      hillFront: '#3C6549',
      tree: '#2A4E36',
    };
  }
  if (cond === 'hujan_kelopak') {
    return {
      sky: 'linear-gradient(180deg, #F6CDD6 0%, #FDECEF 62%, #92BD82 100%)',
      hillBack: '#6E9A6E',
      hillFront: '#538259',
      tree: '#396242',
    };
  }
  if (cond === 'pelangi_lembah') {
    return {
      sky: 'linear-gradient(180deg, #9DD7EE 0%, #FFF2D2 64%, #8EC67D 100%)',
      hillBack: '#5D9969',
      hillFront: '#467E53',
      tree: '#2E5E3B',
    };
  }
  return {
    sky: 'linear-gradient(180deg, #A9DED2 0%, #E7F5EA 62%, #8BC27A 100%)',
    hillBack: '#589364',
    hillFront: '#40784D',
    tree: '#2A5837',
  };
}

export const ForestMapView: React.FC<ForestMapViewProps> = ({
  state,
  onStartExpedition,
  onResolveEncounter,
  onCheerExpedition,
  onClaimExpedition,
}) => {
  const highestUnlocked = useMemo(() => {
    const unlocked = MAP_MILESTONES.filter((m) => state.level >= m.requiredLevel);
    return unlocked[unlocked.length - 1] ?? MAP_MILESTONES[0];
  }, [state.level]);

  const unlockedCount = useMemo(
    () => MAP_MILESTONES.filter((m) => state.level >= m.requiredLevel).length,
    [state.level],
  );

  const [selectedId, setSelectedId] = useState<number>(highestUnlocked.id);
  const [showLoadout, setShowLoadout] = useState(false);
  const [selectedSnack, setSelectedSnack] = useState<ExpeditionSnackId>('rebung_cepat');
  const [selectedGear, setSelectedGear] = useState<ExpeditionGearId>('kompas_daun');
  const [now, setNow] = useState<number>(() => Date.now());
  const [claimedResult, setClaimedResult] = useState<ExpeditionResult | null>(null);
  const [cheerBursts, setCheerBursts] = useState<number[]>([]);
  const [mapBubble, setMapBubble] = useState<string | null>(null);
  const [pandaMapHop, setPandaMapHop] = useState(false);
  const [exploreFallback, setExploreFallback] = useState(false);
  const [peekFallback, setPeekFallback] = useState(false);

  const active = state.activeExpedition;
  const currentStage = getGrowthStage(state.level).stage;

  useEffect(() => {
    setExploreFallback(false);
    setPeekFallback(false);
  }, [state.equippedAccessory, currentStage]);

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [active]);

  useEffect(() => {
    if (!showLoadout) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowLoadout(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLoadout]);

  const selectedNode: MapMilestone =
    MAP_MILESTONES.find((m) => m.id === (active ? active.nodeId : selectedId)) ?? MAP_MILESTONES[0];

  const isSelectedUnlocked = state.level >= selectedNode.requiredLevel;
  const hasOutfitSynergy = state.equippedAccessory !== 'none';

  const exploreSpriteSrc = exploreFallback
    ? getPandaFallbackSrc(currentStage, 'explore')
    : getPandaSpriteSrc(currentStage, 'explore', state.equippedAccessory);

  const peekSpriteSrc = peekFallback
    ? getPandaFallbackSrc(currentStage, 'peek')
    : getPandaSpriteSrc(currentStage, 'peek', state.equippedAccessory);

  const activeTotalMs = active ? Math.max(1000, active.endsAt - active.startedAt) : 1000;
  const activeElapsedMs = active ? Math.max(0, Math.min(activeTotalMs, now - active.startedAt)) : 0;
  const activeProgressPct = active ? Math.min(100, Math.round((activeElapsedMs / activeTotalMs) * 100)) : 0;
  const remainingSec = active ? Math.max(0, Math.ceil((active.endsAt - now) / 1000)) : 0;

  const activeEncounter = useMemo(() => {
    if (!active?.pendingEncounterId || active.encounterResolved) return null;
    return EXPEDITION_ENCOUNTERS.find((e) => e.id === active.pendingEncounterId) ?? null;
  }, [active?.pendingEncounterId, active?.encounterResolved]);

  const activeCondition = useMemo(() => {
    if (!active) return null;
    return ROUTE_CONDITIONS.find((c) => c.id === active.conditionId) ?? null;
  }, [active]);

  const dioramaPalette = useMemo(
    () => resolveConditionPalette(active?.conditionId),
    [active?.conditionId],
  );

  const logIndex = active
    ? Math.min(EXPEDITION_LOGS.length - 1, Math.floor((activeProgressPct / 100) * EXPEDITION_LOGS.length))
    : 0;

  const pandaMarkerPos = useMemo(() => {
    if (!active) {
      return NODE_COORDS[selectedNode.id] ?? NODE_COORDS[1];
    }
    const targetCoord = NODE_COORDS[active.nodeId] ?? NODE_COORDS[1];
    const prevCoord = NODE_COORDS[Math.max(1, active.nodeId - 1)] ?? targetCoord;
    const t = activeProgressPct / 100;
    if (active.nodeId === 1) {
      return {
        x: targetCoord.x + Math.sin(t * Math.PI) * 5,
        y: Math.min(86, targetCoord.y + 6 - t * 6),
      };
    }
    return {
      x: prevCoord.x + (targetCoord.x - prevCoord.x) * t,
      y: prevCoord.y + (targetCoord.y - prevCoord.y) * t,
    };
  }, [active, activeProgressPct, selectedNode.id]);

  const handleOpenLoadout = () => {
    if (!isSelectedUnlocked || active) return;
    setShowLoadout(true);
  };

  const handleStart = () => {
    if (!isSelectedUnlocked || active) return;
    const snackObj = EXPEDITION_SNACKS.find((s) => s.id === selectedSnack);
    if (snackObj && state.coins < snackObj.cost) return;
    onStartExpedition(selectedNode.id, selectedSnack, selectedGear);
    setShowLoadout(false);
  };

  const handleCheer = () => {
    const ok = onCheerExpedition();
    if (ok) {
      const id = Date.now() + Math.random();
      setCheerBursts((prev) => [...prev.slice(-3), id]);
      window.setTimeout(() => {
        setCheerBursts((prev) => prev.filter((item) => item !== id));
      }, 900);
    }
  };

  const handleTapMapExplorer = () => {
    setPandaMapHop(false);
    window.requestAnimationFrame(() => setPandaMapHop(true));
    window.setTimeout(() => setPandaMapHop(false), 450);

    const msg = active
      ? remainingSec > 0
        ? 'Sebentar lagi sampai tujuan!'
        : 'Oleh-oleh sudah siap dibuka!'
      : 'Ayo berangkat berpetualang!';
    setMapBubble(msg);
    window.setTimeout(() => {
      setMapBubble((prev) => (prev === msg ? null : prev));
    }, 2400);

    if (active && remainingSec > 0) {
      handleCheer();
    }
  };

  const handleClaim = () => {
    const res = onClaimExpedition();
    if (res) {
      setClaimedResult(res);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? `${m}m ${s.toString().padStart(2, '0')}d` : `${s}d`;
  };

  const pathD = useMemo(() => {
    const pts = MAP_MILESTONES.map((m) => NODE_COORDS[m.id]);
    if (pts.length === 0) return '';
    return pts.reduce((acc, p, idx) => {
      if (idx === 0) return `M ${p.x} ${p.y}`;
      const prev = pts[idx - 1];
      const midY = (prev.y + p.y) / 2;
      return `${acc} C ${prev.x} ${midY}, ${p.x} ${midY}, ${p.x} ${p.y}`;
    }, '');
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        flex: 1,
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: '#244530',
      }}
    >
      {/* Full-bleed Painted Adventure Map Canvas */}
      <img
        src="/assets/bg/bg-map.webp"
        alt="Peta jelajah hutan Red Panda"
        width={720}
        height={1280}
        className="pointer-events-none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
        }}
      />

      {/* Ambient Weather Overlays for Living Map */}
      {active?.conditionId === 'hujan_kelopak' && (
        <div className="pointer-events-none" style={{ position: 'absolute', inset: 0, zIndex: 3 }} aria-hidden="true">
          {[16, 42, 68, 86].map((left, idx) => (
            <span
              key={left}
              className="anim-petal"
              style={{
                position: 'absolute',
                left: `${left}%`,
                top: '-10px',
                width: '10px',
                height: '7px',
                borderRadius: '8px 0 8px 0',
                background: '#F6A4B8',
                animationDelay: `${idx * 1.2}s`,
              }}
            />
          ))}
        </div>
      )}

      {active?.conditionId === 'gerimis_lumut' && (
        <svg
          viewBox="0 0 400 600"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.34, zIndex: 3 }}
        >
          {[40, 110, 185, 255, 325, 370].map((rx, idx) => (
            <line
              key={rx}
              x1={rx}
              y1={(idx * 65) % 360}
              x2={rx - 14}
              y2={((idx * 65) % 360) + 34}
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}

      {active?.conditionId === 'pelangi_lembah' && (
        <div
          aria-hidden="true"
          className="pointer-events-none"
          style={{
            position: 'absolute',
            top: '-30px',
            left: '10%',
            right: '10%',
            height: '130px',
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse at top, rgba(255,214,130,0.22) 0%, rgba(160,232,198,0.12) 48%, transparent 72%)',
            zIndex: 3,
          }}
        />
      )}

      {/* Soft top/bottom legibility gradient scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(20,38,26,0.48) 0%, rgba(20,38,26,0.06) 24%, rgba(20,38,26,0.04) 62%, rgba(20,38,26,0.56) 100%)',
        }}
      />

      {/* Floating Top Scrim HUD */}
      <header
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: 'calc(10px + env(safe-area-inset-top, 0px)) 14px 4px',
        }}
      >
        <div className="coin-badge tabular-nums" style={{ flexShrink: 0 }}>
          <img src="/assets/icons/coin.png" alt="" width={18} height={18} />
          <span>{state.coins}</span>
        </div>

        <div
          className="hud-pill-stone"
          style={{
            padding: '4px 12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            lineHeight: 1.12,
            minWidth: 0,
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.92rem',
              fontWeight: 700,
              color: '#3B2216',
              whiteSpace: 'nowrap',
            }}
          >
            Jelajahi Hutan
          </h1>
          <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#5C3D2E' }}>
            {unlockedCount}/6 Lokasi Terbuka
          </span>
        </div>

        <div
          className="hud-pill-stone"
          style={{
            padding: '5px 9px',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            background: hasOutfitSynergy ? '#FFF2CE' : '#FBF6EC',
            borderColor: hasOutfitSynergy ? '#B8421E' : '#3B2216',
            flexShrink: 0,
          }}
          title={hasOutfitSynergy ? 'Outfit aktif memberi +15% hadiah ekspedisi' : 'Pakai outfit di Lemari untuk +15% bonus'}
        >
          <span
            aria-hidden="true"
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '999px',
              background: hasOutfitSynergy ? '#4B8352' : '#9B7B5E',
              border: '1.5px solid #3B2216',
              flexShrink: 0,
            }}
          />
          <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#3B2216', whiteSpace: 'nowrap' }}>
            {hasOutfitSynergy ? '+15% Outfit' : 'Tanpa Outfit'}
          </span>
        </div>
      </header>

      {/* Interactive Winding Trail & Milestones */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          flex: 1,
          minHeight: '260px',
          width: '100%',
        }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
          }}
        >
          <path
            d={pathD}
            fill="none"
            stroke="rgba(59, 34, 22, 0.55)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeDasharray="4 3"
          />
          <path
            d={pathD}
            fill="none"
            stroke="#FFF4DA"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="4 3"
          />
        </svg>

        {/* 6 Spaced Milestone Medallions */}
        {MAP_MILESTONES.map((node) => {
          const coord = NODE_COORDS[node.id];
          const unlocked = state.level >= node.requiredLevel;
          const isSelected = selectedNode.id === node.id;
          const stars = state.nodeStars[node.id] ?? 0;

          return (
            <div
              key={node.id}
              style={{
                position: 'absolute',
                left: `${coord.x}%`,
                top: `${coord.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: isSelected ? 8 : 6,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div style={{ position: 'relative' }}>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="anim-radar-pulse pointer-events-none"
                    style={{
                      position: 'absolute',
                      inset: '-7px',
                      borderRadius: '999px',
                      border: '2.5px solid #F4B83A',
                    }}
                  />
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (!active) setSelectedId(node.id);
                  }}
                  aria-label={`${node.name}, ${unlocked ? `Terbuka, ${stars} bintang` : `Terkunci, perlu Level ${node.requiredLevel}`}`}
                  aria-pressed={isSelected}
                  style={{
                    position: 'relative',
                    width: '48px',
                    height: '48px',
                    borderRadius: '999px',
                    border: isSelected ? '3px solid #3B2216' : '2.5px solid #3B2216',
                    background: !unlocked
                      ? '#D6C8B0'
                      : isSelected
                        ? '#F4B83A'
                        : stars > 0
                          ? '#4B8352'
                          : '#FBF6EC',
                    color: !unlocked ? '#5C3D2E' : stars > 0 && !isSelected ? '#FFFFFF' : '#3B2216',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.02rem',
                    lineHeight: 1,
                    boxShadow: isSelected
                      ? '0 0 0 4px rgba(244, 184, 58, 0.52), 0 4px 0 #2E180F'
                      : '0 3px 0 #2E180F',
                    transition: 'transform 0.14s ease',
                    transform: isSelected ? 'scale(1.08)' : 'scale(1)',
                  }}
                >
                  <span>{node.id}</span>
                  {!unlocked && (
                    <span style={{ fontSize: '0.56rem', fontWeight: 800, marginTop: '1px' }}>
                      Lv.{node.requiredLevel}
                    </span>
                  )}
                </button>
              </div>

              {/* Micro Name Pill + Star Pips */}
              <div
                className="pointer-events-none"
                style={{
                  marginTop: '3px',
                  padding: '2px 7px',
                  borderRadius: '999px',
                  background: isSelected ? '#FFF2CE' : 'rgba(251, 246, 236, 0.94)',
                  border: '1.5px solid #3B2216',
                  color: '#3B2216',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  whiteSpace: 'nowrap',
                  maxWidth: '132px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  boxShadow: '0 2px 4px rgba(24,42,30,0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                }}
              >
                <span>{node.name}</span>
              </div>

              {unlocked && stars > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none"
                  style={{ display: 'flex', gap: '1px', marginTop: '1px' }}
                >
                  {[1, 2, 3].map((idx) => (
                    <StarIcon key={idx} size={10} filled={stars >= idx} />
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Interactive Dressed Red Panda Explorer Marker */}
        <div
          style={{
            position: 'absolute',
            left: `${pandaMarkerPos.x}%`,
            top: `${pandaMarkerPos.y}%`,
            transform: 'translate(-50%, -86%)',
            zIndex: 9,
            transition: 'left 0.4s ease, top 0.4s ease',
          }}
        >
          {mapBubble && (
            <div
              className="hud-pill-stone pointer-events-none"
              style={{
                position: 'absolute',
                bottom: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                marginBottom: '4px',
                padding: '3px 9px',
                fontSize: '0.67rem',
                fontWeight: 800,
                whiteSpace: 'nowrap',
                zIndex: 12,
              }}
            >
              {mapBubble}
            </div>
          )}

          <button
            type="button"
            onClick={handleTapMapExplorer}
            aria-label={`Ketuk ${state.pandaName} penjelajah di peta`}
            className={pandaMapHop ? 'anim-panda-bounce' : active ? 'anim-panda-walk' : 'anim-panda-breathe'}
            style={{
              width: active ? '64px' : '58px',
              height: active ? '64px' : '58px',
              padding: 0,
              border: 'none',
              borderRadius: '999px',
              background: active
                ? 'radial-gradient(circle, rgba(244,184,58,0.48) 0%, transparent 72%)'
                : 'radial-gradient(circle, rgba(251,246,236,0.42) 0%, transparent 72%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={exploreSpriteSrc}
              alt=""
              width={64}
              height={64}
              onError={() => setExploreFallback(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 4px 6px rgba(42,26,14,0.4))',
              }}
            />
          </button>
        </div>
      </div>

      {/* Bottom Floating Card: Destination Bar (Idle) OR Compact Journey Dock (Active) */}
      <div
        style={{
          position: 'relative',
          zIndex: 12,
          padding: '4px 12px calc(94px + env(safe-area-inset-bottom, 0px))',
        }}
      >
        {!active ? (
          <section
            aria-label="Detail lokasi ekspedisi"
            style={{
              background: '#FBF6EC',
              border: '2.5px solid #3B2216',
              borderRadius: '20px',
              padding: '10px 13px',
              boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.8), 0 5px 0 #2E180F, 0 10px 22px rgba(20,38,26,0.34)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '21px',
                      height: '21px',
                      borderRadius: '999px',
                      background: '#F4B83A',
                      border: '1.5px solid #3B2216',
                      fontSize: '0.73rem',
                      fontWeight: 800,
                      color: '#3B2216',
                      flexShrink: 0,
                    }}
                  >
                    {selectedNode.id}
                  </span>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: '#3B2216',
                    }}
                  >
                    {selectedNode.name}
                  </h2>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#5C3D2E', fontWeight: 600, marginTop: '2px', lineHeight: 1.3 }}>
                  {selectedNode.subtitle}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '2px',
                  flexShrink: 0,
                  padding: '3px 7px',
                  borderRadius: '999px',
                  background: '#EFE4D1',
                  border: '1.5px solid #CBB99D',
                }}
                aria-label={`${state.nodeStars[selectedNode.id] ?? 0} dari 3 bintang`}
              >
                {[1, 2, 3].map((idx) => (
                  <StarIcon
                    key={idx}
                    size={14}
                    filled={(state.nodeStars[selectedNode.id] ?? 0) >= idx}
                  />
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    background: '#EFE4D1',
                    border: '1.5px solid #CBB99D',
                    borderRadius: '999px',
                    padding: '3px 8px',
                    fontSize: '0.71rem',
                    fontWeight: 800,
                    color: '#3B2216',
                  }}
                >
                  {selectedNode.durationSec}d
                </span>
                <span
                  style={{
                    background: '#EFE4D1',
                    border: '1.5px solid #CBB99D',
                    borderRadius: '999px',
                    padding: '3px 8px',
                    fontSize: '0.71rem',
                    fontWeight: 800,
                    color: '#3B2216',
                  }}
                >
                  {selectedNode.coinMin}-{selectedNode.coinMax} Koin · +{selectedNode.xpReward} XP
                </span>
              </div>

              {isSelectedUnlocked ? (
                <button
                  type="button"
                  onClick={handleOpenLoadout}
                  className="btn-tactile btn-honey"
                  style={{ minHeight: '44px', padding: '6px 16px', fontSize: '0.88rem' }}
                >
                  Siapkan Ekspedisi
                </button>
              ) : (
                <div
                  style={{
                    minHeight: '44px',
                    padding: '6px 12px',
                    borderRadius: '14px',
                    background: '#EFE4D1',
                    border: '1.5px solid #9B7B5E',
                    color: '#5C3D2E',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  Terbuka di Level {selectedNode.requiredLevel}
                </div>
              )}
            </div>
          </section>
        ) : (
          /* Compact Active Journey Dock (~176px tall: 100% visible above navbar) */
          <section
            aria-label="Ekspedisi sedang berlangsung"
            style={{
              background: '#FBF6EC',
              border: '2.5px solid #3B2216',
              borderRadius: '20px',
              padding: '10px 12px',
              boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.8), 0 5px 0 #2E180F, 0 10px 22px rgba(20,38,26,0.34)',
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
            }}
          >
            {/* Compact Header Row */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.94rem',
                    fontWeight: 700,
                    color: '#3B2216',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  Menuju {selectedNode.name}
                </h2>
                {activeCondition && (
                  <p
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: '#3F6B4E',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    Cuaca: {activeCondition.name} · {activeCondition.effectLabel}
                  </p>
                )}
              </div>

              <div
                style={{
                  background: '#FFF2CE',
                  border: '1.5px solid #B8421E',
                  borderRadius: '999px',
                  padding: '3px 9px',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  color: '#3B2216',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                Tas Bonus: +{active.bonusCoins}K · +{active.bonusXp}XP
              </div>
            </div>

            {/* 68px Seamless Periodic SVG Diorama Strip (Tap to Cheer!) */}
            <button
              type="button"
              onClick={() => {
                if (remainingSec > 0) handleCheer();
              }}
              aria-label={remainingSec > 0 ? `Ketuk untuk menyemangati ${state.pandaName}` : `${state.pandaName} sudah tiba`}
              style={{
                position: 'relative',
                width: '100%',
                height: '68px',
                padding: 0,
                borderRadius: '14px',
                border: '2px solid #3B2216',
                overflow: 'hidden',
                background: dioramaPalette.sky,
                display: 'block',
              }}
            >
              {/* Seamless Periodic Scrolling Rolling Hills + Pines (0..400 exact repeat at 400..800) */}
              <svg
                viewBox="0 0 800 68"
                preserveAspectRatio="none"
                aria-hidden="true"
                className={remainingSec > 0 ? 'anim-trail-scroll pointer-events-none' : 'pointer-events-none'}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: '200%',
                  height: '100%',
                }}
              >
                <path
                  d="M0 44 Q100 22 200 40 T400 44 Q500 22 600 40 T800 44 L800 68 L0 68 Z"
                  fill={dioramaPalette.hillBack}
                  opacity="0.72"
                />
                <path
                  d="M0 50 Q80 38 160 48 T320 46 T400 50 Q480 38 560 48 T720 46 T800 50 L800 68 L0 68 Z"
                  fill={dioramaPalette.hillFront}
                />
                {[42, 130, 238, 336, 442, 530, 638, 736].map((tx) => (
                  <polygon
                    key={tx}
                    points={`${tx},48 ${tx + 8},26 ${tx + 16},48`}
                    fill={dioramaPalette.tree}
                    opacity="0.88"
                  />
                ))}
              </svg>

              {/* Warm Trail Floor */}
              <div
                aria-hidden="true"
                className="pointer-events-none"
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: '16px',
                  background: 'linear-gradient(180deg, #B57A48 0%, #83512B 100%)',
                  borderTop: '1.5px solid #5C3D2E',
                }}
              />

              {/* Dust Puffs Behind Panda */}
              {remainingSec > 0 && (
                <span
                  aria-hidden="true"
                  className="anim-dust-puff pointer-events-none"
                  style={{
                    position: 'absolute',
                    left: `${Math.max(4, Math.min(72, activeProgressPct) - 5)}%`,
                    bottom: '10px',
                    width: '10px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'rgba(247, 234, 210, 0.78)',
                  }}
                />
              )}

              {/* Dressed Walking Red Panda */}
              <img
                src={exploreSpriteSrc}
                alt=""
                width={52}
                height={52}
                onError={() => setExploreFallback(true)}
                className={remainingSec > 0 ? 'anim-panda-walk pointer-events-none' : 'anim-panda-breathe pointer-events-none'}
                style={{
                  position: 'absolute',
                  left: `${Math.max(9, Math.min(78, activeProgressPct))}%`,
                  bottom: '6px',
                  transform: 'translateX(-50%)',
                  width: '50px',
                  height: '50px',
                  objectFit: 'contain',
                  transition: 'left 0.3s linear',
                  filter: 'drop-shadow(0 3px 4px rgba(34,20,10,0.4))',
                }}
              />

              {/* Finish Gift Box */}
              <img
                src="/assets/icons/gift.png"
                alt=""
                width={26}
                height={26}
                aria-hidden="true"
                className="pointer-events-none"
                style={{
                  position: 'absolute',
                  right: '8px',
                  bottom: '9px',
                  width: '26px',
                  height: '26px',
                  objectFit: 'contain',
                }}
              />

              {/* Cheer -5d! + Heart Pop Bursts */}
              {cheerBursts.map((id) => (
                <React.Fragment key={id}>
                  <img
                    src="/assets/icons/mood.png"
                    alt=""
                    width={22}
                    height={22}
                    aria-hidden="true"
                    className="anim-float-heart pointer-events-none"
                    style={{
                      position: 'absolute',
                      left: `${Math.max(12, Math.min(78, activeProgressPct))}%`,
                      top: '6px',
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="anim-float-heart pointer-events-none"
                    style={{
                      position: 'absolute',
                      left: `${Math.max(16, Math.min(82, activeProgressPct + 7))}%`,
                      top: '14px',
                      background: '#FFF2CE',
                      border: '1.5px solid #B8421E',
                      borderRadius: '999px',
                      padding: '0 6px',
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      color: '#3B2216',
                    }}
                  >
                    -5d!
                  </span>
                </React.Fragment>
              ))}
            </button>

            <p
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#5C3D2E',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {EXPEDITION_LOGS[logIndex]}
            </p>

            {/* Candy Progress Bar & Action */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="candy-progress-track" style={{ height: '14px' }}>
                  <div className="candy-progress-fill" style={{ width: `${activeProgressPct}%` }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px', fontSize: '0.68rem', fontWeight: 800, color: '#5C3D2E' }}>
                  <span>Progres {activeProgressPct}%</span>
                  <span className="tabular-nums">
                    {remainingSec > 0 ? `Sisa ${formatTimer(remainingSec)}` : 'Sudah tiba!'}
                  </span>
                </div>
              </div>

              {remainingSec > 0 ? (
                <button
                  type="button"
                  onClick={handleCheer}
                  className="btn-tactile btn-honey"
                  style={{ minHeight: '44px', padding: '5px 13px', fontSize: '0.82rem', flexShrink: 0 }}
                >
                  Semangati (-5d)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleClaim}
                  className="btn-tactile btn-moss"
                  style={{ minHeight: '44px', padding: '5px 15px', fontSize: '0.84rem', flexShrink: 0 }}
                >
                  Klaim Oleh-Oleh!
                </button>
              )}
            </div>
          </section>
        )}
      </div>

      {/* Expedition Loadout Bottom Sheet (Progressive Disclosure) */}
      {showLoadout && !active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="loadout-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowLoadout(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(24, 38, 28, 0.56)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            padding: '12px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '480px',
              background: '#FBF6EC',
              border: '3px solid #3B2216',
              borderRadius: '24px',
              padding: '16px',
              boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.85), 0 8px 0 #2E180F',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              maxHeight: '88dvh',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <div>
                <h2 id="loadout-title" style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#3B2216' }}>
                  Bekal ke {selectedNode.name}
                </h2>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#5C3D2E' }}>
                  Pilih camilan & perlengkapan sebelum berangkat
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLoadout(false)}
                aria-label="Tutup persiapan ekspedisi"
                className="btn-tactile btn-cream"
                style={{ minWidth: '44px', minHeight: '44px', padding: '6px' }}
              >
                <CloseIcon size={18} />
              </button>
            </div>

            {/* Section 1: Bekal Camilan */}
            <div>
              <h3 style={{ fontSize: '0.8rem', fontWeight: 800, color: '#3B2216', marginBottom: '6px' }}>
                1. Bekal Perjalanan
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {EXPEDITION_SNACKS.map((snack) => {
                  const chosen = selectedSnack === snack.id;
                  const affordable = state.coins >= snack.cost;
                  return (
                    <button
                      key={snack.id}
                      type="button"
                      disabled={!affordable}
                      onClick={() => setSelectedSnack(snack.id)}
                      style={{
                        minHeight: '44px',
                        padding: '8px 6px',
                        borderRadius: '14px',
                        border: chosen ? '2.5px solid #B8421E' : '1.5px solid #CBB99D',
                        background: chosen ? '#FFF2CE' : '#EFE4D1',
                        opacity: affordable ? 1 : 0.52,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px',
                        textAlign: 'center',
                      }}
                    >
                      <img src={SNACK_ICONS[snack.id]} alt="" width={34} height={34} style={{ objectFit: 'contain' }} />
                      <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#3B2216', lineHeight: 1.15 }}>
                        {snack.name}
                      </span>
                      <span style={{ fontSize: '0.67rem', fontWeight: 700, color: '#3F6B4E' }}>
                        {snack.effectLabel}
                      </span>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          color: snack.cost === 0 ? '#3F6B4E' : '#7C4D12',
                        }}
                      >
                        {snack.cost === 0 ? 'Gratis' : `${snack.cost} Koin`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 2: Perlengkapan */}
            <div>
              <h3 style={{ fontSize: '0.8rem', fontWeight: 800, color: '#3B2216', marginBottom: '6px' }}>
                2. Perlengkapan Hutan
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {EXPEDITION_GEAR.map((gear) => {
                  const chosen = selectedGear === gear.id;
                  return (
                    <button
                      key={gear.id}
                      type="button"
                      onClick={() => setSelectedGear(gear.id)}
                      style={{
                        minHeight: '44px',
                        padding: '8px 6px',
                        borderRadius: '14px',
                        border: chosen ? '2.5px solid #B8421E' : '1.5px solid #CBB99D',
                        background: chosen ? '#FFF2CE' : '#EFE4D1',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px',
                        textAlign: 'center',
                      }}
                    >
                      <img src={GEAR_ICONS[gear.id]} alt="" width={34} height={34} style={{ objectFit: 'contain' }} />
                      <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#3B2216', lineHeight: 1.15 }}>
                        {gear.name}
                      </span>
                      <span style={{ fontSize: '0.67rem', fontWeight: 700, color: '#5C3D2E' }}>
                        {gear.effectLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                padding: '7px 10px',
                borderRadius: '12px',
                background: hasOutfitSynergy ? '#E9F3E7' : '#EFE4D1',
                border: '1.5px solid #CBB99D',
                fontSize: '0.74rem',
                fontWeight: 700,
                color: '#3B2216',
                textAlign: 'center',
              }}
            >
              {hasOutfitSynergy
                ? `Sinergi Outfit Aktif: ${state.pandaName} membawa +15% bonus hadiah!`
                : 'Tip: Pakai outfit di Lemari untuk +15% Koin & XP ekspedisi.'}
            </div>

            <button
              type="button"
              onClick={handleStart}
              className="btn-tactile btn-moss"
              style={{ width: '100%', minHeight: '48px', fontSize: '0.96rem' }}
            >
              Mulai Ekspedisi!
            </button>
          </div>
        </div>
      )}

      {/* Mid-Expedition Encounter Modal with Dressed Peek Portrait */}
      {activeEncounter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="encounter-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 65,
            background: 'rgba(20, 34, 24, 0.62)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '400px',
              background: '#FBF6EC',
              border: '3px solid #3B2216',
              borderRadius: '24px',
              padding: '16px',
              boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.85), 0 8px 0 #2E180F',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
              textAlign: 'center',
            }}
          >
            <img
              src={peekSpriteSrc}
              alt={`${state.pandaName} menemukan kejutan di jalur`}
              width={96}
              height={96}
              onError={() => setPeekFallback(true)}
              style={{ width: '96px', height: '96px', objectFit: 'contain' }}
            />
            <h2 id="encounter-title" style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', color: '#3B2216' }}>
              {activeEncounter.title}
            </h2>
            <p style={{ fontSize: '0.84rem', color: '#5C3D2E', fontWeight: 600, lineHeight: 1.45 }}>
              {activeEncounter.story}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', marginTop: '4px' }}>
              {activeEncounter.choices.map((choice, idx) => {
                const gearLocked = Boolean(choice.requiresGear && active?.gearId !== choice.requiresGear);
                return (
                  <button
                    key={choice.label}
                    type="button"
                    disabled={gearLocked}
                    onClick={() => onResolveEncounter(idx)}
                    className={`btn-tactile ${choice.requiresGear ? 'btn-honey' : 'btn-cream'}`}
                    style={{
                      width: '100%',
                      minHeight: '46px',
                      padding: '8px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      textAlign: 'left',
                      opacity: gearLocked ? 0.52 : 1,
                    }}
                  >
                    <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#3B2216' }}>
                      {choice.label}
                    </span>
                    <span
                      style={{
                        fontSize: '0.73rem',
                        fontWeight: 800,
                        color: gearLocked ? '#9E3316' : '#3F6B4E',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {gearLocked ? 'Perlu Kompas Daun' : choice.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Expedition Claim Victory Modal */}
      {claimedResult && (
        <VictoryModal
          open={Boolean(claimedResult)}
          title={`${claimedResult.nodeName} Selesai!`}
          subtitle={`${state.pandaName} pulang dengan hati gembira dan tas penuh.`}
          coinsEarned={claimedResult.coins}
          xpEarned={claimedResult.xp}
          stars={claimedResult.stars}
          mementoName={claimedResult.mementoName}
          accessory={state.equippedAccessory}
          stage={currentStage}
          onClose={() => setClaimedResult(null)}
        />
      )}
    </div>
  );
};
