import type { LucideIcon } from 'lucide-react';

export type User = {
  id: string;
  name: string;
  avatar: string;
  email: string;
  level: number;
  points: number;
  ipAddress: string;
  lastSeen: string;
  joinDate: string;
};

export type Offer = {
  id: string;
  title: string;
  payout: number;
  category: 'App' | 'Survey' | 'Quiz';
  device: 'iOS' | 'Android' | 'Desktop';
  imageUrl: string;
  dataAiHint: string;
};

export type OfferWall = {
  id: string;
  name: string;
  logoUrl: string;
  dataAiHint: string;
  description: string;
};

export type Reward = {
  id: string;
  name: string;
  category: 'Crypto' | 'Gift Cards' | 'Gaming' | 'Cash';
  points: number;
  stock: 'In Stock' | 'Out of Stock';
  imageUrl: string;
  dataAiHint: string;
  fee?: number;
  processingTime: 'Instant' | 'Up to 24 hours';
};

export type HistoryLog = {
  id: string;
  item: string;
  points: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Rejected';
};

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  label?: string;
  isActive?: boolean;
};
