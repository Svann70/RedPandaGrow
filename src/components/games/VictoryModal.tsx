import React, { useEffect } from 'react';
import { CloseIcon, StarIcon } from '../icons/CozyIcons';
import { RedPandaCharacter } from '../panda/RedPandaCharacter';
import { AccessoryId, GrowthStage } from '../../types/game';

interface VictoryModalProps {
  open: boolean;
  title: string;
  subtitle: string;
  coinsEarned: number;
  xpEarned: number;
  stars: number;
  mementoName?: string | null;
  accessory: AccessoryId;
  stage: GrowthStage;
  onReplay?: () => void;
  onClose: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  open,
  title,
  subtitle,
  coinsEarned,
  xpEarned,
  stars,
  mementoName,
  accessory,
  stage,
  onReplay,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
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
        style={{ width: '100%', maxWidth: '370px', position: 'relative' }}
      >
        {/* Peeking cheering Red Panda above Victory Plaque */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '-32px' }}>
          <div style={{ width: '180px' }}>
            <RedPandaCharacter pose="roll" stage={stage} accessory={accessory} />
          </div>
        </div>

        <div className="plaque-stone" style={{ padding: '24px 20px 20px', textAlign: 'center', position: 'relative' }}>
          <button
            type="button"
            aria-label="Tutup jendela hasil"
            onClick={onClose}
            className="btn-tactile btn-cream"
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              minWidth: '40px',
              minHeight: '40px',
              padding: '6px',
            }}
          >
            <CloseIcon size={18} />
          </button>

          {/* 3 Earned Stars */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
            {[1, 2, 3].map((n) => (
              <StarIcon key={n} size={30} filled={n <= stars} />
            ))}
          </div>

          <h2 id="victory-title" style={{ fontSize: '1.65rem', color: '#3B2216', marginBottom: '4px' }}>
            {title}
          </h2>
          <p style={{ fontSize: '0.92rem', color: '#5C3D2E', fontWeight: 600, marginBottom: '14px' }}>
            {subtitle}
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              marginBottom: mementoName ? '12px' : '18px',
            }}
          >
            <div className="coin-badge tabular-nums">
              <img src="/assets/icons/coin.png" alt="" width={18} height={18} />
              <span>+{coinsEarned} Koin</span>
            </div>
            <div
              className="tabular-nums"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '6px 14px',
                borderRadius: '999px',
                background: '#3F6B4E',
                color: '#FFFFFF',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.92rem',
              }}
            >
              +{xpEarned} XP
            </div>
          </div>

          {mementoName && (
            <div
              style={{
                background: '#FDF0CC',
                border: '2px solid #D98A1B',
                borderRadius: '14px',
                padding: '8px 12px',
                fontSize: '0.86rem',
                fontWeight: 700,
                color: '#3B2216',
                marginBottom: '16px',
              }}
            >
              Oleh-oleh baru ditemukan: {mementoName}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {onReplay && (
              <button
                type="button"
                onClick={onReplay}
                className="btn-tactile btn-russet"
                style={{ width: '100%' }}
              >
                Main Lagi
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="btn-tactile btn-honey"
              style={{ width: '100%' }}
            >
              Lanjutkan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
