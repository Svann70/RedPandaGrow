import React, { useState } from 'react';
import { RedPandaCharacter } from '../panda/RedPandaCharacter';

interface WelcomeScreenProps {
  initialPandaName: string;
  initialRecipientName: string;
  onStart: (pandaName: string, recipientName: string) => void;
}

const NAME_PRESETS = ['Mochi', 'Boba', 'Kiko', 'Pudding', 'Chibi'];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  initialPandaName,
  initialRecipientName,
  onStart,
}) => {
  const [pandaName, setPandaName] = useState(initialPandaName || 'Mochi');
  const [recipientName, setRecipientName] = useState(initialRecipientName || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(pandaName, recipientName);
  };

  return (
    <div
      style={{
        minHeight: '100dvh',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px 18px',
        overflow: 'hidden',
        background: '#CBE9E4',
      }}
    >
      {/* Full-bleed painterly forest sanctuary backdrop */}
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
          objectPosition: 'center',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 42%, rgba(251, 246, 236, 0.25) 0%, rgba(42, 68, 45, 0.35) 100%)',
        }}
      />

      <div style={{ width: '100%', maxWidth: '390px', position: 'relative', zIndex: 2 }}>
        {/* Real Illustrated Peeking Red Panda above plaque */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '-42px', position: 'relative', zIndex: 3 }}>
          <div style={{ width: '215px' }}>
            <RedPandaCharacter pose="peek" stage="cub" accessory="clover" priority />
          </div>
        </div>

        {/* Sculpted Cream-Stone Plaque */}
        <form onSubmit={handleSubmit} className="plaque-stone" style={{ padding: '34px 22px 24px', position: 'relative', zIndex: 2 }}>
          <h1
            style={{
              fontSize: '2.05rem',
              textAlign: 'center',
              color: '#3B2216',
              marginBottom: '6px',
            }}
          >
            RedPandaGrow
          </h1>
          <p
            style={{
              textAlign: 'center',
              fontSize: '0.95rem',
              color: '#5C3D2E',
              marginBottom: '18px',
              fontWeight: 700,
            }}
          >
            Rumah kecil tempat teman berbulu merahmu tumbuh ceria setiap hari.
          </p>

          <div style={{ marginBottom: '14px' }}>
            <label
              htmlFor="panda-name-input"
              style={{
                display: 'block',
                fontWeight: 800,
                fontSize: '0.9rem',
                color: '#3B2216',
                marginBottom: '6px',
              }}
            >
              Nama Red Panda kamu
            </label>
            <input
              id="panda-name-input"
              type="text"
              maxLength={18}
              required
              value={pandaName}
              onChange={(e) => setPandaName(e.target.value)}
              placeholder="Contoh: Mochi"
              style={{
                width: '100%',
                minHeight: '46px',
                padding: '10px 14px',
                borderRadius: '14px',
                border: '2px solid #CBB99D',
                background: '#FFFFFF',
                color: '#3B2216',
                fontSize: '1rem',
                fontWeight: 700,
                fontFamily: 'var(--font-body)',
              }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
              {NAME_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setPandaName(preset)}
                  style={{
                    minHeight: '34px',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    border: '1.5px solid #CBB99D',
                    background: pandaName === preset ? '#F4B83A' : '#FFFFFF',
                    color: '#3B2216',
                    fontSize: '0.84rem',
                    fontWeight: 800,
                  }}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="recipient-name-input"
              style={{
                display: 'block',
                fontWeight: 800,
                fontSize: '0.9rem',
                color: '#3B2216',
                marginBottom: '6px',
              }}
            >
              Nama panggilanmu (opsional)
            </label>
            <input
              id="recipient-name-input"
              type="text"
              maxLength={20}
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Boleh dikosongkan"
              style={{
                width: '100%',
                minHeight: '44px',
                padding: '10px 14px',
                borderRadius: '14px',
                border: '2px solid #CBB99D',
                background: '#FFFFFF',
                color: '#3B2216',
                fontSize: '0.96rem',
                fontWeight: 600,
                fontFamily: 'var(--font-body)',
              }}
            />
          </div>

          <button
            type="submit"
            className="btn-tactile btn-honey"
            style={{ width: '100%', fontSize: '1.12rem', minHeight: '52px' }}
          >
            Mulai Pelihara
          </button>
        </form>
      </div>
    </div>
  );
};
