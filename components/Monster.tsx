
import React from 'react';

interface MonsterProps {
  type: 'syntax' | 'logic' | 'loop';
}

export const Monster: React.FC<MonsterProps> = ({ type }) => {
  if (type === 'syntax') {
    return (
      <div className="monster-float flex flex-col items-center">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" fill="#EF4444" />
          <rect x="30" y="35" width="10" height="10" fill="white" />
          <rect x="60" y="35" width="10" height="10" fill="white" />
          <path d="M30 70C30 70 40 60 50 60C60 60 70 70 70 70" stroke="white" strokeWidth="4" />
          <path d="M20 20L35 30" stroke="white" strokeWidth="2" />
          <path d="M80 20L65 30" stroke="white" strokeWidth="2" />
        </svg>
        <span className="mt-2 text-red-400 font-bold uppercase text-xs tracking-widest">Syntax Monster</span>
      </div>
    );
  }

  if (type === 'logic') {
    return (
      <div className="monster-float flex flex-col items-center">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" rx="10" fill="#A855F7" />
          <circle cx="35" cy="40" r="8" fill="white" />
          <circle cx="65" cy="40" r="8" fill="white" />
          <circle cx="50" cy="25" r="5" fill="white" />
          <path d="M35 70H65" stroke="white" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <span className="mt-2 text-purple-400 font-bold uppercase text-xs tracking-widest">Logic Monster</span>
      </div>
    );
  }

  return (
    <div className="monster-float flex flex-col items-center">
      <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90C72.0914 90 90 72.0914 90 50" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
        <circle cx="50" cy="50" r="15" fill="#10B981" />
        <circle cx="45" cy="48" r="3" fill="white" />
        <circle cx="55" cy="48" r="3" fill="white" />
      </svg>
      <span className="mt-2 text-emerald-400 font-bold uppercase text-xs tracking-widest">Loop Monster</span>
    </div>
  );
};
