import React, { useState } from 'react';
import { DecorId, WeatherMode } from '../../types/game';

interface ForestHabitatProps {
  weatherMode: WeatherMode;
  equippedDecor: DecorId[];
  onInteractDecor?: (decorId: DecorId) => void;
  children?: React.ReactNode;
}

export function resolveEffectiveSky(mode: WeatherMode): 'sunny' | 'sunset' | 'sakura' | 'rain' | 'night' {
  if (mode !== 'auto') return mode;
  const hour = new Date().getHours();
  if (hour >= 19 || hour < 5) return 'night';
  if (hour >= 16 && hour < 19) return 'sunset';
  return 'sunny';
}

export const ForestHabitat: React.FC<ForestHabitatProps> = ({
  weatherMode,
  equippedDecor,
  onInteractDecor,
  children,
}) => {
  const [bouncingDecor, setBouncingDecor] = useState<DecorId | null>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleDecorTap = (e: React.MouseEvent, id: DecorId) => {
    e.stopPropagation();
    setBouncingDecor(null);
    window.requestAnimationFrame(() => setBouncingDecor(id));
    window.setTimeout(() => setBouncingDecor((prev) => (prev === id ? null : prev)), 500);
    onInteractDecor?.(id);
  };

  const handleStageTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, input, select, textarea, a, [role="dialog"]')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 750);
  };

  const sky = resolveEffectiveSky(weatherMode);
  const bgSrc =
    sky === 'night'
      ? '/assets/bg/bg-night.webp'
      : sky === 'sakura'
        ? '/assets/bg/bg-sakura.webp'
        : '/assets/bg/bg-day.webp';

  const isNight = sky === 'night';
  const isSunset = sky === 'sunset';
  const isRain = sky === 'rain';

  return (
    <div
      className="relative w-full overflow-hidden"
      onClick={handleStageTap}
      style={{
        position: 'relative',
        width: '100%',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        minHeight: '100%',
        backgroundColor: isNight ? '#1E3148' : '#CFEAE3',
      }}
    >
      {/* Painterly Full-Bleed Forest Scene */}
      <img
        src={bgSrc}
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
          objectPosition: 'center 62%',
          filter: isSunset
            ? 'sepia(0.24) saturate(1.22) brightness(0.96)'
            : isRain
              ? 'saturate(0.75) brightness(0.88) contrast(1.04)'
              : 'none',
          transition: 'filter 0.4s ease',
        }}
      />

      {(isSunset || isRain) && (
        <div
          aria-hidden="true"
          className="pointer-events-none"
          style={{
            position: 'absolute',
            inset: 0,
            background: isSunset
              ? 'linear-gradient(180deg, rgba(244, 138, 70, 0.25) 0%, rgba(252, 200, 120, 0.08) 65%, transparent 100%)'
              : 'linear-gradient(180deg, rgba(84, 118, 130, 0.28) 0%, rgba(160, 190, 200, 0.14) 100%)',
          }}
        />
      )}

      {/* Hand-Painted Interactive Gouache Watercolor Sanctuary Decor Items */}
      {equippedDecor.includes('tent') && (
        <button
          type="button"
          onClick={(e) => handleDecorTap(e, 'tent')}
          aria-label="Ketuk tenda kemah kain"
          className={bouncingDecor === 'tent' ? 'anim-decor-bounce' : ''}
          style={{
            position: 'absolute',
            left: '6px',
            bottom: '154px',
            width: '104px',
            height: '104px',
            padding: 0,
            border: 'none',
            background: 'transparent',
            zIndex: 8,
          }}
        >
          <img
            src="/assets/items/decor-tent.png"
            alt=""
            width={116}
            height={116}
            style={{
              width: '104px',
              height: '104px',
              objectFit: 'contain',
              filter: 'drop-shadow(0 4px 6px rgba(28, 18, 12, 0.3))',
            }}
          />
        </button>
      )}

      {equippedDecor.includes('cushion') && (
        <button
          type="button"
          onClick={(e) => handleDecorTap(e, 'cushion')}
          aria-label="Ketuk bantal hangat"
          className={bouncingDecor === 'cushion' ? 'anim-decor-bounce' : ''}
          style={{
            position: 'absolute',
            left: '14px',
            bottom: '94px',
            width: '78px',
            height: '78px',
            padding: 0,
            border: 'none',
            background: 'transparent',
            zIndex: 8,
          }}
        >
          <img
            src="/assets/items/decor-cushion.png"
            alt=""
            width={86}
            height={86}
            style={{
              width: '78px',
              height: '78px',
              objectFit: 'contain',
              filter: 'drop-shadow(0 4px 6px rgba(28, 18, 12, 0.3))',
            }}
          />
        </button>
      )}

      {equippedDecor.includes('lantern') && (
        <button
          type="button"
          onClick={(e) => handleDecorTap(e, 'lantern')}
          aria-label="Ketuk lentera kunang"
          className={bouncingDecor === 'lantern' ? 'anim-decor-bounce' : ''}
          style={{
            position: 'absolute',
            right: '14px',
            bottom: '158px',
            width: '86px',
            height: '86px',
            padding: 0,
            border: 'none',
            background: 'transparent',
            zIndex: 8,
          }}
        >
          <img
            src="/assets/items/decor-lantern.png"
            alt=""
            width={92}
            height={92}
            style={{
              width: '86px',
              height: '86px',
              objectFit: 'contain',
              filter: isNight || bouncingDecor === 'lantern'
                ? 'drop-shadow(0 0 16px rgba(244, 184, 58, 0.9))'
                : 'drop-shadow(0 4px 6px rgba(28, 18, 12, 0.28))',
            }}
          />
        </button>
      )}

      {equippedDecor.includes('onsen') && (
        <button
          type="button"
          onClick={(e) => handleDecorTap(e, 'onsen')}
          aria-label="Ketuk kolam air hangat"
          className={bouncingDecor === 'onsen' ? 'anim-decor-bounce' : ''}
          style={{
            position: 'absolute',
            right: '6px',
            bottom: '94px',
            width: '102px',
            height: '102px',
            padding: 0,
            border: 'none',
            background: 'transparent',
            zIndex: 8,
          }}
        >
          <span
            className="anim-steam pointer-events-none"
            style={{
              position: 'absolute',
              left: '34px',
              top: '4px',
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.58)',
            }}
          />
          <span
            className="anim-steam pointer-events-none"
            style={{
              position: 'absolute',
              left: '58px',
              top: '-2px',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.45)',
              animationDelay: '1.1s',
            }}
          />
          <img
            src="/assets/items/decor-onsen.png"
            alt=""
            width={114}
            height={114}
            style={{
              width: '102px',
              height: '102px',
              objectFit: 'contain',
              filter: 'drop-shadow(0 4px 6px rgba(28, 18, 12, 0.3))',
            }}
          />
        </button>
      )}

      {/* Interactive Tap Sparkle Ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="anim-tap-ripple pointer-events-none"
          style={{
            position: 'absolute',
            left: `${r.x}%`,
            top: `${r.y}%`,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '2px solid rgba(253, 224, 141, 0.9)',
            background: 'radial-gradient(circle, rgba(255,244,205,0.45) 0%, transparent 70%)',
            zIndex: 6,
          }}
        />
      ))}

      {/* Weather Particle Overlays */}
      {sky === 'sakura' && (
        <div className="pointer-events-none" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
          {[14, 34, 58, 76, 90].map((left, i) => (
            <span
              key={left}
              className="anim-petal"
              style={{
                position: 'absolute',
                left: `${left}%`,
                top: '-10px',
                width: '12px',
                height: '8px',
                borderRadius: '8px 0 8px 0',
                background: '#F6A4B8',
                animationDelay: `${i * 1.1}s`,
              }}
            />
          ))}
        </div>
      )}

      {isNight && (
        <div className="pointer-events-none" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
          {[
            [18, 44],
            [74, 38],
            [28, 66],
            [82, 62],
            [56, 30],
          ].map(([left, top], i) => (
            <span
              key={i}
              className="anim-firefly"
              style={{
                position: 'absolute',
                left: `${left}%`,
                top: `${top}%`,
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#FDE08D',
                boxShadow: '0 0 10px #F4B83A',
                animationDelay: `${i * 0.7}s`,
              }}
            />
          ))}
        </div>
      )}

      {isRain && (
        <svg
          viewBox="0 0 440 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.45 }}
        >
          {[40, 100, 165, 225, 290, 355, 410].map((rx, idx) => (
            <line
              key={rx}
              x1={rx}
              y1={(idx * 45) % 200}
              x2={rx - 14}
              y2={((idx * 45) % 200) + 30}
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}

      {/* Stage Foreground Content */}
      <div
        className="relative"
        style={{
          position: 'relative',
          zIndex: 5,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {children}
      </div>
    </div>
  );
};
