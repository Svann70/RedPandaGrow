import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

export const LeafCoinIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#F4B83A" stroke="#4B2B1C" strokeWidth="2" />
    <circle cx="12" cy="12" r="7" fill="#FDE08D" opacity="0.45" />
    <path
      d="M8.5 14.5 C9 10 13 7.5 16.5 8 C16 12 13 15 8.5 14.5 Z"
      fill="#3F6B4E"
      stroke="#3B2216"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M8.5 14.5 L13.5 10.5" stroke="#FBF6EC" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const PawIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <ellipse cx="12" cy="15.5" rx="5.2" ry="4.2" fill="currentColor" />
    <circle cx="6.2" cy="10" r="2.1" fill="currentColor" />
    <circle cx="10" cy="6.8" r="2.1" fill="currentColor" />
    <circle cx="14.2" cy="6.8" r="2.1" fill="currentColor" />
    <circle cx="17.8" cy="10" r="2.1" fill="currentColor" />
  </svg>
);

export const MapPinIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 2.5 C7.8 2.5 4.5 5.8 4.5 10 C4.5 15.6 12 21.8 12 21.8 C12 21.8 19.5 15.6 19.5 10 C19.5 5.8 16.2 2.5 12 2.5 Z"
      fill="currentColor"
    />
    <circle cx="12" cy="10" r="3" fill="#4B2B1C" />
  </svg>
);

export const GamepadIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="3" y="7" width="18" height="11" rx="5.5" fill="currentColor" />
    <path d="M8.5 10.5 V14.5 M6.5 12.5 H10.5" stroke="#4B2B1C" strokeWidth="2" strokeLinecap="round" />
    <circle cx="15.5" cy="11.2" r="1.2" fill="#4B2B1C" />
    <circle cx="17.5" cy="13.5" r="1.2" fill="#4B2B1C" />
  </svg>
);

export const WardrobeIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 5.2 C13.2 5.2 14 6 14 7 C14 7.8 13.4 8.4 12 9.1 L4.5 13.8 C3.6 14.3 4 15.7 5 15.7 H19 C20 15.7 20.4 14.3 19.5 13.8 L12 9.1"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M5 15.7 H19 V18.5 C19 19.1 18.5 19.5 18 19.5 H6 C5.5 19.5 5 19.1 5 18.5 Z" fill="currentColor" />
  </svg>
);

export const EnvelopeIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="3" y="5.5" width="18" height="13" rx="3" fill="currentColor" />
    <path
      d="M4.2 7 L12 13 L19.8 7"
      fill="none"
      stroke="#4B2B1C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12.6" r="2.1" fill="#D65A31" />
  </svg>
);

export const BambooIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="10" y="3" width="4" height="18" rx="1.8" fill="#5A9A58" stroke="#3B2216" strokeWidth="1.6" />
    <line x1="9.5" y1="9" x2="14.5" y2="9" stroke="#3B2216" strokeWidth="1.6" />
    <line x1="9.5" y1="15" x2="14.5" y2="15" stroke="#3B2216" strokeWidth="1.6" />
    <path d="M14 8 C17 6 19.5 7 19.5 9.5 C17 10.5 15 9.8 14 8 Z" fill="#7CC46E" stroke="#3B2216" strokeWidth="1.4" />
    <path d="M10 13 C7 11 4.5 12 4.5 14.5 C7 15.5 9 14.8 10 13 Z" fill="#7CC46E" stroke="#3B2216" strokeWidth="1.4" />
  </svg>
);

export const AppleIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 7 C9.5 6 6 7.5 6 12 C6 16.8 9 20.5 12 19.8 C15 20.5 18 16.8 18 12 C18 7.5 14.5 6 12 7 Z"
      fill="#D64933"
      stroke="#3B2216"
      strokeWidth="1.8"
    />
    <path d="M12 6.8 C12 4.8 13.2 3.5 14.5 3" stroke="#5A3523" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M12.2 5.4 C14.5 4 16.8 4.8 16.5 6.8 C14.5 7.4 13 6.8 12.2 5.4 Z" fill="#5A9A58" stroke="#3B2216" strokeWidth="1.3" />
    <circle cx="9.2" cy="10.8" r="1.3" fill="#FBD1C8" opacity="0.7" />
  </svg>
);

