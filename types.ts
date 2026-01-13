
export enum UserRole {
  ADMIN = 'admin',
  MEMBER = 'member',
  PLATFORM_ADMIN = 'platform_admin'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  tenantId: string;
}

export interface GamificationStats {
  xp: number;
  level: number;
  nextLevelXp: number;
  currentStreak: number;
  achievementsCount: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  progress: number;
  instructor: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}
