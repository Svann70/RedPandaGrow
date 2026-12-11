import React, { useState } from 'react';
import { getGrowthStage, MEMENTO_CATALOG, POSE_META } from '../../data/catalog';
import { GameState, PandaPose } from '../../types/game';
import { RedPandaCharacter } from '../panda/RedPandaCharacter';
import { LoveNotesView } from './LoveNotesView';

interface ScrapbookViewProps {
  state: GameState;
  onMarkLoveNoteRead: (id: string) => void;
  onTryPoseInHabitat: (pose: PandaPose) => void;
}

export const ScrapbookView: React.FC<ScrapbookViewProps> = ({
  state,
  onMarkLoveNoteRead,
  onTryPoseInHabitat,
}) => {
  const [tab, setTab] = useState<'letters' | 'poses' | 'diary'>('letters');
  const stageInfo = getGrowthStage(state.level);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: '#F4EBDC', paddingBottom: 'calc(98px + env(safe-area-inset-bottom, 0px))' }}>
      <header
        style={{
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'calc(12px + env(safe-area-inset-top, 0px)) 14px 14px',
          borderBottom: '3px solid #3B2216',
          background: '#2D4E38',
        }}
      >
        <img
          src="/assets/bg/bg-day.webp"
          alt=""
          width={720}
          height={1280}
          aria-hidden="true"
          className="pointer-events-none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 25%',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(24,44,30,0.62) 0%, rgba(36,64,44,0.78) 100%)',
          }}
        />
        <div
          className="hud-pill-stone"
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '5px 12px',
          }}
        >
          <img src="/assets/icons/letter.png" alt="" width={20} height={20} />
          <h1 style={{ fontSize: '0.98rem', color: '#3B2216' }}>Kenangan & Surat</h1>
        </div>
        <div className="coin-badge tabular-nums" style={{ position: 'relative', zIndex: 2 }}>
          <img src="/assets/icons/coin.png" alt="" width={18} height={18} />
          <span>{state.coins}</span>
        </div>
      </header>

      {/* 3 Sub-tabs */}
      <div style={{ padding: '12px 14px 4px' }}>
        <div
          role="tablist"
          aria-label="Bagian kenangan"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            padding: '3px',
            borderRadius: '999px',
            background: 'rgba(251, 246, 236, 0.96)',
            border: '2px solid #3B2216',
            boxShadow: '0 3px 0 #2E180F',
          }}
        >
          {[
            { id: 'letters' as const, label: 'Surat Manis' },
            { id: 'poses' as const, label: 'Album Pose' },
            { id: 'diary' as const, label: 'Buku Harian' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              style={{
                minHeight: '38px',
                padding: '4px 6px',
                borderRadius: '999px',
                border: 'none',
                background: tab === item.id ? '#F4B83A' : 'transparent',
                color: '#3B2216',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.82rem',
                transition: 'background 0.15s ease',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '14px', flex: 1 }}>
        {tab === 'letters' && (
          <LoveNotesView state={state} onMarkRead={onMarkLoveNoteRead} />
        )}

        {tab === 'poses' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <h2 style={{ fontSize: '1.12rem', color: '#3B2216', marginBottom: '4px' }}>
                Koleksi Pose Gemas ({state.unlockedPoses.length}/{POSE_META.length})
              </h2>
              <p style={{ fontSize: '0.84rem', color: '#5C3D2E', fontWeight: 600, marginBottom: '10px' }}>
                Elus kepala, gelitik perut, atau beri camilan untuk menemukan semua pose.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {POSE_META.map((pose) => {
                  const unlocked = state.unlockedPoses.includes(pose.id);
                  return (
                    <div
                      key={pose.id}
                      style={{
                        background: unlocked ? '#FFFFFF' : '#EFE4D1',
                        border: '2px solid #D9C9B0',
                        borderRadius: '18px',
                        padding: '10px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                      }}
                    >
                      {unlocked ? (
                        <div
                          style={{
                            width: '122px',
                            background: 'radial-gradient(circle, #DCECE3 0%, #FBF6EC 72%)',
                            borderRadius: '14px',
                            padding: '4px',
                            marginBottom: '6px',
                          }}
                        >
                          <RedPandaCharacter
                            pose={pose.id}
                            stage={stageInfo.stage}
                            accessory={state.equippedAccessory}
                          />
                        </div>
                      ) : (
                        <div
                          style={{
                            height: '96px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#5C3D2E',
                            fontWeight: 700,
                            fontSize: '0.84rem',
                          }}
                        >
                          Belum Ditemukan
                        </div>
                      )}
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.94rem', color: '#3B2216' }}>
                        {pose.title}
                      </div>
                      <p style={{ fontSize: '0.76rem', color: '#5C3D2E', fontWeight: 600, marginBottom: '8px' }}>
                        {pose.description}
                      </p>
                      {unlocked && (
                        <button
                          type="button"
                          onClick={() => onTryPoseInHabitat(pose.id)}
                          className="btn-tactile btn-cream"
                          style={{ width: '100%', minHeight: '36px', fontSize: '0.78rem', padding: '4px 8px' }}
                        >
                          Lihat di Taman
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '1.12rem', color: '#3B2216', marginBottom: '8px' }}>
                Suvenir Peta Hutan ({state.unlockedMementos.length}/{MEMENTO_CATALOG.length})
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
                {MEMENTO_CATALOG.map((m) => {
                  const hasIt = state.unlockedMementos.includes(m.id);
                  return (
                    <div
                      key={m.id}
                      style={{
                        background: hasIt ? '#FFFFFF' : '#EFE4D1',
                        border: '2px solid #D9C9B0',
                        borderRadius: '14px',
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                      }}
                    >
                      <img src="/assets/icons/gift.png" alt="" width={22} height={22} />
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#3B2216' }}>
                          {hasIt ? m.name : 'Suvenir Misterius'}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: '#5C3D2E', fontWeight: 600 }}>
                          {hasIt ? m.description : `Jalan-jalan ke Lokasi ${m.sourceNodeId} di Peta Hutan`}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'diary' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {state.diary.length === 0 ? (
              <div className="plaque-stone" style={{ padding: '20px', textAlign: 'center' }}>
                <p style={{ fontWeight: 700, color: '#5C3D2E' }}>
                  Belum ada catatan harian. Elus {state.pandaName} atau isi Mood hari ini untuk memulai cerita.
                </p>
              </div>
            ) : (
              state.diary.map((entry) => (
                <article
                  key={entry.id}
                  style={{
                    background: '#FFFFFF',
                    border: '2px solid #D9C9B0',
                    borderRadius: '18px',
                    padding: '12px 14px',
                  }}
                >
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#8C4B16', marginBottom: '2px' }}>
                    {entry.dateLabel}
                  </div>
                  <h2 style={{ fontSize: '1rem', color: '#3B2216', marginBottom: '4px' }}>
                    {entry.title}
                  </h2>
                  <p style={{ fontSize: '0.86rem', color: '#5C3D2E', fontWeight: 600 }}>
                    {entry.body}
                  </p>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
