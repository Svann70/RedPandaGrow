import { LoveNote } from '../types/game';

export const DEFAULT_LOVE_NOTES: LoveNote[] = [
  {
    id: 'note_welcome',
    title: 'Selamat Datang di Hutan Kecil Kita',
    body: 'Hai {recipient}, rumah kecil ini dibuat khusus supaya kamu selalu punya teman Red Panda yang lucu setiap kali butuh senyum. Jangan lupa elus kepalanya pelan ya, dari {sender}.',
    unlockType: 'always',
    unlockTarget: 1,
    unlockLabel: 'Terbuka sejak awal',
  },
  {
    id: 'note_lv2',
    title: 'Senyummu Lebih Manis dari Apel',
    body: 'Kata si {panda}, setiap kali kamu membuka game ini, pipinya ikut memerah karena senang. Terima kasih sudah meluangkan waktu untuk main sebentar hari ini, {recipient}.',
    unlockType: 'level',
    unlockTarget: 2,
    unlockLabel: 'Terbuka di Level 2',
  },
  {
    id: 'note_exp1',
    title: 'Pulang Bawa Cerita',
    body: 'Sama seperti {panda} yang selalu pulang bawa suvenir kecil dari jalan-jalan, aku juga selalu suka mendengar cerita harimu, sekecil apa pun itu.',
    unlockType: 'expeditions',
    unlockTarget: 1,
    unlockLabel: 'Selesaikan 1 ekspedisi hutan',
  },
  {
    id: 'note_lv4',
    title: 'Kalau Lagi Capek, Istirahat Ya',
    body: 'Ingat ya {recipient}, kalau harimu terasa berat, kamu boleh rebahan gepeng seperti {panda} dan tidak melakukan apa-apa sebentar. Kamu tetap berharga bahkan saat beristirahat.',
    unlockType: 'level',
    unlockTarget: 4,
    unlockLabel: 'Terbuka di Level 4',
  },
  {
    id: 'note_poses',
    title: 'Pose Angkat Tangan Paling Gemas',
    body: 'Red Panda mengangkat dua tangannya supaya terlihat besar dan menyeramkan, padahal hasilnya malah makin minta dipeluk. Mirip kamu kalau lagi pura-pura ngambek, gemas banget.',
    unlockType: 'poses',
    unlockTarget: 5,
    unlockLabel: 'Temukan 5 pose Red Panda',
  },
  {
    id: 'note_lv6',
    title: 'Teman Terbaik di Hari Hujan',
    body: 'Semoga hutan kecil ini bisa jadi tempat pulang yang hangat kapan pun hujan turun di harimu. Ada secangkir teh hangat dan pelukan menunggu dari {sender}.',
    unlockType: 'level',
    unlockTarget: 6,
    unlockLabel: 'Terbuka di Level 6',
  },
  {
    id: 'note_mementos',
    title: 'Hal Kecil yang Bikin Ingat Kamu',
    body: 'Setiap daun, kerikil berbentuk hati, atau warna jingga hangat selalu mengingatkanku padamu, {recipient}. Terima kasih sudah hadir dan bikin hari-hariku jauh lebih berwarna.',
    unlockType: 'mementos',
    unlockTarget: 3,
    unlockLabel: 'Kumpulkan 3 suvenir hutan',
  },
  {
    id: 'note_streak',
    title: 'Selalu Ada di Sini Buat Kamu',
    body: 'Mau kamu datang tiap hari atau baru sempat mampir seminggu lagi, {panda} dan {sender} akan selalu menyambutmu dengan bahagia tanpa marah. Sayang kamu selalu, {recipient}.',
    unlockType: 'streak',
    unlockTarget: 3,
    unlockLabel: 'Kunjungi 3 hari atau Level 9',
  },
];

export function formatLoveNoteText(
  template: string,
  names: { pandaName: string; recipientName: string; senderName: string },
): string {
  const recipient = names.recipientName.trim() || 'Sayang';
  const sender = names.senderName.trim() || 'Aku';
  const panda = names.pandaName.trim() || 'Mochi';
  return template
    .replace(/\{recipient\}/g, recipient)
    .replace(/\{sender\}/g, sender)
    .replace(/\{panda\}/g, panda);
}
