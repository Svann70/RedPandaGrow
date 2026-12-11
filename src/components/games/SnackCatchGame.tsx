import React, { useEffect, useRef, useState } from 'react';
import { getGrowthStage } from '../../data/catalog';
import { GameState, PandaPose } from '../../types/game';
import { ArrowLeftIcon } from '../icons/CozyIcons';
import { RedPandaCharacter } from '../panda/RedPandaCharacter';
import { VictoryModal } from './VictoryModal';

interface SnackCatchGameProps {
  state: GameState;
  onFinish: (score: number, coins: number, xp: number) => void;
  onBack: () => void;
}

interface FallingItem {
  id: number;
  kind: 'bamboo' | 'apple' | 'berry' | 'pinecone';
  x: number;
  y: number;
  speed: number;
}

interface FloatingScore {
  id: number;
  x: number;
  text: string;
  positive: boolean;
}

export const SnackCatchGame: React.FC<SnackCatchGameProps> = ({
  state,
  onFinish,
  onBack,
}) => {
  const [pandaX, setPandaX] = useState(50);
  const [facingLeft, setFacingLeft] = useState(false);
  const [catchPose, setCatchPose] = useState<PandaPose>('play_happy');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [paused, setPaused] = useState(false);
  const [items, setItems] = useState<FallingItem[]>([]);
  const [popups, setPopups] = useState<FloatingScore[]>([]);
  const [doneResult, setDoneResult] = useState<{
    score: number;
    coins: number;
    xp: number;
    stars: number;
  } | null>(null);

  const pandaXRef = useRef(50);
  const scoreRef = useRef(0);
  const pausedRef = useRef(false);
  const itemsRef = useRef<FallingItem[]>([]);
  const finishedRef = useRef(false);
  const poseTimerRef = useRef<number | null>(null);

  const stageInfo = getGrowthStage(state.level);

  const triggerCatchPose = (pose: PandaPose, x: number, text: string, positive: boolean) => {
    setCatchPose(pose);
    if (poseTimerRef.current !== null) window.clearTimeout(poseTimerRef.current);
    poseTimerRef.current = window.setTimeout(() => {
      setCatchPose('play_happy');
    }, 480);

    const pid = Date.now() + Math.random();
    setPopups((prev) => [...prev.slice(-3), { id: pid, x, text, positive }]);
    window.setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== pid));
    }, 850);
  };

  const resetGame = () => {
    pandaXRef.current = 50;
    scoreRef.current = 0;
    itemsRef.current = [];
    finishedRef.current = false;
    setPandaX(50);
    setFacingLeft(false);
    setCatchPose('play_happy');
    setScore(0);
    setTimeLeft(25);
    setPaused(false);
    pausedRef.current = false;
    setItems([]);
    setPopups([]);
    setDoneResult(null);
  };

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setFacingLeft(true);
        pandaXRef.current = Math.max(12, pandaXRef.current - 8);
        setPandaX(pandaXRef.current);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setFacingLeft(false);
        pandaXRef.current = Math.min(88, pandaXRef.current + 8);
        setPandaX(pandaXRef.current);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (doneResult || paused) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (!finishedRef.current) {
            finishedRef.current = true;
            const finalScore = scoreRef.current;
            const coins = Math.max(12, Math.round(finalScore / 5));
            const xp = Math.max(15, Math.round(finalScore / 4));
            const stars = finalScore >= 130 ? 3 : finalScore >= 70 ? 2 : 1;
            onFinish(finalScore, coins, xp);
            setDoneResult({ score: finalScore, coins, xp, stars });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [doneResult, onFinish, paused]);

  useEffect(() => {
    if (doneResult) return;
    let last = performance.now();
    let spawnAcc = 0;
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!pausedRef.current && !finishedRef.current) {
        spawnAcc += dt;
        if (spawnAcc >= 0.68) {
          spawnAcc = 0;
          const r = Math.random();
          const kind: FallingItem['kind'] =
            r < 0.42 ? 'bamboo' : r < 0.72 ? 'apple' : r < 0.86 ? 'berry' : 'pinecone';
          itemsRef.current.push({
            id: Date.now() + Math.random(),
            kind,
            x: 12 + Math.random() * 76,
            y: -6,
            speed: 32 + Math.random() * 20,
          });
        }

        const nextItems: FallingItem[] = [];
        let deltaScore = 0;

        for (const item of itemsRef.current) {
          const ny = item.y + item.speed * dt;
          const hitY = ny >= 74 && ny <= 90;
          const hitX = Math.abs(item.x - pandaXRef.current) < 13;

          if (hitY && hitX) {
            if (item.kind === 'bamboo') {
              deltaScore += 10;
              triggerCatchPose('eat', item.x, '+10', true);
            } else if (item.kind === 'apple') {
              deltaScore += 15;
              triggerCatchPose('eat', item.x, '+15', true);
            } else if (item.kind === 'berry') {
              deltaScore += 30;
              triggerCatchPose('eat', item.x, '+30', true);
            } else {
              deltaScore = Math.max(-scoreRef.current, deltaScore - 10);
              triggerCatchPose('threat', item.x, '-10', false);
            }
          } else if (ny < 102) {
            nextItems.push({ ...item, y: ny });
          }
        }

        itemsRef.current = nextItems;
        setItems([...nextItems]);

        if (deltaScore !== 0) {
          scoreRef.current = Math.max(0, scoreRef.current + deltaScore);
          setScore(scoreRef.current);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [doneResult]);

  const moveByPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (paused || doneResult) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(12, Math.min(88, pct));
    if (Math.abs(clamped - pandaXRef.current) > 1.5) {
      setFacingLeft(clamped < pandaXRef.current);
    }
    pandaXRef.current = clamped;
    setPandaX(clamped);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: '#FBF6EC', paddingBottom: 'calc(98px + env(safe-area-inset-bottom, 0px))' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'calc(10px + env(safe-area-inset-top, 0px)) 14px 10px',
          background: '#F4B83A',
          borderBottom: '2.5px solid #3B2216',
        }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke daftar mini-game"
          className="btn-tactile btn-cream"
          style={{ minWidth: '44px', minHeight: '44px', padding: '8px' }}
        >
          <ArrowLeftIcon size={18} />
        </button>

        <div className="tabular-nums" style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: '#3B2216' }}>
            Skor: {score}
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#4B2B1C' }}>
            Waktu: {timeLeft} detik
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="btn-tactile btn-cream"
          style={{ minHeight: '44px', padding: '6px 12px', fontSize: '0.84rem' }}
        >
          {paused ? 'Lanjut' : 'Jeda'}
        </button>
      </header>

      {/* Painterly Forest Catch Arena */}
      <div
        onPointerMove={moveByPointer}
        onPointerDown={moveByPointer}
        style={{
          position: 'relative',
          flex: 1,
          minHeight: '390px',
          overflow: 'hidden',
          touchAction: 'none',
          userSelect: 'none',
          background: '#CBE9E4',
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
            objectPosition: 'center 68%',
          }}
        />

        <div
          className="hud-pill-stone"
          style={{
            position: 'relative',
            zIndex: 5,
            margin: '10px auto 0',
            width: 'fit-content',
            maxWidth: '90%',
            textAlign: 'center',
            padding: '5px 12px',
            fontSize: '0.78rem',
            fontWeight: 800,
          }}
        >
          Geser jari atau tombol kiri/kanan. Hindari biji pinus!
        </div>

        {/* Falling items */}
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              left: `${item.x}%`,
              top: `${item.y}%`,
              transform: 'translate(-50%, -50%)',
              width: '34px',
              height: '34px',
              pointerEvents: 'none',
              zIndex: 4,
              filter: 'drop-shadow(0 3px 4px rgba(38,22,14,0.25))',
            }}
          >
            {item.kind === 'bamboo' && (
              <img src="/assets/items/food-bambu.png" alt="" width={38} height={38} style={{ objectFit: 'contain' }} />
            )}
            {item.kind === 'apple' && (
              <img src="/assets/items/food-apel.png" alt="" width={38} height={38} style={{ objectFit: 'contain' }} />
            )}
            {item.kind === 'berry' && (
              <img src="/assets/items/food-kue_madu.png" alt="" width={38} height={38} style={{ objectFit: 'contain' }} />
            )}
            {item.kind === 'pinecone' && (
              <svg viewBox="0 0 32 32" width="34" height="34">
                <path d="M16 5 L25 18 L20 27 L12 27 L7 18 Z" fill="#6E4530" stroke="#2A160D" strokeWidth="2" />
                <path d="M10 15 L22 15 M12 21 L20 21" stroke="#3B2216" strokeWidth="2" />
              </svg>
            )}
          </div>
        ))}

        {/* Floating score popups */}
        {popups.map((p) => (
          <div
            key={p.id}
            className="anim-float-heart tabular-nums pointer-events-none"
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              bottom: '120px',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.15rem',
              color: p.positive ? '#2B5B3B' : '#B8421E',
              background: '#FBF6EC',
              padding: '2px 8px',
              borderRadius: '999px',
              border: '2px solid #3B2216',
              zIndex: 8,
            }}
          >
            {p.text}
          </div>
        ))}

        {/* Reactive Catching Red Panda */}
        <div
          style={{
            position: 'absolute',
            left: `${pandaX}%`,
            bottom: '10px',
            transform: 'translateX(-50%)',
            width: '122px',
            pointerEvents: 'none',
            zIndex: 6,
          }}
        >
          <RedPandaCharacter
            pose={catchPose}
            stage={stageInfo.stage}
            accessory={state.equippedAccessory}
            sizeMode="compact"
            flipX={facingLeft}
          />
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          padding: '12px 16px',
          background: '#EFE4D1',
          borderTop: '2px solid #D3C2A6',
        }}
      >
        <button
          type="button"
          onClick={() => {
            setFacingLeft(true);
            pandaXRef.current = Math.max(12, pandaXRef.current - 12);
            setPandaX(pandaXRef.current);
          }}
          className="btn-tactile btn-cream"
        >
          Geser Kiri
        </button>
        <button
          type="button"
          onClick={() => {
            setFacingLeft(false);
            pandaXRef.current = Math.min(88, pandaXRef.current + 12);
            setPandaX(pandaXRef.current);
          }}
          className="btn-tactile btn-cream"
        >
          Geser Kanan
        </button>
      </div>

      <VictoryModal
        open={Boolean(doneResult)}
        title="Hebat Sekali!"
        subtitle={`Kamu berhasil mengumpulkan ${doneResult?.score || 0} poin camilan untuk ${state.pandaName}.`}
        coinsEarned={doneResult?.coins || 0}
        xpEarned={doneResult?.xp || 0}
        stars={doneResult?.stars || 1}
        accessory={state.equippedAccessory}
        stage={stageInfo.stage}
        onReplay={resetGame}
        onClose={onBack}
      />
    </div>
  );
};
