export type Platform = 'X' | 'TikTok' | 'Meta' | 'Facebook Group';

export type PostStatus = 'Draft' | 'Scheduled' | 'Posted';

export type UserRole = 'Admin' | 'Read-Only Viewer';

export type FleetCategory = 'Saloon' | 'Estate' | 'Van';

export type PostingRound = 1 | 2 | 3 | 4;

export interface SocialPost {
  id: string;
  date: string; // YYYY-MM-DD
  round?: PostingRound; // 1 = Morning, 2 = Afternoon, 3 = Evening, 4 = Night
  platform: Platform;
  groupName?: string;
  groupsCount?: number; // e.g., 5 FB groups posted in a batch
  vehicle: string;
  routeOrLocation: string;
  caption: string;
  hashtags: string;
  postUrl: string;
  imageUrl?: string;
  status: PostStatus;
  createdAt: string; // ISO string (Firestore serverTimestamp converted on read)
  updatedAt: string; // ISO string (Firestore serverTimestamp converted on read)
}

export type SocialPostInput = Omit<SocialPost, 'id' | 'createdAt' | 'updatedAt'>;

export interface FbGroup {
  id: string;
  name: string;
  url: string;
  region: string;
  membersLabel: string;
  isActive: boolean;
  priority: 'Core Daily' | 'Secondary';
  notes?: string;
  lastPostedDate?: string;
}

export interface FleetVehicle {
  id: string;
  name: string;
  category: FleetCategory;
  passengers: number;
  suitcases: number;
  handLuggage: number;
  tagline: string;
  idealFor: string;
  sampleCaption: string;
  sampleHashtags: string;
  aliases: string[];
}

export interface AiLogEntry {
  id: string;
  rawInput: string;
  timestamp: string;
  createdPostIds: string[];
  summary: string;
  parsedPlatforms: Platform[];
  parsedVehicle: string;
  parsedRoute: string;
  parsedStatus: PostStatus;
  parsedUrl: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning' | 'error';
}

export type SyncState = 'saved' | 'saving' | 'offline-demo' | 'error';
