import React from 'react';
import { AccessoryId, DecorId } from '../../types/game';

const OUTLINE = '#4A2618';

export const AccessorySwatch: React.FC<{ id: AccessoryId; size?: number }> = ({
  id,
  size = 46,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    {id === 'none' && (
      <g>
        <circle cx="32" cy="32" r="22" fill="#FBF6EC" stroke={OUTLINE} strokeWidth="2.8" />
        <path d="M22 32 Q32 22 42 32 Q32 42 22 32 Z" fill="#E88B5A" stroke={OUTLINE} strokeWidth="2.2" />
      </g>
    )}
    {id === 'clover' && (
      <g transform="translate(32, 36)">
        <path d="M0 14 Q3 2 0 -6" stroke="#4D7E3E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <ellipse cx="-10" cy="-8" rx="10" ry="7.5" transform="rotate(-25 -10 -8)" fill="#6CB359" stroke={OUTLINE} strokeWidth="2.5" />
        <ellipse cx="10" cy="-8" rx="10" ry="7.5" transform="rotate(25 10 -8)" fill="#7EC868" stroke={OUTLINE} strokeWidth="2.5" />
        <ellipse cx="0" cy="-16" rx="7.5" ry="9" fill="#7EC868" stroke={OUTLINE} strokeWidth="2.5" />
      </g>
    )}
    {id === 'ribbon' && (
      <g transform="translate(32, 32)">
        <path d="M0 0 L-20 -12 L-16 12 Z" fill="#E34955" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M0 0 L20 -12 L16 12 Z" fill="#E34955" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
        <circle cx="0" cy="0" r="6" fill="#F4B83A" stroke={OUTLINE} strokeWidth="2.4" />
      </g>
    )}
    {id === 'flower_crown' && (
      <g transform="translate(32, 36)">
        <path d="M-24 6 Q0 -8 24 6" stroke="#5A9A58" strokeWidth="4" fill="none" strokeLinecap="round" />
        {[-16, 0, 16].map((fx, i) => (
          <g key={fx} transform={`translate(${fx}, ${i === 1 ? -5 : 1})`}>
            <circle cx="0" cy="-6" r="5" fill="#F9B5C4" stroke={OUTLINE} strokeWidth="1.6" />
            <circle cx="6" cy="-1" r="5" fill="#F9B5C4" stroke={OUTLINE} strokeWidth="1.6" />
            <circle cx="3.5" cy="5" r="5" fill="#F9B5C4" stroke={OUTLINE} strokeWidth="1.6" />
            <circle cx="-3.5" cy="5" r="5" fill="#F9B5C4" stroke={OUTLINE} strokeWidth="1.6" />
            <circle cx="-6" cy="-1" r="5" fill="#F9B5C4" stroke={OUTLINE} strokeWidth="1.6" />
            <circle cx="0" cy="0" r="3.8" fill="#F4B83A" />
          </g>
        ))}
      </g>
    )}
    {id === 'scarf' && (
      <g transform="translate(32, 28)">
        <path d="M-22 -4 Q0 12 22 -4 L19 10 Q0 24 -19 10 Z" fill="#FBF6EC" stroke={OUTLINE} strokeWidth="2.6" />
        <path d="M4 6 L15 26 L2 28 L-6 10 Z" fill="#F2DFC4" stroke={OUTLINE} strokeWidth="2.4" />
        <line x1="-10" y1="5" x2="-8" y2="12" stroke="#D65A31" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    )}
    {id === 'beret' && (
      <g transform="translate(32, 36)">
        <path d="M-24 6 C-25 -14 25 -16 26 6 Z" fill="#D9485C" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
        <ellipse cx="0" cy="6" rx="22" ry="5" fill="#B53244" stroke={OUTLINE} strokeWidth="2.4" />
        <path d="M0 -11 L2 -18" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
      </g>
    )}
    {id === 'glasses' && (
      <g fill="rgba(255,255,255,0.4)" stroke={OUTLINE} strokeWidth="3">
        <circle cx="20" cy="34" r="10.5" />
        <circle cx="44" cy="34" r="10.5" />
        <path d="M30.5 34 Q32 30 33.5 34" fill="none" />
        <path d="M7 31 L10 33 M54 33 L57 31" strokeLinecap="round" />
      </g>
    )}
    {id === 'mushroom_hat' && (
      <g transform="translate(32, 38)">
        <path d="M-26 6 C-24 -20 24 -20 26 6 C14 11 -14 11 -26 6 Z" fill="#D95338" stroke={OUTLINE} strokeWidth="2.8" />
        <circle cx="-11" cy="-5" r="4.2" fill="#FBF6EC" />
        <circle cx="5" cy="-9" r="5" fill="#FBF6EC" />
        <circle cx="15" cy="-2" r="3.4" fill="#FBF6EC" />
      </g>
    )}
  </svg>
);

export const DecorSwatch: React.FC<{ id: DecorId; size?: number }> = ({ id, size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    {id === 'moss_log' && (
      <g transform="translate(8, 22)">
        <rect x="2" y="8" width="44" height="18" rx="9" fill="#9F744C" stroke={OUTLINE} strokeWidth="2.6" />
        <path d="M8 8 Q18 2 28 8 Q34 3 40 8" fill="#6CB359" stroke={OUTLINE} strokeWidth="2" />
      </g>
    )}
    {id === 'cushion' && (
      <g transform="translate(8, 18)">
        <ellipse cx="24" cy="18" rx="22" ry="12" fill="#E86A4A" stroke={OUTLINE} strokeWidth="2.6" />
        <ellipse cx="24" cy="15" rx="16" ry="7" fill="#F39A7D" />
      </g>
    )}
    {id === 'lantern' && (
      <g transform="translate(18, 10)">
        <line x1="14" y1="4" x2="14" y2="10" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
        <rect x="4" y="10" width="20" height="26" rx="7" fill="#FDE08D" stroke={OUTLINE} strokeWidth="2.6" />
        <circle cx="14" cy="23" r="6" fill="#F4B83A" />
      </g>
    )}
    {id === 'sakura_tree' && (
      <g transform="translate(10, 8)">
        <path d="M22 48 V28" stroke="#6E4530" strokeWidth="6" strokeLinecap="round" />
        <circle cx="22" cy="20" r="14" fill="#F6B2C3" stroke={OUTLINE} strokeWidth="2.2" />
        <circle cx="13" cy="24" r="9" fill="#FAD0DC" />
        <circle cx="31" cy="24" r="9" fill="#F29DB0" />
      </g>
    )}
    {id === 'tent' && (
      <g transform="translate(8, 12)">
        <path d="M4 40 L24 6 L44 40 Z" fill="#F4B83A" stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M17 40 L24 20 L31 40 Z" fill="#4B2B1C" />
      </g>
    )}
    {id === 'onsen' && (
      <g transform="translate(8, 22)">
        <ellipse cx="24" cy="16" rx="22" ry="12" fill="#8D7E70" stroke={OUTLINE} strokeWidth="2.6" />
        <ellipse cx="24" cy="16" rx="16" ry="7" fill="#7AD2D6" />
        <path d="M16 4 Q13 -3 18 -7 M30 4 Q33 -3 28 -7" stroke="#5C3D2E" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>
    )}
  </svg>
);
