
import React, { useEffect } from 'react';
import { Zap, CheckCircle, Info, X } from 'lucide-react';

export interface ToastProps {
  id: string;
  message: string;
  type: 'xp' | 'success' | 'info';
  onClose: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ id, message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 4000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  const icons = {
    xp: <Zap size={18} className="text-amber-500" fill="currentColor" />,
    success: <CheckCircle size={18} className="text-emerald-500" />,
    info: <Info size={18} className="text-indigo-500" />,
  };

  const bgColors = {
    xp: 'bg-amber-50 border-amber-100',
    success: 'bg-emerald-50 border-emerald-100',
    info: 'bg-indigo-50 border-indigo-100',
  };

  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg animate-in slide-in-from-right-full duration-300 ${bgColors[type]}`}>
      <div className="flex-shrink-0">{icons[type]}</div>
      <p className="text-sm font-bold text-slate-800 pr-4">{message}</p>
      <button onClick={() => onClose(id)} className="text-slate-400 hover:text-slate-600 transition-colors ml-auto">
        <X size={16} />
      </button>
    </div>
  );
};
