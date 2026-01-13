
import React, { createContext, useContext, useState } from 'react';

interface ToastData {
  id: string;
  message: string;
  type: 'xp' | 'success' | 'info';
}

interface GamificationContextType {
  xp: number;
  level: number;
  nextLevelXp: number;
  addXp: (amount: number) => void;
  showLevelUp: boolean;
  setShowLevelUp: (show: boolean) => void;
  toasts: ToastData[];
  removeToast: (id: string) => void;
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

export const GamificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [xp, setXp] = useState(750);
  const [level, setLevel] = useState(4);
  const [nextLevelXp, setNextLevelXp] = useState(1000);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addXp = (amount: number) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message: `+${amount} XP Adicionado!`, type: 'xp' }]);

    setXp((prev) => {
      const newXp = prev + amount;
      if (newXp >= nextLevelXp) {
        setLevel((l) => l + 1);
        setNextLevelXp((prevNext) => Math.round(prevNext * 1.5));
        setShowLevelUp(true);
        return newXp - nextLevelXp;
      }
      return newXp;
    });
  };

  return (
    <GamificationContext.Provider value={{ xp, level, nextLevelXp, addXp, showLevelUp, setShowLevelUp, toasts, removeToast }}>
      {children}
    </GamificationContext.Provider>
  );
};

export const useGamification = () => {
  const context = useContext(GamificationContext);
  if (!context) throw new Error('useGamification must be used within a GamificationProvider');
  return context;
};
