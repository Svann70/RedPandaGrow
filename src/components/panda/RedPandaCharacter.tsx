import React, { useEffect, useState } from 'react';
import { AccessoryId, GrowthStage, PandaPose } from '../../types/game';
import { getPandaFallbackSrc, getPandaSpriteSrc } from '../../utils/pandaSprite';

interface RedPandaCharacterProps {
  pose: PandaPose;
  stage: GrowthStage;
  accessory: AccessoryId;
  sizeMode?: 'hero' | 'normal' | 'compact';
  flipX?: boolean;
  interactive?: boolean;
  priority?: boolean;
  onPetHead?: () => void;
  onTickleBelly?: () => void;
  className?: string;
}

export const RedPandaCharacter: React.FC<RedPandaCharacterProps> = ({
  pose,
  stage,
  accessory,
  sizeMode = 'normal',
  flipX = false,
  interactive = false,
  priority = false,
  onPetHead,
  onTickleBelly,
  className = '',
}) => {
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [bouncing, setBouncing] = useState(false);

  const primarySrc = getPandaSpriteSrc(stage, pose, accessory);
  const fallbackSrc = getPandaFallbackSrc(stage, pose);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    setFailedSrc(null);
  }, [primarySrc]);

  const activeSrc = failedSrc === primarySrc ? fallbackSrc : primarySrc;

  const triggerBounce = () => {
    setBouncing(false);
    window.requestAnimationFrame(() => setBouncing(true));
    window.setTimeout(() => setBouncing(false), 450);
  };

  const spawnHeart = (x: number, y: number) => {
    const id = Date.now() + Math.random();
    setHearts((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 1150);
  };

  const stageScale =
    stage === 'cub' ? 0.86 : stage === 'playful' ? 0.98 : stage === 'fluffy' ? 1.04 : 1.08;
  const maxWidth =
    sizeMode === 'hero' ? '330px' : sizeMode === 'compact' ? '132px' : '240px';

  return (
    <div
      className={`relative ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth,
        aspectRatio: '1 / 1',
        userSelect: 'none',
      }}
    >
      {/* Ground Contact Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '5%',
          width: pose === 'sploot' ? '78%' : '64%',
          height: '11%',
          transform: 'translateX(-50%)',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(35, 48, 26, 0.44) 0%, rgba(35, 48, 26, 0) 74%)',
        }}
      />

      {/* Guardian Golden Halo & Floating Woodland Fireflies */}
      {stage === 'guardian' && (
        <div
          aria-hidden="true"
          className="pointer-events-none"
          style={{
            position: 'absolute',
            inset: '4%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(244, 184, 58, 0.28) 0%, transparent 68%)',
          }}
        >
          {[
            { left: '14%', top: '26%', delay: '0s' },
            { left: '82%', top: '20%', delay: '0.9s' },
            { left: '84%', top: '66%', delay: '1.7s' },
            { left: '12%', top: '64%', delay: '2.4s' },
          ].map((dot, idx) => (
            <span
              key={idx}
              className="anim-firefly"
              style={{
                position: 'absolute',
                left: dot.left,
                top: dot.top,
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#FDE08D',
                boxShadow: '0 0 10px #F4B83A',
                animationDelay: dot.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Animated Sprite Container */}
      <div
        className={bouncing ? 'anim-panda-bounce' : 'anim-panda-breathe'}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transform: `scale(${flipX ? -stageScale : stageScale}, ${stageScale})`,
          transformOrigin: 'center bottom',
          transition: 'transform 0.14s ease',
        }}
      >
        <img
          src={activeSrc}
          alt={`Ilustrasi Red Panda pose ${pose}${accessory !== 'none' && failedSrc !== primarySrc ? ` dengan ${accessory}` : ''}`}
          width={512}
          height={512}
          fetchPriority={priority ? 'high' : undefined}
          draggable={false}
          onError={() => {
            if (activeSrc !== fallbackSrc) setFailedSrc(primarySrc);
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
            filter: 'drop-shadow(0 6px 10px rgba(42, 26, 14, 0.2))',
          }}
        />
      </div>

      {/* Floating Heart + +2 XP + Sparkle Feedback */}
      {hearts.map((h) => (
        <React.Fragment key={h.id}>
          <img
            src="/assets/icons/mood.png"
            alt=""
            width={28}
            height={28}
            className="anim-float-heart pointer-events-none"
            style={{ position: 'absolute', left: `${h.x}%`, top: `${h.y}%`, zIndex: 12 }}
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className="anim-float-heart pointer-events-none"
            style={{
              position: 'absolute',
              left: `${Math.min(76, h.x + 11)}%`,
              top: `${Math.max(4, h.y - 4)}%`,
              zIndex: 13,
              background: '#FFF2CE',
              color: '#3B2216',
              border: '1.5px solid #B8421E',
              borderRadius: '999px',
              padding: '1px 7px',
              fontSize: '0.7rem',
              fontWeight: 800,
              boxShadow: '0 2px 5px rgba(42,26,14,0.22)',
            }}
          >
            +2 XP
          </span>
          <span
            aria-hidden="true"
            className="anim-sparkle pointer-events-none"
            style={{
              position: 'absolute',
              left: `${Math.max(10, h.x - 10)}%`,
              top: `${h.y + 4}%`,
              zIndex: 12,
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#F4B83A',
              boxShadow: '0 0 8px #F4B83A',
            }}
          />
        </React.Fragment>
      ))}

      {/* Accessible Interactive Hit Targets (Head & Belly) */}
      {interactive && (
        <>
          <button
            type="button"
            aria-label="Elus kepala Red Panda"
            title="Elus kepala"
            onClick={() => {
              triggerBounce();
              spawnHeart(46, 14);
              onPetHead?.();
            }}
            style={{
              position: 'absolute',
              left: '22%',
              top: '12%',
              width: '56%',
              height: '40%',
              background: 'transparent',
              border: 'none',
              borderRadius: '50%',
              zIndex: 10,
            }}
          />
          <button
            type="button"
            aria-label="Gelitik perut Red Panda"
            title="Gelitik perut"
            onClick={() => {
              triggerBounce();
              spawnHeart(48, 44);
              onTickleBelly?.();
            }}
            style={{
              position: 'absolute',
              left: '24%',
              top: '54%',
              width: '52%',
              height: '36%',
              background: 'transparent',
              border: 'none',
              borderRadius: '50%',
              zIndex: 10,
            }}
          />
        </>
      )}
    </div>
  );
};
