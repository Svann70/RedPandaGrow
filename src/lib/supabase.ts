import { createClient, User } from '@supabase/supabase-js';
import { GameState } from '../types/game';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ||
  '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
      },
    })
  : null;

export interface CloudSaveRow {
  user_id: string;
  game_state: Partial<GameState>;
  updated_at: string;
}

export async function signInWithGoogle(): Promise<string | null> {
  if (!supabase) return 'Konfigurasi Supabase belum tersedia.';
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}${window.location.pathname}`,
    },
  });
  return error ? error.message : null;
}

export async function signOutCloud(): Promise<string | null> {
  if (!supabase) return null;
  const { error } = await supabase.auth.signOut();
  return error ? error.message : null;
}

export async function fetchCloudSave(userId: string): Promise<{
  row: CloudSaveRow | null;
  error: string | null;
}> {
  if (!supabase) return { row: null, error: 'Supabase belum dikonfigurasi.' };
  const { data, error } = await supabase
    .from('panda_saves')
    .select('user_id, game_state, updated_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) return { row: null, error: error.message };
  return { row: (data as CloudSaveRow | null) ?? null, error: null };
}

export async function upsertCloudSave(
  userId: string,
  gameState: GameState,
): Promise<{ updatedAt: string | null; error: string | null }> {
  if (!supabase) return { updatedAt: null, error: 'Supabase belum dikonfigurasi.' };
  const { data, error } = await supabase
    .from('panda_saves')
    .upsert(
      {
        user_id: userId,
        game_state: gameState,
      },
      { onConflict: 'user_id' },
    )
    .select('updated_at')
    .single();

  if (error) return { updatedAt: null, error: error.message };
  return {
    updatedAt: (data as { updated_at?: string } | null)?.updated_at ?? new Date().toISOString(),
    error: null,
  };
}

export type CloudUser = User;
