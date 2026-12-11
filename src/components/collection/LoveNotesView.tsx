import React, { useEffect, useState } from 'react';
import { formatLoveNoteText } from '../../data/loveNotes';
import { GameState, LoveNote } from '../../types/game';
import { isLoveNoteUnlocked } from '../../utils/storage';
import { CloseIcon } from '../icons/CozyIcons';

interface LoveNotesViewProps {
  state: GameState;
  onMarkRead: (noteId: string) => void;
}

export const LoveNotesView: React.FC<LoveNotesViewProps> = ({ state, onMarkRead }) => {
  const [openNote, setOpenNote] = useState<LoveNote | null>(null);

  useEffect(() => {
    if (!openNote) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenNote(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openNote]);

  const unlockedCount = state.loveNotes.filter((n) => isLoveNoteUnlocked(n, state)).length;

  return (
    <div>
      <p style={{ fontSize: '0.88rem', color: '#5C3D2E', fontWeight: 600, marginBottom: '12px' }}>
        {unlockedCount} dari {state.loveNotes.length} surat manis sudah terbuka untukmu.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
        {state.loveNotes.map((note) => {
          const unlocked = isLoveNoteUnlocked(note, state);
          const unread = unlocked && !state.readLoveNoteIds.includes(note.id);

          return (
            <button
              key={note.id}
              type="button"
              disabled={!unlocked}
              onClick={() => {
                onMarkRead(note.id);
                setOpenNote(note);
              }}
              style={{
                textAlign: 'left',
                padding: '14px',
                borderRadius: '18px',
                border: unlocked ? '2px solid #D98A1B' : '2px solid #D9C9B0',
                background: unlocked ? '#FFFFFF' : '#EFE4D1',
                color: '#3B2216',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '14px',
                    background: unlocked ? '#FDF0CC' : '#E2D4BC',
                    color: unlocked ? '#B8421E' : '#5C3D2E',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <img src="/assets/icons/letter.png" alt="" width={26} height={26} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1rem' }}>
                    {unlocked ? note.title : 'Surat Tersegel Rapat'}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#5C3D2E', fontWeight: 600 }}>
                    {unlocked ? (unread ? 'Belum dibaca' : 'Sudah dibaca') : note.unlockLabel}
                  </div>
                </div>
              </div>

              {unread && (
                <span
                  style={{
                    padding: '3px 9px',
                    borderRadius: '999px',
                    background: '#B8421E',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  Baru
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Letter Modal */}
      {openNote && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="letter-modal-title"
          onClick={() => setOpenNote(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 70,
            background: 'rgba(38, 22, 14, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '18px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '390px',
              background: '#FBF6EC',
              border: '3px solid #D98A1B',
              borderRadius: '26px',
              boxShadow: '0 14px 30px rgba(38, 22, 14, 0.28)',
              padding: '22px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  color: '#B8421E',
                }}
              >
                <img src="/assets/icons/mood.png" alt="" width={18} height={18} />
                Surat Untukmu
              </span>
              <button
                type="button"
                aria-label="Tutup surat manis"
                onClick={() => setOpenNote(null)}
                className="btn-tactile btn-cream"
                style={{ minWidth: '40px', minHeight: '40px', padding: '6px' }}
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <h2 id="letter-modal-title" style={{ fontSize: '1.35rem', color: '#3B2216', marginBottom: '12px' }}>
              {openNote.title}
            </h2>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #E5D7BF',
                borderRadius: '18px',
                padding: '16px',
                fontSize: '0.96rem',
                lineHeight: 1.65,
                color: '#3B2216',
                fontWeight: 600,
                marginBottom: '16px',
                whiteSpace: 'pre-line',
              }}
            >
              {formatLoveNoteText(openNote.body, {
                pandaName: state.pandaName,
                recipientName: state.recipientName,
                senderName: state.senderName,
              })}
            </div>

            <button
              type="button"
              onClick={() => setOpenNote(null)}
              className="btn-tactile btn-honey"
              style={{ width: '100%' }}
            >
              Simpan di Hati
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
