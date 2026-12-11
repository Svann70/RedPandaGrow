import React, { useState } from 'react';
import { getGrowthStage } from '../../data/catalog';
import { GameState } from '../../types/game';
import { getPandaFallbackSrc, getPandaSpriteSrc } from '../../utils/pandaSprite';
import { RedPandaCharacter } from '../panda/RedPandaCharacter';
import { CozyWordGame } from './CozyWordGame';
import { SnackCatchGame } from './SnackCatchGame';

interface GamesHubViewProps {
  state: GameState;
  onRecordWin: (gameType: 'catch' | 'word', score: number, coins: number, xp: number) => void;
}

export const GamesHubView: React.FC<GamesHubViewProps> = ({ state, onRecordWin }) => {
  const [activeGame, setActiveGame] = useState<'hub' | 'catch' | 'word'>('hub');
  const stageInfo = getGrowthStage(state.level);

  if (activeGame === 'catch') {
    return (
      <SnackCatchGame
        state={state}
        onFinish={(score, coins, xp) => onRecordWin('catch', score, coins, xp)}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

  if (activeGame === 'word') {
    return (
      <CozyWordGame
        state={state}
        onFinish={(score, coins, xp) => onRecordWin('word', score, coins, xp)}
        onBack={() => setActiveGame('hub')}
      />
    );
  }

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
          <img src="/assets/icons/play.png" alt="" width={20} height={20} />
          <h1 style={{ fontSize: '0.98rem', color: '#3B2216' }}>Mini-Game Hutan</h1>
        </div>
        <div className="coin-badge tabular-nums" style={{ position: 'relative', zIndex: 2 }}>
          <img src="/assets/icons/coin.png" alt="" width={18} height={18} />
          <span>{state.coins}</span>
        </div>
      </header>

      <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Cheering Illustrated Hero Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, #DCECE3 0%, #FBF6EC 100%)',
            border: '2px solid #CBB99D',
            borderRadius: '22px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <div style={{ width: '92px', flexShrink: 0 }}>
            <RedPandaCharacter
              pose="play_happy"
              stage={stageInfo.stage}
              accessory={state.equippedAccessory}
              sizeMode="compact"
            />
          </div>
          <div>
            <h2 style={{ fontSize: '1.1rem', color: '#3B2216', marginBottom: '4px' }}>
              Ayo Main Bareng {state.pandaName}!
            </h2>
            <p style={{ fontSize: '0.84rem', color: '#5C3D2E', fontWeight: 600 }}>
              Pilih permainan santai di bawah untuk panen Koin Bambu dan XP.
            </p>
          </div>
        </div>

        {/* Illustrated Card 1: Snack Catch */}
        <article className="plaque-stone overflow-hidden" style={{ overflow: 'hidden' }}>
          <div
            className="relative overflow-hidden"
            style={{
              position: 'relative',
              height: '112px',
              background: '#CBE9E4',
              borderBottom: '2px solid #D3C2A6',
            }}
          >
            <img
              src="/assets/bg/bg-day.webp"
              alt=""
              width={720}
              height={1280}
              aria-hidden="true"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 70%' }}
            />
            <img
              src={getPandaSpriteSrc(stageInfo.stage, 'threat', state.equippedAccessory)}
              alt=""
              width={110}
              height={110}
              aria-hidden="true"
              className="anim-panda-breathe"
              onError={(e) => {
                if (!e.currentTarget.dataset.fb) {
                  e.currentTarget.dataset.fb = '1';
                  e.currentTarget.src = getPandaFallbackSrc(stageInfo.stage, 'threat');
                }
              }}
              style={{
                position: 'absolute',
                left: '14px',
                bottom: '2px',
                width: '96px',
                height: '96px',
                objectFit: 'contain',
              }}
            />
            <div style={{ position: 'absolute', right: '14px', top: '12px', display: 'flex', gap: '8px' }}>
              <img src="/assets/items/food-apel.png" alt="" width={34} height={34} />
              <img src="/assets/items/food-bambu.png" alt="" width={34} height={34} />
            </div>
            <span
              className="tabular-nums"
              style={{
                position: 'absolute',
                right: '12px',
                bottom: '10px',
                background: '#FBF6EC',
                border: '2px solid #3B2216',
                borderRadius: '999px',
                padding: '3px 10px',
                fontSize: '0.76rem',
                fontWeight: 800,
                color: '#3B2216',
              }}
            >
              Terbaik: {state.bestCatchScore}
            </span>
          </div>

          <div style={{ padding: '14px 16px 16px' }}>
            <h2 style={{ fontSize: '1.2rem', color: '#3B2216', marginBottom: '4px' }}>
              Tangkap Camilan
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#5C3D2E', fontWeight: 600, marginBottom: '12px' }}>
              Tangkap rebung, apel merah, dan beri emas yang jatuh sambil menghindari biji pinus.
            </p>
            <button
              type="button"
              onClick={() => setActiveGame('catch')}
              className="btn-tactile btn-russet"
              style={{ width: '100%' }}
            >
              Main Tangkap Camilan
            </button>
          </div>
        </article>

        {/* Illustrated Card 2: Cozy Word Game */}
        <article
          style={{
            background: '#FFFFFF',
            border: '2.5px solid #3B2216',
            borderRadius: '24px',
            boxShadow: '0 5px 0 #3B2216',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: '#F4B83A',
              padding: '10px 14px',
              borderBottom: '2px solid #3B2216',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', gap: '5px' }}>
              {['B', 'A', 'M', 'B', 'U'].map((ch, idx) => (
                <span
                  key={idx}
                  className="tile-clean"
                  style={{
                    width: '32px',
                    height: '36px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '0.96rem',
                    background: idx === 1 ? '#D65A31' : idx === 3 ? '#78A57E' : '#FFFFFF',
                    color: idx === 1 || idx === 3 ? '#FFFFFF' : '#3B2216',
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>

            <img
              src={getPandaSpriteSrc(stageInfo.stage, 'peek', state.equippedAccessory)}
              alt=""
              width={74}
              height={74}
              aria-hidden="true"
              onError={(e) => {
                if (!e.currentTarget.dataset.fb) {
                  e.currentTarget.dataset.fb = '1';
                  e.currentTarget.src = getPandaFallbackSrc(stageInfo.stage, 'peek');
                }
              }}
              style={{ width: '74px', height: '74px', objectFit: 'contain', marginBottom: '-10px' }}
            />
          </div>

          <div style={{ padding: '14px 16px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <h2 style={{ fontSize: '1.2rem', color: '#3B2216' }}>Susun Kata Hutan</h2>
              <span
                className="tabular-nums"
                style={{
                  background: '#FDF0CC',
                  border: '1.5px solid #3B2216',
                  borderRadius: '999px',
                  padding: '2px 9px',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                }}
              >
                Terbaik: {state.bestWordScore}
              </span>
            </div>
            <p style={{ fontSize: '0.86rem', color: '#5C3D2E', fontWeight: 600, marginBottom: '12px' }}>
              Susun ubin huruf menjadi 3 kata bertema hutan bersama {state.pandaName}.
            </p>
            <button
              type="button"
              onClick={() => setActiveGame('word')}
              className="btn-tactile btn-honey"
              style={{ width: '100%' }}
            >
              Main Susun Kata
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
