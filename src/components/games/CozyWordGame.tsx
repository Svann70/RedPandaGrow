import React, { useCallback, useEffect, useState } from 'react';
import { getGrowthStage } from '../../data/catalog';
import { COZY_WORDS, WordPuzzle } from '../../data/words';
import { GameState, PandaPose } from '../../types/game';
import { ArrowLeftIcon } from '../icons/CozyIcons';
import { RedPandaCharacter } from '../panda/RedPandaCharacter';
import { VictoryModal } from './VictoryModal';

interface CozyWordGameProps {
  state: GameState;
  onFinish: (score: number, coins: number, xp: number) => void;
  onBack: () => void;
}

interface TileLetter {
  id: number;
  char: string;
  used: boolean;
}

function shuffleLetters(word: string): TileLetter[] {
  const extras = 'AEIOUBMKLPNRS';
  const chars = word.split('');
  while (chars.length < 10) {
    chars.push(extras[Math.floor(Math.random() * extras.length)]);
  }
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.map((char, idx) => ({ id: idx, char, used: false }));
}

function pickThreePuzzles(): WordPuzzle[] {
  const copy = [...COZY_WORDS];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 3);
}

export const CozyWordGame: React.FC<CozyWordGameProps> = ({
  state,
  onFinish,
  onBack,
}) => {
  const [puzzles, setPuzzles] = useState<WordPuzzle[]>(() => pickThreePuzzles());
  const [roundIdx, setRoundIdx] = useState(0);
  const [tiles, setTiles] = useState<TileLetter[]>(() => shuffleLetters(puzzles[0].word));
  const [pickedIds, setPickedIds] = useState<number[]>([]);
  const [solvedWords, setSolvedWords] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string>('');
  const [companionPose, setCompanionPose] = useState<PandaPose>('peek');
  const [result, setResult] = useState<{
    score: number;
    coins: number;
    xp: number;
    stars: number;
  } | null>(null);

  const currentPuzzle = puzzles[roundIdx];
  const stageInfo = getGrowthStage(state.level);
  const currentGuess = pickedIds
    .map((id) => tiles.find((t) => t.id === id)?.char || '')
    .join('');

  const restart = () => {
    const fresh = pickThreePuzzles();
    setPuzzles(fresh);
    setRoundIdx(0);
    setTiles(shuffleLetters(fresh[0].word));
    setPickedIds([]);
    setSolvedWords([]);
    setFeedback('');
    setCompanionPose('peek');
    setResult(null);
  };

  const handleTileTap = useCallback(
    (tileId: number) => {
      if (result) return;
      const tile = tiles.find((t) => t.id === tileId);
      if (!tile || tile.used) return;
      if (pickedIds.length >= currentPuzzle.word.length) return;
      setTiles((prev) => prev.map((t) => (t.id === tileId ? { ...t, used: true } : t)));
      setPickedIds((prev) => [...prev, tileId]);
      setFeedback('');
      setCompanionPose('peek');
    },
    [currentPuzzle.word.length, pickedIds.length, result, tiles],
  );

  const handleBackspace = useCallback(() => {
    if (pickedIds.length === 0 || result) return;
    const lastId = pickedIds[pickedIds.length - 1];
    setPickedIds((prev) => prev.slice(0, -1));
    setTiles((prev) => prev.map((t) => (t.id === lastId ? { ...t, used: false } : t)));
    setFeedback('');
  }, [pickedIds, result]);

  const handleSubmitGuess = useCallback(() => {
    if (result) return;
    if (currentGuess.length < currentPuzzle.word.length) {
      setFeedback('Lengkapi semua huruf dulu ya.');
      setCompanionPose('wave_hello');
      return;
    }
    if (currentGuess === currentPuzzle.word) {
      const nextSolved = [...solvedWords, currentPuzzle.word];
      setSolvedWords(nextSolved);
      setCompanionPose('play_happy');
      if (roundIdx + 1 >= puzzles.length) {
        const score = nextSolved.length * 40;
        const coins = 32;
        const xp = 34;
        onFinish(score, coins, xp);
        setResult({ score, coins, xp, stars: 3 });
      } else {
        const nextIdx = roundIdx + 1;
        setRoundIdx(nextIdx);
        setTiles(shuffleLetters(puzzles[nextIdx].word));
        setPickedIds([]);
        setFeedback('Benar! Lanjut kata berikutnya.');
      }
    } else {
      setFeedback('Belum tepat, coba susun huruf lain.');
      setCompanionPose('threat');
    }
  }, [currentGuess, currentPuzzle.word, onFinish, puzzles, result, roundIdx, solvedWords]);

  const handleHint = () => {
    if (result) return;
    const nextPos = pickedIds.length;
    if (nextPos >= currentPuzzle.word.length) return;
    const neededChar = currentPuzzle.word[nextPos];
    const matching = tiles.find((t) => !t.used && t.char === neededChar);
    if (matching) {
      handleTileTap(matching.id);
      setCompanionPose('wave_hello');
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (result) return;
      if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Enter') {
        handleSubmitGuess();
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        const upper = e.key.toUpperCase();
        const found = tiles.find((t) => !t.used && t.char === upper);
        if (found) handleTileTap(found.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleBackspace, handleSubmitGuess, handleTileTap, result, tiles]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: '#FFFFFF', paddingBottom: 'calc(98px + env(safe-area-inset-bottom, 0px))' }}>
      {/* Warm Honey Gold Header Banner with Reactive Red Panda Companion */}
      <div
        style={{
          background: '#F4B83A',
          padding: 'calc(12px + env(safe-area-inset-top, 0px)) 16px 24px',
          borderBottomLeftRadius: '36% 18px',
          borderBottomRightRadius: '36% 18px',
          borderBottom: '2.5px solid #3B2216',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke daftar mini-game"
            className="tile-clean"
            style={{ minWidth: '44px', minHeight: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <ArrowLeftIcon size={18} />
          </button>

          <span
            className="tabular-nums"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#3B2216', fontSize: '1.05rem' }}
          >
            Kata {roundIdx + 1} / {puzzles.length}
          </span>
        </div>

        {/* Companion + Solved Word Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
          <div style={{ width: '92px', flexShrink: 0 }}>
            <RedPandaCharacter
              pose={companionPose}
              stage={stageInfo.stage}
              accessory={state.equippedAccessory}
              sizeMode="compact"
            />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
              {puzzles.map((p, idx) => {
                const solved = solvedWords.includes(p.word);
                return (
                  <span
                    key={p.word}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '999px',
                      background: solved ? '#FFFFFF' : idx === roundIdx ? '#FBF6EC' : 'rgba(59,34,22,0.14)',
                      color: '#3B2216',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                    }}
                  >
                    {solved ? p.word : `${p.word.length} huruf`}
                  </span>
                );
              })}
            </div>

            <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#3B2216' }}>
              Petunjuk: {currentPuzzle.clue}
            </p>
          </div>
        </div>
      </div>

      {/* Crisp Cream/White Playboard */}
      <div style={{ padding: '18px 16px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div
          style={{
            display: 'flex',
            gap: '8px',
            marginBottom: '10px',
            minHeight: '54px',
            alignItems: 'center',
          }}
        >
          {Array.from({ length: currentPuzzle.word.length }).map((_, i) => (
            <div
              key={i}
              style={{
                width: '44px',
                height: '50px',
                borderRadius: '14px',
                border: '2px solid #3B2216',
                background: currentGuess[i] ? '#FDF0CC' : '#FBF6EC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.35rem',
                color: '#3B2216',
              }}
            >
              {currentGuess[i] || ''}
            </div>
          ))}
        </div>

        <p
          role="status"
          style={{
            minHeight: '22px',
            fontSize: '0.86rem',
            fontWeight: 700,
            color: feedback.includes('Benar') ? '#2D5E3C' : '#B8421E',
            marginBottom: '14px',
          }}
        >
          {feedback}
        </p>

        {/* 2x5 Letter Tile Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '10px',
            width: '100%',
            maxWidth: '340px',
            marginBottom: '20px',
          }}
        >
          {tiles.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              disabled={t.used}
              onClick={() => handleTileTap(t.id)}
              className="tile-clean"
              style={{
                height: '52px',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.2rem',
                background: t.used
                  ? '#EFE4D1'
                  : idx === 1
                    ? '#D65A31'
                    : idx === 5
                      ? '#78A57E'
                      : '#FFFFFF',
                color: !t.used && (idx === 1 || idx === 5) ? '#FFFFFF' : '#3B2216',
              }}
            >
              {t.char}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={handleHint}
            className="tile-clean"
            style={{ minWidth: '72px', minHeight: '52px', fontWeight: 800, fontSize: '0.88rem', padding: '0 12px' }}
          >
            Bantu
          </button>
          <button
            type="button"
            onClick={handleSubmitGuess}
            className="tile-clean"
            style={{
              minWidth: '120px',
              minHeight: '56px',
              background: '#F4B83A',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.05rem',
            }}
          >
            Kirim Kata
          </button>
          <button
            type="button"
            onClick={handleBackspace}
            className="tile-clean"
            style={{ minWidth: '72px', minHeight: '52px', fontWeight: 800, fontSize: '0.88rem', padding: '0 12px' }}
          >
            Hapus
          </button>
        </div>
      </div>

      <VictoryModal
        open={Boolean(result)}
        title="Pintar Banget!"
        subtitle={`Semua kata hutan berhasil disusun untuk ${state.pandaName}.`}
        coinsEarned={result?.coins || 0}
        xpEarned={result?.xp || 0}
        stars={result?.stars || 3}
        accessory={state.equippedAccessory}
        stage={stageInfo.stage}
        onReplay={restart}
        onClose={onBack}
      />
    </div>
  );
};