export const BrushIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <ellipse cx="14.5" cy="9.5" rx="5.5" ry="4" transform="rotate(-35 14.5 9.5)" fill="#E8B982" stroke="#3B2216" strokeWidth="1.8" />
    <path d="M10.5 13.5 L5.2 18.8" stroke="#8C4B16" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M13 7.5 L15 9.5 M15.5 6 L17.5 8" stroke="#3B2216" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const HeartIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 20.5 C12 20.5 4 14.8 4 9.2 C4 6.4 6.2 4.5 8.8 4.5 C10.4 4.5 11.4 5.4 12 6.5 C12.6 5.4 13.6 4.5 15.2 4.5 C17.8 4.5 20 6.4 20 9.2 C20 14.8 12 20.5 12 20.5 Z"
      fill="currentColor"
      stroke="#3B2216"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const StarIcon: React.FC<IconProps & { filled?: boolean }> = ({
  size = 20,
  filled = true,
  className,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 2.8 L14.8 8.6 L21.2 9.5 L16.6 14 L17.7 20.4 L12 17.3 L6.3 20.4 L7.4 14 L2.8 9.5 L9.2 8.6 Z"
      fill={filled ? '#F4B83A' : '#D9C9B0'}
      stroke="#4B2B1C"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

export const GearIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 8.5 A3.5 3.5 0 1 0 12 15.5 A3.5 3.5 0 1 0 12 8.5 Z M19.4 13.2 C19.5 12.8 19.5 12.4 19.5 12 C19.5 11.6 19.5 11.2 19.4 10.8 L21.2 9.4 L19.4 6.3 L17.2 7.2 C16.6 6.7 15.9 6.3 15.1 6 L14.8 3.7 H11.2 L10.9 6 C10.1 6.3 9.4 6.7 8.8 7.2 L6.6 6.3 L4.8 9.4 L6.6 10.8 C6.5 11.2 6.5 11.6 6.5 12 C6.5 12.4 6.5 12.8 6.6 13.2 L4.8 14.6 L6.6 17.7 L8.8 16.8 C9.4 17.3 10.1 17.7 10.9 18 L11.2 20.3 H14.8 L15.1 18 C15.9 17.7 16.6 17.3 17.2 16.8 L19.4 17.7 L21.2 14.6 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const MusicNoteIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M9 17 V5.5 L19 4 V15.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="6.8" cy="17.5" r="2.8" fill="currentColor" />
    <circle cx="16.8" cy="15.8" r="2.8" fill="currentColor" />
  </svg>
);

export const SoundWaveIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M4 9.5 H8 L13 5 V19 L8 14.5 H4 Z" fill="currentColor" />
    <path d="M16.5 8.5 C18 10.2 18 13.8 16.5 15.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M19.2 6.2 C21.8 9.2 21.8 14.8 19.2 17.8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M15 5 L8 12 L15 19" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SunIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="4.5" fill="currentColor" />
    <path
      d="M12 2.5 V5 M12 19 V21.5 M2.5 12 H5 M19 12 H21.5 M5.2 5.2 L7 7 M17 17 L18.8 18.8 M18.8 5.2 L17 7 M7 17 L5.2 18.8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M19.5 14.5 A7.5 7.5 0 0 1 9.5 4.5 A7.5 7.5 0 1 0 19.5 14.5 Z"
      fill="currentColor"
    />
  </svg>
);

export const CloudRainIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M7 15.5 H17.5 A3.5 3.5 0 0 0 18 8.5 A5 5 0 0 0 8.5 7 A4 4 0 0 0 7 15.5 Z"
      fill="currentColor"
    />
    <path d="M8.5 18 L7.5 21 M12.5 18 L11.5 21 M16.5 18 L15.5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SakuraIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="6.5" r="3" fill="#F29DB0" stroke="#3B2216" strokeWidth="1.2" />
    <circle cx="17.2" cy="10.2" r="3" fill="#F29DB0" stroke="#3B2216" strokeWidth="1.2" />
    <circle cx="15.2" cy="16.4" r="3" fill="#F29DB0" stroke="#3B2216" strokeWidth="1.2" />
    <circle cx="8.8" cy="16.4" r="3" fill="#F29DB0" stroke="#3B2216" strokeWidth="1.2" />
    <circle cx="6.8" cy="10.2" r="3" fill="#F29DB0" stroke="#3B2216" strokeWidth="1.2" />
    <circle cx="12" cy="12" r="2.2" fill="#F4B83A" />
  </svg>
);

export const BookIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M4.5 5.5 H11 C11.6 5.5 12 6 12 6.6 V19 C12 19 9.5 17.8 4.5 18.5 Z"
      fill="currentColor"
      opacity="0.9"
    />
    <path
      d="M19.5 5.5 H13 C12.4 5.5 12 6 12 6.6 V19 C12 19 14.5 17.8 19.5 18.5 Z"
      fill="currentColor"
    />
  </svg>
);

export const GiftIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="4" y="10" width="16" height="10" rx="2.2" fill="#F4B83A" stroke="#3B2216" strokeWidth="1.8" />
    <rect x="3" y="7" width="18" height="4" rx="1.5" fill="#D65A31" stroke="#3B2216" strokeWidth="1.8" />
    <line x1="12" y1="7" x2="12" y2="20" stroke="#FBF6EC" strokeWidth="2.5" />
    <path d="M12 7 C10 4 7 4.2 7.5 6.5 C8 7.5 10.5 7.5 12 7 Z" fill="#D65A31" stroke="#3B2216" strokeWidth="1.4" />
    <path d="M12 7 C14 4 17 4.2 16.5 6.5 C16 7.5 13.5 7.5 12 7 Z" fill="#D65A31" stroke="#3B2216" strokeWidth="1.4" />
  </svg>
);
