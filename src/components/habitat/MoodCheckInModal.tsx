import React, { useEffect, useState } from 'react';
import { MOOD_OPTIONS } from '../../data/catalog';
import { MoodId } from '../../types/game';
import { CloseIcon, HeartIcon } from '../icons/CozyIcons';

interface MoodCheckInModalProps {
  open: boolean;
  pandaName: string;
  initialMood: MoodId | null;
  onSubmit: (moodId: MoodId, note: string) => void;
  onClose: () => void;
}

export const MoodCheckInModal: React.FC<MoodCheckInModalProps> = ({
  open,
  pandaName,
  initialMood,
  onSubmit,
  onClose,
}) => {
  const [selected, setSelected] = useState<MoodId>(initialMood || 'senang');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeMood = MOOD_OPTIONS.find((m) => m.id === selected) || MOOD_OPTIONS[0];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(selected, note);
    setNote('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mood-dialog-title"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(38, 22, 14, 0.56)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <form
        onSubmit={handleSave}
        className="plaque-stone"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: '400px', padding: '20px' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <h2 id="mood-dialog-title" style={{ fontSize: '1.25rem', color: '#3B2216' }}>
            Apa Kabar Hatimu Hari Ini?
          </h2>
          <button
            type="button"
            aria-label="Tutup pilihan suasana hati"
            onClick={onClose}
            className="btn-tactile btn-cream"
            style={{ minHeight: '44px', minWidth: '44px', padding: '8px' }}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <p style={{ fontSize: '0.88rem', color: '#5C3D2E', marginBottom: '12px', fontWeight: 600 }}>
          Ceritakan ke {pandaName} supaya tercatat di Buku Harian dan dapat +20 Koin Bambu.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
          {MOOD_OPTIONS.map((m) => {
            const active = selected === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(m.id)}
                style={{
                  minHeight: '44px',
                  padding: '8px 14px',
                  borderRadius: '14px',
                  border: active ? '2.5px solid #B8421E' : '2px solid #D3C2A6',
                  background: active ? '#F4B83A' : '#FFFFFF',
                  color: '#3B2216',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <HeartIcon size={15} />
                {m.label}
              </button>
            );
          })}
        </div>

        <div
          style={{
            background: '#FFFFFF',
            border: '2px solid #E5D7BF',
            borderRadius: '14px',
            padding: '10px 12px',
            marginBottom: '12px',
            fontSize: '0.88rem',
            color: '#3B2216',
            fontWeight: 600,
          }}
        >
          Kata {pandaName}: "{activeMood.pandaReply}"
        </div>

        <label
          htmlFor="mood-note-input"
          style={{
            display: 'block',
            fontSize: '0.86rem',
            fontWeight: 700,
            color: '#3B2216',
            marginBottom: '6px',
          }}
        >
          Catatan singkat hari ini (opsional)
        </label>
        <textarea
          id="mood-note-input"
          rows={2}
          maxLength={140}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Tulis apa saja yang ingin kamu simpan..."
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: '14px',
            border: '2px solid #D3C2A6',
            background: '#FFFFFF',
            color: '#3B2216',
            fontFamily: 'var(--font-body)',
            fontSize: '0.92rem',
            marginBottom: '14px',
            resize: 'none',
          }}
        />

        <button
          type="submit"
          className="btn-tactile btn-russet"
          style={{ width: '100%', minHeight: '48px' }}
        >
          Simpan Cerita Hari Ini
        </button>
      </form>
    </div>
  );
};
