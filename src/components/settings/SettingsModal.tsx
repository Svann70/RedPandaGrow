import React, { useEffect, useState } from 'react';
import { CloudSyncStatus } from '../../hooks/useGameState';
import { CloudUser } from '../../lib/supabase';
import { GameState, LoveNote, WeatherMode } from '../../types/game';
import { encodeGiftLink } from '../../utils/storage';
import { CloseIcon, MusicNoteIcon, SoundWaveIcon } from '../icons/CozyIcons';

interface SettingsModalProps {
  open: boolean;
  state: GameState;
  cloudUser: CloudUser | null;
  cloudStatus: CloudSyncStatus;
  cloudError: string | null;
  lastSyncedAt: string | null;
  onSignInGoogle: () => void;
  onSignOutGoogle: () => void;
  onSyncNow: () => void;
  onUpdateSettings: (patch: {
    pandaName?: string;
    recipientName?: string;
    senderName?: string;
    weatherMode?: WeatherMode;
    musicVolume?: number;
    sfxVolume?: number;
    motionPaused?: boolean;
  }) => void;
  onSaveLoveNotes: (notes: LoveNote[]) => void;
  onImportState: (json: string) => boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  state,
  cloudUser,
  cloudStatus,
  cloudError,
  lastSyncedAt,
  onSignInGoogle,
  onSignOutGoogle,
  onSyncNow,
  onUpdateSettings,
  onSaveLoveNotes,
  onImportState,
  onClose,
}) => {
  const [partnerModeOpen, setPartnerModeOpen] = useState(false);
  const [draftPanda, setDraftPanda] = useState(state.pandaName);
  const [draftRecipient, setDraftRecipient] = useState(state.recipientName);
  const [draftSender, setDraftSender] = useState(state.senderName);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newLevel, setNewLevel] = useState(1);
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    setDraftPanda(state.pandaName);
    setDraftRecipient(state.recipientName);
    setDraftSender(state.senderName);
  }, [state.pandaName, state.recipientName, state.senderName, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    const custom: LoveNote = {
      id: `custom_${Date.now()}`,
      title: newTitle.trim(),
      body: newBody.trim(),
      unlockType: newLevel <= 1 ? 'always' : 'level',
      unlockTarget: newLevel,
      unlockLabel: newLevel <= 1 ? 'Terbuka sejak awal' : `Terbuka di Level ${newLevel}`,
      isCustom: true,
    };
    onSaveLoveNotes([custom, ...state.loveNotes]);
    setNewTitle('');
    setNewBody('');
    setCopyStatus('Surat baru ditambahkan!');
  };

  const handleCopyGiftLink = async () => {
    const link = encodeGiftLink({
      pandaName: draftPanda,
      recipientName: draftRecipient,
      senderName: draftSender,
      customNotes: state.loveNotes,
    });
    try {
      await navigator.clipboard.writeText(link);
      setCopyStatus('Link hadiah tersalin! Kirim link ini ke pacarmu.');
    } catch {
      setCopyStatus('Link siap disalin dari address bar.');
      window.location.hash = link.split('#')[1] || '';
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `redpandagrow-${state.pandaName.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportState(String(reader.result || ''));
      setCopyStatus(ok ? 'Simpanan berhasil dimuat!' : 'Format file tidak cocok.');
    };
    reader.readAsText(file);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(38, 22, 14, 0.62)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '14px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '420px',
          maxHeight: '88dvh',
          overflowY: 'auto',
          borderRadius: '26px',
          border: '3px solid #2A160D',
          background: '#4B2B1C',
          color: '#F5DFC2',
          boxShadow: '0 18px 36px rgba(26, 14, 8, 0.4)',
        }}
      >
        {/* Top Cream Header Plaque (inspired by Angry Settings reference) */}
        <div
          style={{
            background: 'linear-gradient(180deg, #FBF6EC 0%, #EFE4D1 100%)',
            padding: '16px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '3px solid #CBB99D',
          }}
        >
          <h2 id="settings-modal-title" style={{ fontSize: '1.35rem', color: '#3B2216' }}>
            Pengaturan Taman
          </h2>
          <button
            type="button"
            aria-label="Tutup pengaturan"
            onClick={onClose}
            className="btn-tactile btn-cream"
            style={{ minWidth: '44px', minHeight: '44px', padding: '8px' }}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Google SSO & Supabase Cloud Save */}
          <section
            aria-label="Simpan Otomatis Akun Google"
            style={{
              background: '#FBF6EC',
              color: '#3B2216',
              borderRadius: '18px',
              border: '2px solid #2A160D',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.8)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <h3 style={{ fontSize: '0.96rem', color: '#3B2216' }}>
                Simpan Cloud Google SSO
              </h3>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: cloudUser ? '#DCECE3' : '#EFE4D1',
                  color: cloudUser ? '#234B30' : '#5C3D2E',
                  border: '1px solid #CBB99D',
                }}
              >
                {cloudStatus === 'syncing'
                  ? 'Menyinkron...'
                  : cloudUser
                    ? 'Terhubung'
                    : cloudStatus === 'unconfigured'
                      ? 'Offline'
                      : 'Lokal'}
              </span>
            </div>

            {cloudUser ? (
              <>
                <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#5C3D2E', wordBreak: 'break-word' }}>
                  Akun: {cloudUser.email || cloudUser.user_metadata?.full_name || 'Pengguna Google'}
                  {lastSyncedAt
                    ? ` | Sinkron ${new Date(lastSyncedAt).toLocaleTimeString('id-ID', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}`
                    : ''}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={onSyncNow}
                    disabled={cloudStatus === 'syncing'}
                    className="btn-tactile btn-moss"
                    style={{ minHeight: '40px', padding: '6px 10px', fontSize: '0.82rem' }}
                  >
                    {cloudStatus === 'syncing' ? 'Menyimpan...' : 'Sinkronkan'}
                  </button>
                  <button
                    type="button"
                    onClick={onSignOutGoogle}
                    className="btn-tactile btn-cream"
                    style={{ minHeight: '40px', padding: '6px 10px', fontSize: '0.82rem' }}
                  >
                    Keluar Google
                  </button>
                </div>
              </>
            ) : (
              <>
                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#5C3D2E', lineHeight: 1.35 }}>
                  Masuk dengan Google agar koin, outfit, surat, dan level {state.pandaName} tersimpan aman di Supabase lintas perangkat.
                </p>
                <button
                  type="button"
                  disabled={cloudStatus === 'unconfigured' || cloudStatus === 'syncing'}
                  onClick={onSignInGoogle}
                  className="btn-tactile btn-cream"
                  style={{ width: '100%', minHeight: '44px', fontSize: '0.88rem' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.2-1.5 3.6-5.4 3.6-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.8 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.7H12z" />
                  </svg>
                  <span>Masuk dengan Google</span>
                </button>
              </>
            )}

            {cloudError && (
              <p role="alert" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#9E3316' }}>
                {cloudError}
              </p>
            )}
          </section>

          {/* Music Slider */}
          <div>
            <label
              htmlFor="music-slider"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: 700,
                fontSize: '0.94rem',
                marginBottom: '8px',
                color: '#F5DFC2',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <MusicNoteIcon size={18} />
                Musik Latar Cozy
              </span>
              <span className="tabular-nums">{Math.round(state.musicVolume * 100)}%</span>
            </label>
            <input
              id="music-slider"
              type="range"
              min={0}
              max={100}
              value={Math.round(state.musicVolume * 100)}
              onChange={(e) => onUpdateSettings({ musicVolume: Number(e.target.value) / 100 })}
              className="cozy-slider"
            />
          </div>

          {/* SFX Slider */}
          <div>
            <label
              htmlFor="sfx-slider"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: 700,
                fontSize: '0.94rem',
                marginBottom: '8px',
                color: '#F5DFC2',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <SoundWaveIcon size={18} />
                Efek Suara Gemes
              </span>
              <span className="tabular-nums">{Math.round(state.sfxVolume * 100)}%</span>
            </label>
            <input
              id="sfx-slider"
              type="range"
              min={0}
              max={100}
              value={Math.round(state.sfxVolume * 100)}
              onChange={(e) => onUpdateSettings({ sfxVolume: Number(e.target.value) / 100 })}
              className="cozy-slider"
            />
          </div>

          {/* Ambient Motion Pause Control (R-39) */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>Jeda Animasi Latar</div>
              <div style={{ fontSize: '0.78rem', color: '#E0C4A4' }}>
                Hentikan kelopak jatuh, awan, dan napas latar.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={state.motionPaused}
              onClick={() => onUpdateSettings({ motionPaused: !state.motionPaused })}
              className={`btn-tactile ${state.motionPaused ? 'btn-honey' : 'btn-cream'}`}
              style={{ minWidth: '86px', padding: '6px 12px', fontSize: '0.84rem' }}
            >
              {state.motionPaused ? 'Dijeda' : 'Aktif'}
            </button>
          </div>

          {/* Names & Weather Quick Editor */}
          <div
            style={{
              background: 'rgba(30, 16, 10, 0.45)',
              borderRadius: '16px',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <label htmlFor="set-panda-name" style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              Nama Red Panda
            </label>
            <input
              id="set-panda-name"
              type="text"
              value={draftPanda}
              onChange={(e) => {
                setDraftPanda(e.target.value);
                onUpdateSettings({ pandaName: e.target.value || 'Mochi' });
              }}
              style={{
                minHeight: '42px',
                padding: '8px 12px',
                borderRadius: '12px',
                border: '2px solid #7C4D35',
                background: '#FBF6EC',
                color: '#3B2216',
                fontWeight: 700,
              }}
            />

            <label htmlFor="set-weather" style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              Suasana Hutan
            </label>
            <select
              id="set-weather"
              value={state.weatherMode}
              onChange={(e) => onUpdateSettings({ weatherMode: e.target.value as WeatherMode })}
              style={{
                minHeight: '42px',
                padding: '8px 12px',
                borderRadius: '12px',
                border: '2px solid #7C4D35',
                background: '#FBF6EC',
                color: '#3B2216',
                fontWeight: 700,
              }}
            >
              <option value="auto">Otomatis (Ikuti Jam HP)</option>
              <option value="sunny">Pagi Cerah</option>
              <option value="sakura">Hujan Sakura</option>
              <option value="rain">Hujan Rintik Hangat</option>
              <option value="night">Malam Kunang-kunang</option>
            </select>
          </div>

          {/* Boyfriend Love Note Authoring Mode */}
          <div>
            <button
              type="button"
              aria-expanded={partnerModeOpen}
              onClick={() => setPartnerModeOpen((v) => !v)}
              className="btn-tactile btn-honey"
              style={{ width: '100%' }}
            >
              {partnerModeOpen ? 'Tutup Mode Penulis Surat' : 'Mode Penulis Surat (Untuk Pacar)'}
            </button>

            {partnerModeOpen && (
              <div
                style={{
                  marginTop: '12px',
                  background: '#FBF6EC',
                  color: '#3B2216',
                  borderRadius: '18px',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#5C3D2E' }}>
                  Atur nama panggilan, tambah surat cintamu sendiri, lalu salin Link Hadiah untuk dikirim ke pacar.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label htmlFor="partner-rec" style={{ fontSize: '0.78rem', fontWeight: 800 }}>
                      Nama Pacar
                    </label>
                    <input
                      id="partner-rec"
                      type="text"
                      placeholder="Sayang"
                      value={draftRecipient}
                      onChange={(e) => {
                        setDraftRecipient(e.target.value);
                        onUpdateSettings({ recipientName: e.target.value });
                      }}
                      style={{
                        width: '100%',
                        minHeight: '40px',
                        padding: '6px 10px',
                        borderRadius: '10px',
                        border: '2px solid #D3C2A6',
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="partner-snd" style={{ fontSize: '0.78rem', fontWeight: 800 }}>
                      Dari (Namamu)
                    </label>
                    <input
                      id="partner-snd"
                      type="text"
                      placeholder="Aku"
                      value={draftSender}
                      onChange={(e) => {
                        setDraftSender(e.target.value);
                        onUpdateSettings({ senderName: e.target.value });
                      }}
                      style={{
                        width: '100%',
                        minHeight: '40px',
                        padding: '6px 10px',
                        borderRadius: '10px',
                        border: '2px solid #D3C2A6',
                      }}
                    />
                  </div>
                </div>

                <form onSubmit={handleAddNote} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label htmlFor="new-note-title" style={{ fontSize: '0.78rem', fontWeight: 800 }}>
                    Tambah Surat Baru
                  </label>
                  <input
                    id="new-note-title"
                    type="text"
                    placeholder="Judul surat manis..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    style={{
                      minHeight: '40px',
                      padding: '6px 10px',
                      borderRadius: '10px',
                      border: '2px solid #D3C2A6',
                    }}
                  />
                  <textarea
                    rows={3}
                    placeholder="Tulis pesan hangatmu di sini..."
                    value={newBody}
                    onChange={(e) => setNewBody(e.target.value)}
                    style={{
                      padding: '8px 10px',
                      borderRadius: '10px',
                      border: '2px solid #D3C2A6',
                      fontFamily: 'var(--font-body)',
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <select
                      aria-label="Level buka surat"
                      value={newLevel}
                      onChange={(e) => setNewLevel(Number(e.target.value))}
                      style={{
                        flex: 1,
                        minHeight: '42px',
                        padding: '6px 10px',
                        borderRadius: '10px',
                        border: '2px solid #D3C2A6',
                      }}
                    >
                      <option value={1}>Langsung terbuka</option>
                      <option value={2}>Buka di Level 2</option>
                      <option value={4}>Buka di Level 4</option>
                      <option value={6}>Buka di Level 6</option>
                    </select>
                    <button type="submit" className="btn-tactile btn-moss" style={{ padding: '6px 14px' }}>
                      Tambah
                    </button>
                  </div>
                </form>

                <button
                  type="button"
                  onClick={handleCopyGiftLink}
                  className="btn-tactile btn-russet"
                  style={{ width: '100%' }}
                >
                  Salin Link Hadiah Untuk Pacar
                </button>

                {copyStatus && (
                  <p role="status" style={{ fontSize: '0.8rem', fontWeight: 800, color: '#2D5E3C', textAlign: 'center' }}>
                    {copyStatus}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Backup Export / Import */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              type="button"
              onClick={handleExport}
              className="btn-tactile btn-cream"
              style={{ fontSize: '0.82rem', padding: '8px' }}
            >
              Simpan Backup
            </button>
            <label
              className="btn-tactile btn-cream"
              style={{ fontSize: '0.82rem', padding: '8px', textAlign: 'center' }}
            >
              Muat Backup
              <input
                type="file"
                accept="application/json"
                onChange={handleImportFile}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
