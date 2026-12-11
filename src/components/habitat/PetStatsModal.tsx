import React, { useEffect, useState } from 'react';
import { getGrowthStage, GROWTH_STAGES_META, xpNeededForLevel } from '../../data/catalog';
import { GameState, GrowthStage } from '../../types/game';
import { CloseIcon } from '../icons/CozyIcons';

interface PetStatsModalProps {
  open: boolean;
  state: GameState;
  onClaimQuest: (questId: string) => void;
  onClose: () => void;
}

const SHORT_STAGE_LABELS: Record<GrowthStage, string> = {
  cub: 'Bayi',
  playful: 'Lincah',
  fluffy: 'Ekor Tebal',
  guardian: 'Penjaga',
};

export const PetStatsModal: React.FC<PetStatsModalProps> = ({
  open,
  state,
  onClaimQuest,
  onClose,
}) => {
  const stageInfo = getGrowthStage(state.level);
  const [selectedStage, setSelectedStage] = useState<GrowthStage>(stageInfo.stage);

  useEffect(() => {
    setSelectedStage(stageInfo.stage);
  }, [stageInfo.stage, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const xpTarget = xpNeededForLevel(state.level);
  const xpRemaining = Math.max(0, xpTarget - state.xp);
  const xpPct = Math.min(100, Math.round((state.xp / xpTarget) * 100));
  const selectedMeta =
    GROWTH_STAGES_META.find((m) => m.stage === selectedStage) ?? GROWTH_STAGES_META[0];
  const selectedReached = state.level >= selectedMeta.minLv;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pet-stats-title"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(38, 22, 14, 0.62)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '410px',
          maxHeight: '86dvh',
          overflowY: 'auto',
          borderRadius: '26px',
          border: '3px solid #2A160D',
          background: '#4B2B1C',
          color: '#F5DFC2',
          boxShadow: '0 18px 36px rgba(26, 14, 8, 0.4)',
        }}
      >
        <div
          style={{
            background: 'linear-gradient(180deg, #FFFDF8 0%, #EFE4D1 100%)',
            padding: '16px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '3px solid #CBB99D',
          }}
        >
          <div>
            <h2 id="pet-stats-title" style={{ fontSize: '1.3rem', color: '#3B2216' }}>
              Tumbuh Kembang {state.pandaName}
            </h2>
            <p style={{ fontSize: '0.82rem', color: '#3F6B4E', fontWeight: 800 }}>
              Tahap: {stageInfo.label} | Streak {state.streakDays} hari
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup status dan misi"
            onClick={onClose}
            className="btn-tactile btn-cream"
            style={{ minWidth: '44px', minHeight: '44px', padding: '8px' }}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Level Crest + XP Track */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span className="tabular-nums" style={{ fontWeight: 800, color: '#FDE08D', fontSize: '0.9rem' }}>
                {xpRemaining} XP lagi ke Level {state.level + 1}
              </span>
              <span className="tabular-nums" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                {state.xp}/{xpTarget} XP
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="level-crest tabular-nums">{state.level}</div>
              <div
                role="progressbar"
                aria-valuenow={xpPct}
                aria-valuemin={0}
                aria-valuemax={100}
                className="xp-bar-track"
              >
                <div className="xp-bar-fill" style={{ width: `${Math.max(6, xpPct)}%` }} />
              </div>
            </div>
          </div>

          {/* Visual Illustrated 4-Stage Evolution Roadmap */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '6px' }}>
              {GROWTH_STAGES_META.map((st) => {
                const reached = state.level >= st.minLv;
                const isCurrent = stageInfo.stage === st.stage;
                const isSelected = selectedStage === st.stage;
                return (
                  <button
                    key={st.stage}
                    type="button"
                    onClick={() => setSelectedStage(st.stage)}
                    aria-pressed={isSelected}
                    aria-label={`${st.label}, Level ${st.minLv}${reached ? ', sudah terbuka' : ', masih terkunci'}`}
                    style={{
                      minWidth: 0,
                      background: isSelected
                        ? '#3F6B4E'
                        : reached
                          ? 'rgba(63, 107, 78, 0.55)'
                          : 'rgba(30, 15, 8, 0.6)',
                      border: isSelected
                        ? '2px solid #F4B83A'
                        : isCurrent
                          ? '1.5px solid #84C46E'
                          : '1.5px solid rgba(245, 223, 194, 0.22)',
                      borderRadius: '14px',
                      padding: '6px 4px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '3px',
                      textAlign: 'center',
                    }}
                  >
                    <img
                      src={st.portraitSrc}
                      alt=""
                      width={46}
                      height={46}
                      style={{
                        width: '46px',
                        height: '46px',
                        objectFit: 'contain',
                        filter: reached ? 'none' : 'brightness(0.16) contrast(1.25)',
                        opacity: reached ? 1 : 0.72,
                      }}
                    />
                    <span style={{ fontSize: '0.64rem', fontWeight: 800, color: reached ? '#FDE08D' : '#CBB99D' }}>
                      Lv.{st.minLv}+
                    </span>
                    <span
                      style={{
                        width: '100%',
                        fontSize: '0.67rem',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        lineHeight: 1.15,
                      }}
                    >
                      {reached ? SHORT_STAGE_LABELS[st.stage] : 'Misteri'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Stage Showcase Strip */}
            <div
              style={{
                background: 'rgba(26, 14, 8, 0.58)',
                border: '1.5px solid rgba(244, 184, 58, 0.4)',
                borderRadius: '14px',
                padding: '9px 11px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <img
                src={selectedMeta.portraitSrc}
                alt={selectedReached ? `Tahap ${selectedMeta.label}` : 'Siluet tahap evolusi berikutnya'}
                width={54}
                height={54}
                style={{
                  width: '54px',
                  height: '54px',
                  objectFit: 'contain',
                  flexShrink: 0,
                  filter: selectedReached ? 'none' : 'brightness(0.16) contrast(1.25)',
                }}
              />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#FDE08D' }}>
                  {selectedReached
                    ? `${selectedMeta.label} (Lv.${selectedMeta.minLv}${selectedMeta.maxLv ? `-${selectedMeta.maxLv}` : '+'})`
                    : `Terbuka di Level ${selectedMeta.minLv}`}
                </div>
                <p style={{ fontSize: '0.73rem', color: '#F5DFC2', fontWeight: 600, lineHeight: 1.3 }}>
                  {selectedReached ? selectedMeta.description : 'Terus rawat dan ajak main supaya evolusi baru terbuka!'}
                </p>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#9BE086', marginTop: '2px' }}>
                  {selectedMeta.perkLabel}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Detailed Care Meters */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
            {[
              { label: 'Kenyang', value: state.hunger, color: '#84C46E' },
              { label: 'Ceria', value: state.happiness, color: '#F4B83A' },
              { label: 'Energi', value: state.energy, color: '#70C1CE' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  minWidth: 0,
                  background: 'rgba(30, 15, 8, 0.58)',
                  borderRadius: '14px',
                  padding: '8px 7px',
                  border: '1.5px solid rgba(245, 223, 194, 0.2)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    marginBottom: '5px',
                  }}
                >
                  <span>{stat.label}</span>
                  <span className="tabular-nums">{stat.value}%</span>
                </div>
                <div style={{ height: '7px', borderRadius: '999px', background: '#201009', overflow: 'hidden' }}>
                  <div style={{ width: `${stat.value}%`, height: '100%', borderRadius: '999px', background: stat.color }} />
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Daily Quests inside Mobile Modal */}
          <div
            style={{
              background: '#FBF6EC',
              color: '#3B2216',
              borderRadius: '20px',
              padding: '14px',
            }}
          >
            <h3 style={{ fontSize: '1.08rem', marginBottom: '10px', color: '#3B2216' }}>
              Misi Harian Hari Ini
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {state.dailyQuests.map((q) => {
                const complete = q.progress >= q.target;
                return (
                  <div
                    key={q.id}
                    style={{
                      background: '#FFFFFF',
                      border: '2px solid #D9C9B0',
                      borderRadius: '14px',
                      padding: '10px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>{q.title}</div>
                      <div className="tabular-nums" style={{ fontSize: '0.76rem', color: '#5C3D2E', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span>{q.progress}/{q.target}</span>
                        <span>|</span>
                        <img src="/assets/icons/coin.png" alt="" width={14} height={14} />
                        <span>+{q.rewardCoins}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!complete || q.claimed}
                      onClick={() => onClaimQuest(q.id)}
                      className={`btn-tactile ${complete && !q.claimed ? 'btn-honey' : 'btn-cream'}`}
                      style={{ minWidth: '80px', minHeight: '38px', padding: '4px 10px', fontSize: '0.8rem' }}
                    >
                      {q.claimed ? 'Selesai' : complete ? 'Klaim' : 'Jalan'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
