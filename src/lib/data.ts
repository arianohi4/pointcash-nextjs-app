import type { Offer, Reward, User, HistoryLog, OfferWall } from '@/lib/types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Doe',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  email: 'alex.doe@example.com',
  level: 12,
  points: 12530,
  ipAddress: '192.168.1.1',
  lastSeen: '2 hours ago',
  joinDate: '2023-01-15',
};

export const featuredOffers: Offer[] = [
  {
    id: 'offer-1',
    title: 'Sign up for Fintech Bank',
    payout: 5000,
    category: 'App',
    device: 'Desktop',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'finance app',
  },
  {
    id: 'offer-2',
    title: 'Reach Level 10 in Castle Clash',
    payout: 2500,
    category: 'App',
    device: 'Android',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'castle game',
  },
  {
    id: 'offer-3',
    title: 'Complete the Lifestyle Survey',
    payout: 800,
    category: 'Survey',
    device: 'iOS',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'lifestyle survey',
  },
  {
    id: 'offer-4',
    title: 'History Buffs Quiz',
    payout: 500,
    category: 'Quiz',
    device: 'Desktop',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'history quiz',
  },
];

export const offerWalls: OfferWall[] = [
  {
    id: 'ow-1',
    name: 'Timewall',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'time logo',
    description: 'A variety of tasks & surveys.',
  },
  {
    id: 'ow-2',
    name: 'Lootably',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'loot logo',
    description: 'High-paying app offers.',
  },
  {
    id: 'ow-3',
    name: 'CPX Research',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'research logo',
    description: 'Premium user surveys.',
  },
  {
    id: 'ow-4',
    name: 'OfferToro',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'bull logo',
    description: 'Mobile and desktop offers.',
  },
];

export const rewards: Reward[] = [
  {
    id: 'reward-1',
    name: 'Bitcoin',
    category: 'Crypto',
    points: 10000,
    stock: 'In Stock',
    imageUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'bitcoin logo',
    fee: 2,
    processingTime: 'Up to 24 hours',
  },
  {
    id: 'reward-2',
    name: 'Ethereum',
    category: 'Crypto',
    points: 10000,
    stock: 'In Stock',
    imageUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'ethereum logo',
    fee: 2,
    processingTime: 'Up to 24 hours',
  },
  {
    id: 'reward-3',
    name: 'Amazon Gift Card $10',
    category: 'Gift Cards',
    points: 10000,
    stock: 'In Stock',
    imageUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'shopping cart',
    processingTime: 'Instant',
  },
  {
    id: 'reward-4',
    name: 'PayPal $5',
    category: 'Cash',
    points: 5000,
    stock: 'Out of Stock',
    imageUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'payment logo',
    fee: 5,
    processingTime: 'Up to 24 hours',
  },
  {
    id: 'reward-5',
    name: 'Roblox 800 Robux',
    category: 'Gaming',
    points: 10000,
    stock: 'In Stock',
    imageUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'gaming currency',
    processingTime: 'Instant',
  },
  {
    id: 'reward-6',
    name: 'Steam Gift Card $20',
    category: 'Gift Cards',
    points: 20000,
    stock: 'In Stock',
    imageUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'gaming platform',
    processingTime: 'Instant',
  },
];

export const offerHistory: HistoryLog[] = [
  { id: 'h-1', item: 'CPX Research Survey', points: 750, date: '2024-05-20', status: 'Completed' },
  { id: 'h-2', item: 'Castle Clash - Level 10', points: 2500, date: '2024-05-19', status: 'Completed' },
  { id: 'h-3', item: 'Fintech Bank Signup', points: 5000, date: '2024-05-18', status: 'Completed' },
  { id: 'h-4', item: 'Lootably Video Offer', points: 150, date: '2024-05-17', status: 'Pending' },
];

export const cashoutHistory: HistoryLog[] = [
  { id: 'c-1', item: 'Bitcoin $5', points: 5000, date: '2024-05-15', status: 'Completed' },
  { id: 'c-2', item: 'Amazon Gift Card $10', points: 10000, date: '2024-05-10', status: 'Completed' },
  { id: 'c-3', item: 'PayPal $25', points: 25000, date: '2024-04-28', status: 'Rejected' },
];

export const adminUsers: User[] = [
  { ...mockUser },
  {
    id: 'user-2',
    name: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e',
    email: 'jane.smith@example.com',
    level: 25,
    points: 58240,
    ipAddress: '10.0.0.1',
    lastSeen: '5 minutes ago',
    joinDate: '2022-11-01',
  },
  {
    id: 'user-3',
    name: 'Sam Wilson',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f',
    email: 'sam.wilson@example.com',
    level: 5,
    points: 8500,
    ipAddress: '172.16.0.1',
    lastSeen: '1 day ago',
    joinDate: '2024-03-10',
  },
];
