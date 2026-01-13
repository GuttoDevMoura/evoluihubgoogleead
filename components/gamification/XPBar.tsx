
import React from 'react';

interface XPBarProps {
  currentXp: number;
  nextLevelXp: number;
  level: number;
}

export const XPBar: React.FC<XPBarProps> = ({ currentXp, nextLevelXp, level }) => {
  const percentage = Math.min(Math.round((currentXp / nextLevelXp) * 100), 100);

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-end">
        <div className="flex items-center gap-2">
          <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded">LVL {level}</span>
          <span className="text-sm font-semibold text-slate-700">{currentXp} <span className="text-slate-400 font-normal">/ {nextLevelXp} XP</span></span>
        </div>
        <span className="text-xs font-medium text-indigo-600">{percentage}%</span>
      </div>
      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
