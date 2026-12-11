import React, { useEffect } from 'react';
import { FOOD_CATALOG } from '../../data/catalog';
import { FoodId } from '../../types/game';
import { CloseIcon } from '../icons/CozyIcons';

interface FeedDrawerProps {
  open: boolean;
  coins: number;
  onSelectFood: (id: FoodId) => void;
  onGroom: () => void;
  onClose: () => void;
}

export const FeedDrawer: React.FC<FeedDrawerProps> = ({
  open,
  coins,
  onSelectFood,
  onGroom,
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
      aria-labelledby="feed-dialog-title"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(28, 18, 12, 0.56)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        padding: '16px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
      }}
    >
      <div
        className="plaque-stone"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: '420px', padding: '18px' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <div>
            <h2 id="feed-dialog-title" style={{ fontSize: '1.25rem', color: '#3B2216' }}>
              Rawat & Beri Camilan
            </h2>
            <p style={{ fontSize: '0.84rem', color: '#5C3D2E', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <span>Koin Bambu:</span>
              <img src="/assets/icons/coin.png" alt="" width={16} height={16} />
              <span className="tabular-nums">{coins}</span>
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup menu camilan dan rawat"
            onClick={onClose}
            className="btn-tactile btn-cream"
            style={{ minHeight: '44px', minWidth: '44px', padding: '8px' }}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Grooming Shortcut Card */}
        <button
          type="button"
          onClick={() => {
            onGroom();
            onClose();
          }}
          className="btn-tactile btn-honey"
          style={{
            width: '100%',
            justifyContent: 'space-between',
            padding: '10px 14px',
            marginBottom: '12px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <img src="/assets/icons/brush.png" alt="" width={32} height={32} />
            <span>Sisir Bulu Halus</span>
          </span>
          <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>+12 XP, +4 Koin</span>
        </button>

        {/* 4 Hand-Painted Food Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {FOOD_CATALOG.map((food) => {
            const canAfford = coins >= food.cost;
            return (
              <button
                key={food.id}
                type="button"
                disabled={!canAfford}
                onClick={() => {
                  onSelectFood(food.id);
                  onClose();
                }}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: '16px',
                  border: '2px solid #D3C2A6',
                  background: '#FFFFFF',
                  color: '#3B2216',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  minHeight: '116px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <img
                    src={`/assets/items/food-${food.id}.png`}
                    alt=""
                    width={40}
                    height={40}
                    style={{ objectFit: 'contain' }}
                  />
                  <span
                    className="tabular-nums"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: food.cost === 0 ? '#DCECE3' : '#FDF0CC',
                      color: '#3B2216',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                    }}
                  >
                    {food.cost === 0 ? (
                      'Gratis'
                    ) : (
                      <>
                        <img src="/assets/icons/coin.png" alt="" width={14} height={14} />
                        {food.cost}
                      </>
                    )}
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.96rem' }}>
                  {food.name}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#5C3D2E', fontWeight: 700 }}>
                  +{food.hungerGain} Kenyang, +{food.xpGain} XP
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
