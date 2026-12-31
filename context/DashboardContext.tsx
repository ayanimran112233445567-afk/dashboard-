'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import {
  auth,
  db,
  FIREBASE_COLLECTIONS,
  firebaseProjectId,
  isFirebaseConfigured,
} from '@/lib/firebase';
import {
  createDec29Round1Posts,
  createDec29Round2Posts,
  createDec29Round3Posts,
  createDec30Round1Posts,
  createDec30Round2Posts,
  createDec31Round1Posts,
  createDec31Round2Posts,
  createInitialPosts,
  FLEET_VEHICLES,
  formatDateISO,
  INITIAL_FB_GROUPS,
} from '@/lib/mock-data';
import {
  AiLogEntry,
  FbGroup,
  PostingRound,
  SocialPost,
  SocialPostInput,
  SyncState,
  ToastMessage,
  UserRole,
} from '@/types/dashboard';

const STORAGE_KEYS = {
  POSTS: 'citywide_travels_posts_v13',
  GROUPS: 'citywide_travels_fb_groups_v2',
  AI_LOGS: 'citywide_travels_ai_logs_v2',
  ROLE: 'citywide_travels_user_role_v1',
  AUTO_SEEDED: 'citywide_travels_firestore_seeded_v13',
  DEC29_R1_SYNCED: 'citywide_2026_12_29_r1_synced_v1',
  DEC29_R2_SYNCED: 'citywide_2026_12_29_r2_synced_v1',
  DEC29_R3_SYNCED: 'citywide_2026_12_29_r3_synced_v1',
  DEC30_R1_SYNCED: 'citywide_2026_12_30_r1_synced_v1',
  DEC30_R2_SYNCED: 'citywide_2026_12_30_r2_synced_v1',
  DEC31_R1_SYNCED: 'citywide_2026_12_31_r1_synced_v1',
  DEC31_R2_SYNCED: 'citywide_2026_12_31_r2_synced_v1',
  THEME: 'citywide_travels_theme_v1',
} as const;

export interface PostDrawerState {
  isOpen: boolean;
  mode: 'create' | 'edit';
  editingPost?: SocialPost | null;
  prefill?: Partial<SocialPostInput>;
}

export interface FullRoundPayload {
  round: PostingRound;
  vehicle: string;
  routeOrLocation: string;
  caption?: string;
  postUrl?: string;
  fbGroupCount?: number;
}

interface DashboardContextValue {
  posts: SocialPost[];
  fbGroups: FbGroup[];
  aiLogs: AiLogEntry[];
  isLoading: boolean;

  firebaseConnected: boolean;
  firebaseProjectId: string;
  firestoreError: string | null;
  syncState: SyncState;
  lastSavedAt: string;
  firebaseUser: User | null;
  signInFirebase: (email: string, password: string) => Promise<void>;
  signOutFirebase: () => Promise<void>;
  seedFirestoreDemoData: () => Promise<void>;

  userRole: UserRole;
  isReadOnly: boolean;
  setUserRole: (role: UserRole) => void;

  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;

  todayDate: string;
  timeUntilMidnight: string;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  globalSearch: string;
  setGlobalSearch: (query: string) => void;

  drawerState: PostDrawerState;
  openCreateDrawer: (prefill?: Partial<SocialPostInput>) => void;
  openEditDrawer: (post: SocialPost) => void;
  closeDrawer: () => void;

  addPost: (input: SocialPostInput, silentToast?: boolean) => Promise<SocialPost | null>;
  addPostsBatch: (
    inputs: SocialPostInput[],
    logEntry?: Omit<AiLogEntry, 'id' | 'createdPostIds'>
  ) => Promise<SocialPost[]>;
  logFullRound: (payload: FullRoundPayload) => Promise<SocialPost[]>;
  updatePost: (
    id: string,
    updates: Partial<SocialPostInput>,
    silentToast?: boolean
  ) => Promise<void>;
  deletePost: (id: string) => Promise<void>;

  addFbGroup: (group: Omit<FbGroup, 'id'>) => Promise<void>;
  updateFbGroup: (id: string, updates: Partial<FbGroup>) => Promise<void>;
  deleteFbGroup: (id: string) => Promise<void>;

  resetDemoData: () => void;

  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

function normalizeTimestamp(value: unknown): string {
  if (!value) return new Date().toISOString();
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && value !== null && 'seconds' in value) {
    const secs = (value as { seconds: number }).seconds;
    return new Date(secs * 1000).toISOString();
  }
  return new Date().toISOString();
}

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<SocialPost[]>(() => createInitialPosts());
  const [fbGroups, setFbGroups] = useState<FbGroup[]>(INITIAL_FB_GROUPS);
  const [aiLogs, setAiLogs] = useState<AiLogEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [syncState, setSyncState] = useState<SyncState>('saved');
  const [firestoreError, setFirestoreError] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string>('Just now');
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);

  const [userRole, setUserRoleState] = useState<UserRole>('Admin');
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');
  const [todayDate, setTodayDate] = useState<string>(() => formatDateISO(new Date()));
  const [timeUntilMidnight, setTimeUntilMidnight] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(() => formatDateISO(new Date()));
  const todayDateRef = useRef<string>(todayDate);
  todayDateRef.current = todayDate;
  const [globalSearch, setGlobalSearch] = useState('');

  const [drawerState, setDrawerState] = useState<PostDrawerState>({
    isOpen: false,
    mode: 'create',
    editingPost: null,
    prefill: undefined,
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didAutoSeedRef = useRef(false);

  const isReadOnly = userRole === 'Read-Only Viewer';

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const markSaving = useCallback(() => {
    setSyncState('saving');
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
  }, []);

  const markSaved = useCallback(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      setSyncState('saved');
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setLastSavedAt(`${hh}:${mm}`);
    }, 300);
  }, []);

  const persistLocalPosts = useCallback((next: SocialPost[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const persistLocalGroups = useCallback((next: FbGroup[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.GROUPS, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const persistLocalAiLogs = useCallback((next: AiLogEntry[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.AI_LOGS, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  // Load saved role, theme + local AI logs
  useEffect(() => {
    try {
      const savedRole = localStorage.getItem(STORAGE_KEYS.ROLE);
      if (savedRole === 'Admin' || savedRole === 'Read-Only Viewer') {
        setUserRoleState(savedRole);
      }
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme === 'dark' || savedTheme === 'light') {
        setThemeState(savedTheme);
        document.documentElement.classList.toggle('dark', savedTheme === 'dark');
        document.documentElement.classList.toggle('light', savedTheme === 'light');
      }
      const storedAiLogs = localStorage.getItem(STORAGE_KEYS.AI_LOGS);
      if (storedAiLogs) setAiLogs(JSON.parse(storedAiLogs));
    } catch {
      // ignore
    }
  }, []);

  const setTheme = useCallback((next: 'light' | 'dark') => {
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      document.documentElement.classList.toggle('light', next === 'light');
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, next);
        document.documentElement.classList.toggle('dark', next === 'dark');
        document.documentElement.classList.toggle('light', next === 'light');
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const setUserRole = useCallback(
    (role: UserRole) => {
      setUserRoleState(role);
      try {
        localStorage.setItem(STORAGE_KEYS.ROLE, role);
      } catch {
        // ignore
      }
      addToast({
        title: `Switched to ${role}`,
        description:
          role === 'Read-Only Viewer'
            ? 'Editing and deleting posts are now locked.'
            : 'Full editing access enabled.',
        variant: 'info',
      });
    },
    [addToast]
  );

  // Real-time 12:00 AM Midnight Auto-Reset Watcher
  // Automatically rolls over to the new calendar date at 00:00 so daily counters reset to 0/16
  // while keeping all previous days' posts preserved safely in Firebase & History.
  useEffect(() => {
    const computeCountdown = () => {
      const now = new Date();
      const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0,
        0,
        0,
        0
      );
      const diffMs = Math.max(0, nextMidnight.getTime() - now.getTime());
      const hours = Math.floor(diffMs / 3600000);
      const mins = Math.floor((diffMs % 3600000) / 60000);
      setTimeUntilMidnight(`${hours}h ${mins}m`);

      const currentIso = formatDateISO(now);
      if (currentIso !== todayDateRef.current) {
        const previousToday = todayDateRef.current;
        todayDateRef.current = currentIso;
        setTodayDate(currentIso);
        setSelectedDate((prev) => (prev === previousToday ? currentIso : prev));
        addToast({
          title: `New Day Started (${currentIso})`,
          description:
            'Daily posting counters reset to 0 / 16. All previous work is safely saved in History & Overall.',
          variant: 'info',
        });
      }
    };

    computeCountdown();
    const interval = setInterval(computeCountdown, 15000);
    return () => clearInterval(interval);
  }, [addToast]);

  // Firebase Auth Listener
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
    });
    return () => unsub();
  }, []);

  // Real-time Firestore onSnapshot listeners OR LocalStorage Fallback
  useEffect(() => {
    if (isFirebaseConfigured && db) {
      const firestoreDb = db;
      const postsQuery = query(
        collection(firestoreDb, FIREBASE_COLLECTIONS.POSTS),
        orderBy('createdAt', 'desc')
      );

      const unsubPosts = onSnapshot(
        postsQuery,
        async (snapshot) => {
          // Auto-seed today's real Round 1 data if the brand-new Firestore DB is empty
          if (snapshot.empty && !didAutoSeedRef.current) {
            const alreadySeeded =
              typeof window !== 'undefined' &&
              localStorage.getItem(STORAGE_KEYS.AUTO_SEEDED) === 'true';
            if (!alreadySeeded) {
              didAutoSeedRef.current = true;
              try {
                const batch = writeBatch(firestoreDb);
                const seedPosts = createInitialPosts();
                for (const p of seedPosts) {
                  const ref = doc(collection(firestoreDb, FIREBASE_COLLECTIONS.POSTS));
                  batch.set(ref, {
                    date: p.date,
                    round: p.round ?? 1,
                    platform: p.platform,
                    groupName: p.groupName || '',
                    vehicle: p.vehicle,
                    routeOrLocation: p.routeOrLocation,
                    caption: p.caption,
                    hashtags: p.hashtags,
                    postUrl: p.postUrl,
                    imageUrl: p.imageUrl || '',
                    status: p.status,
                    createdAt: serverTimestamp(),
                    updatedAt: serverTimestamp(),
                  });
                }
                for (const g of INITIAL_FB_GROUPS) {
                  const ref = doc(collection(firestoreDb, FIREBASE_COLLECTIONS.FB_GROUPS));
                  batch.set(ref, {
                    name: g.name,
                    url: g.url,
                    region: g.region,
                    membersLabel: g.membersLabel,
                    isActive: g.isActive,
                    priority: g.priority,
                    notes: g.notes || '',
                  });
                }
                await batch.commit();
                localStorage.setItem(STORAGE_KEYS.AUTO_SEEDED, 'true');
                setFirestoreError(null);
                setIsLoading(false);
                return;
              } catch (seedErr) {
                console.warn('[Firestore auto-seed skipped, using local fallback]', seedErr);
                setFirestoreError(
                  seedErr instanceof Error
                    ? seedErr.message
                    : 'Firestore write rules not open yet — running with local auto-save.'
                );
                // Keep today's real data visible locally
                try {
                  const localSaved = localStorage.getItem(STORAGE_KEYS.POSTS);
                  setPosts(localSaved ? JSON.parse(localSaved) : createInitialPosts());
                } catch {
                  setPosts(createInitialPosts());
                }
                setIsLoading(false);
                return;
              }
            }
          }

          const items: SocialPost[] = snapshot.docs.map((docSnap) => {
            const data = docSnap.data();
            return {
              id: docSnap.id,
              date: data.date || formatDateISO(new Date()),
              round: (data.round as PostingRound | undefined) || undefined,
              platform: data.platform || 'X',
              groupName: data.groupName || undefined,
              vehicle: data.vehicle || 'Toyota Corolla',
              routeOrLocation: data.routeOrLocation || '',
              caption: data.caption || '',
              hashtags: data.hashtags || '',
              postUrl: data.postUrl || '',
              imageUrl: data.imageUrl || undefined,
              status: data.status || 'Draft',
              createdAt: normalizeTimestamp(data.createdAt),
              updatedAt: normalizeTimestamp(data.updatedAt),
            };
          });
          setPosts(items);
          setFirestoreError(null);
          setIsLoading(false);
          setSyncState('saved');

          // Fixed-date one-time sync for 2026-12-29 Morning Round 1 (never shifts to future dates!)
          const hasDec29R1 = items.some(
            (p) => p.date === '2026-12-29' && (p.round === 1 || !p.round)
          );
          const alreadySyncedDec29R1 =
            typeof window !== 'undefined' &&
            localStorage.getItem(STORAGE_KEYS.DEC29_R1_SYNCED) === 'true';

          if (!hasDec29R1 && !alreadySyncedDec29R1 && items.length > 0) {
            try {
              localStorage.setItem(STORAGE_KEYS.DEC29_R1_SYNCED, 'true');
              const batch = writeBatch(firestoreDb);
              const dec29Posts = createDec29Round1Posts();
              for (const p of dec29Posts) {
                const ref = doc(collection(firestoreDb, FIREBASE_COLLECTIONS.POSTS));
                batch.set(ref, {
                  date: p.date,
                  round: p.round ?? 1,
                  platform: p.platform,
                  groupName: p.groupName || '',
                  vehicle: p.vehicle,
                  routeOrLocation: p.routeOrLocation,
                  caption: p.caption,
                  hashtags: p.hashtags,
                  postUrl: p.postUrl,
                  imageUrl: p.imageUrl || '',
                  status: p.status,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
              await batch.commit();
            } catch {
              // ignore if write rules block
            }
          }

          // Fixed-date one-time sync for 2026-12-29 Midday Round 2 (8/16 slots completed)
          const hasDec29R2 = items.some(
            (p) => p.date === '2026-12-29' && p.round === 2
          );
          const alreadySyncedDec29R2 =
            typeof window !== 'undefined' &&
            localStorage.getItem(STORAGE_KEYS.DEC29_R2_SYNCED) === 'true';

          if (!hasDec29R2 && !alreadySyncedDec29R2 && items.length > 0) {
            try {
              localStorage.setItem(STORAGE_KEYS.DEC29_R2_SYNCED, 'true');
              const batch = writeBatch(firestoreDb);
              const dec29R2Posts = createDec29Round2Posts();
              for (const p of dec29R2Posts) {
                const ref = doc(collection(firestoreDb, FIREBASE_COLLECTIONS.POSTS));
                batch.set(ref, {
                  date: p.date,
                  round: p.round ?? 2,
                  platform: p.platform,
                  groupName: p.groupName || '',
                  vehicle: p.vehicle,
                  routeOrLocation: p.routeOrLocation,
                  caption: p.caption,
                  hashtags: p.hashtags,
                  postUrl: p.postUrl,
                  imageUrl: p.imageUrl || '',
                  status: p.status,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
              await batch.commit();
            } catch {
              // ignore if write rules block
            }
          }

          // Fixed-date one-time sync for 2026-12-29 Night Round 3 (12/16 slots completed)
          const hasDec29R3 = items.some(
            (p) => p.date === '2026-12-29' && p.round === 3
          );
          const alreadySyncedDec29R3 =
            typeof window !== 'undefined' &&
            localStorage.getItem(STORAGE_KEYS.DEC29_R3_SYNCED) === 'true';

          if (!hasDec29R3 && !alreadySyncedDec29R3 && items.length > 0) {
            try {
              localStorage.setItem(STORAGE_KEYS.DEC29_R3_SYNCED, 'true');
              const batch = writeBatch(firestoreDb);
              const dec29R3Posts = createDec29Round3Posts();
              for (const p of dec29R3Posts) {
                const ref = doc(collection(firestoreDb, FIREBASE_COLLECTIONS.POSTS));
                batch.set(ref, {
                  date: p.date,
                  round: p.round ?? 3,
                  platform: p.platform,
                  groupName: p.groupName || '',
                  vehicle: p.vehicle,
                  routeOrLocation: p.routeOrLocation,
                  caption: p.caption,
                  hashtags: p.hashtags,
                  postUrl: p.postUrl,
                  imageUrl: p.imageUrl || '',
                  status: p.status,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
              await batch.commit();
            } catch {
              // ignore if write rules block
            }
          }

          // Fixed-date one-time sync for 2026-12-30 Morning Round 1 (4/16 slots completed)
          const hasDec30R1 = items.some(
            (p) => p.date === '2026-12-30' && (p.round === 1 || !p.round)
          );
          const alreadySyncedDec30R1 =
            typeof window !== 'undefined' &&
            localStorage.getItem(STORAGE_KEYS.DEC30_R1_SYNCED) === 'true';

          if (!hasDec30R1 && !alreadySyncedDec30R1 && items.length > 0) {
            try {
              localStorage.setItem(STORAGE_KEYS.DEC30_R1_SYNCED, 'true');
              const batch = writeBatch(firestoreDb);
              const dec30R1Posts = createDec30Round1Posts();
              for (const p of dec30R1Posts) {
                const ref = doc(collection(firestoreDb, FIREBASE_COLLECTIONS.POSTS));
                batch.set(ref, {
                  date: p.date,
                  round: p.round ?? 1,
                  platform: p.platform,
                  groupName: p.groupName || '',
                  vehicle: p.vehicle,
                  routeOrLocation: p.routeOrLocation,
                  caption: p.caption,
                  hashtags: p.hashtags,
                  postUrl: p.postUrl,
                  imageUrl: p.imageUrl || '',
                  status: p.status,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
              await batch.commit();
            } catch {
              // ignore if write rules block
            }
          }

          // Fixed-date one-time sync for 2026-12-30 Midday Round 2 (8/16 slots completed)
          const hasDec30R2 = items.some(
            (p) => p.date === '2026-12-30' && p.round === 2
          );
          const alreadySyncedDec30R2 =
            typeof window !== 'undefined' &&
            localStorage.getItem(STORAGE_KEYS.DEC30_R2_SYNCED) === 'true';

          if (!hasDec30R2 && !alreadySyncedDec30R2 && items.length > 0) {
            try {
              localStorage.setItem(STORAGE_KEYS.DEC30_R2_SYNCED, 'true');
              const batch = writeBatch(firestoreDb);
              const dec30R2Posts = createDec30Round2Posts();
              for (const p of dec30R2Posts) {
                const ref = doc(collection(firestoreDb, FIREBASE_COLLECTIONS.POSTS));
                batch.set(ref, {
                  date: p.date,
                  round: p.round ?? 2,
                  platform: p.platform,
                  groupName: p.groupName || '',
                  vehicle: p.vehicle,
                  routeOrLocation: p.routeOrLocation,
                  caption: p.caption,
                  hashtags: p.hashtags,
                  postUrl: p.postUrl,
                  imageUrl: p.imageUrl || '',
                  status: p.status,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
              await batch.commit();
            } catch {
              // ignore if write rules block
            }
          }

          // Fixed-date one-time sync for 2026-12-31 Round 1 (4/16 slots completed)
          const hasDec31R1 = items.some(
            (p) => p.date === '2026-12-31' && (p.round === 1 || !p.round)
          );
          const alreadySyncedDec31R1 =
            typeof window !== 'undefined' &&
            localStorage.getItem(STORAGE_KEYS.DEC31_R1_SYNCED) === 'true';

          if (!hasDec31R1 && !alreadySyncedDec31R1 && items.length > 0) {
            try {
              localStorage.setItem(STORAGE_KEYS.DEC31_R1_SYNCED, 'true');
              const batch = writeBatch(firestoreDb);
              const dec31R1Posts = createDec31Round1Posts();
              for (const p of dec31R1Posts) {
                const ref = doc(collection(firestoreDb, FIREBASE_COLLECTIONS.POSTS));
                batch.set(ref, {
                  date: p.date,
                  round: p.round ?? 1,
                  platform: p.platform,
                  groupName: p.groupName || '',
                  vehicle: p.vehicle,
                  routeOrLocation: p.routeOrLocation,
                  caption: p.caption,
                  hashtags: p.hashtags,
                  postUrl: p.postUrl,
                  imageUrl: p.imageUrl || '',
                  status: p.status,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
              await batch.commit();
            } catch {
              // ignore if write rules block
            }
          }

          // Fixed-date one-time sync for 2026-12-31 Round 2 (8/16 slots completed)
          const hasDec31R2 = items.some(
            (p) => p.date === '2026-12-31' && p.round === 2
          );
          const alreadySyncedDec31R2 =
            typeof window !== 'undefined' &&
            localStorage.getItem(STORAGE_KEYS.DEC31_R2_SYNCED) === 'true';

          if (!hasDec31R2 && !alreadySyncedDec31R2 && items.length > 0) {
            try {
              localStorage.setItem(STORAGE_KEYS.DEC31_R2_SYNCED, 'true');
              const batch = writeBatch(firestoreDb);
              const dec31R2Posts = createDec31Round2Posts();
              for (const p of dec31R2Posts) {
                const ref = doc(collection(firestoreDb, FIREBASE_COLLECTIONS.POSTS));
                batch.set(ref, {
                  date: p.date,
                  round: p.round ?? 2,
                  platform: p.platform,
                  groupName: p.groupName || '',
                  vehicle: p.vehicle,
                  routeOrLocation: p.routeOrLocation,
                  caption: p.caption,
                  hashtags: p.hashtags,
                  postUrl: p.postUrl,
                  imageUrl: p.imageUrl || '',
                  status: p.status,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
              await batch.commit();
            } catch {
              // ignore if write rules block
            }
          }
        },
        (error) => {
          console.error('[Firestore posts listener error]', error);
          setFirestoreError(
            error.message || 'Firestore rules blocked access — showing local workspace data.'
          );
          setSyncState('offline-demo');
          try {
            const stored = localStorage.getItem(STORAGE_KEYS.POSTS);
            setPosts(stored ? JSON.parse(stored) : createInitialPosts());
          } catch {
            setPosts(createInitialPosts());
          }
          setIsLoading(false);
        }
      );

      const groupsQuery = query(collection(firestoreDb, FIREBASE_COLLECTIONS.FB_GROUPS));
      const unsubGroups = onSnapshot(
        groupsQuery,
        (snapshot) => {
          if (snapshot.empty) {
            setFbGroups(INITIAL_FB_GROUPS);
          } else {
            const items: FbGroup[] = snapshot.docs.map((docSnap) => {
              const data = docSnap.data();
              return {
                id: docSnap.id,
                name: data.name || 'Unnamed Group',
                url: data.url || '',
                region: data.region || 'Greater Manchester',
                membersLabel: data.membersLabel || '',
                isActive: data.isActive ?? true,
                priority: data.priority || 'Core Daily',
                notes: data.notes || '',
                lastPostedDate: data.lastPostedDate || undefined,
              };
            });
            setFbGroups(items);
          }
        },
        () => {
          setFbGroups(INITIAL_FB_GROUPS);
        }
      );

      return () => {
        unsubPosts();
        unsubGroups();
      };
    } else {
      try {
        const storedPosts = localStorage.getItem(STORAGE_KEYS.POSTS);
        const storedGroups = localStorage.getItem(STORAGE_KEYS.GROUPS);

        if (storedPosts) {
          setPosts(JSON.parse(storedPosts));
        } else {
          const seed = createInitialPosts();
          setPosts(seed);
          localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(seed));
        }

        if (storedGroups) {
          setFbGroups(JSON.parse(storedGroups));
        } else {
          setFbGroups(INITIAL_FB_GROUPS);
          localStorage.setItem(STORAGE_KEYS.GROUPS, JSON.stringify(INITIAL_FB_GROUPS));
        }
      } catch {
        setPosts(createInitialPosts());
        setFbGroups(INITIAL_FB_GROUPS);
      }
      setIsLoading(false);
    }
  }, []);

  const guardWrite = useCallback((): boolean => {
    if (isReadOnly) {
      addToast({
        title: 'Read-Only Viewer Mode',
        description: 'Switch to Admin role in Settings to add or edit posts.',
        variant: 'warning',
      });
      return false;
    }
    return true;
  }, [isReadOnly, addToast]);

  const useFirestoreWrites = isFirebaseConfigured && Boolean(db) && !firestoreError;

  const addPost = useCallback(
    async (input: SocialPostInput, silentToast = false): Promise<SocialPost | null> => {
      if (!guardWrite()) return null;
      markSaving();
      const nowIso = new Date().toISOString();

      try {
        if (useFirestoreWrites && db) {
          const docRef = await addDoc(collection(db, FIREBASE_COLLECTIONS.POSTS), {
            ...input,
            round: input.round ?? 1,
            groupName: input.groupName || '',
            imageUrl: input.imageUrl || '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          markSaved();
          if (!silentToast) {
            addToast({
              title: 'Saved to Firebase Cloud',
              description: `${input.platform}${input.groupName ? ` (${input.groupName})` : ''} • ${input.vehicle}`,
              variant: 'success',
            });
          }
          return {
            ...input,
            id: docRef.id,
            createdAt: nowIso,
            updatedAt: nowIso,
          };
        }
      } catch (err) {
        console.warn('[addPost Firestore fallback]', err);
        setFirestoreError(
          err instanceof Error ? err.message : 'Firestore write blocked — saved locally.'
        );
      }

      // Local persistence fallback so operator work is NEVER lost
      const newPost: SocialPost = {
        ...input,
        id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      setPosts((prev) => {
        const next = [newPost, ...prev];
        persistLocalPosts(next);
        return next;
      });
      markSaved();
      if (!silentToast) {
        addToast({
          title: 'Post Saved',
          description: `${input.platform}${input.groupName ? ` (${input.groupName})` : ''} • ${input.vehicle}`,
          variant: 'success',
        });
      }
      return newPost;
    },
    [guardWrite, markSaving, markSaved, addToast, persistLocalPosts, useFirestoreWrites]
  );

  const addPostsBatch = useCallback(
    async (
      inputs: SocialPostInput[],
      logEntry?: Omit<AiLogEntry, 'id' | 'createdPostIds'>
    ): Promise<SocialPost[]> => {
      if (!guardWrite() || inputs.length === 0) return [];
      markSaving();
      const nowIso = new Date().toISOString();
      const created: SocialPost[] = [];
      let wroteToCloud = false;

      if (useFirestoreWrites && db) {
        try {
          const batch = writeBatch(db);
          for (const input of inputs) {
            const docRef = doc(collection(db, FIREBASE_COLLECTIONS.POSTS));
            batch.set(docRef, {
              ...input,
              round: input.round ?? 1,
              groupName: input.groupName || '',
              imageUrl: input.imageUrl || '',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            created.push({
              ...input,
              id: docRef.id,
              createdAt: nowIso,
              updatedAt: nowIso,
            });
          }
          await batch.commit();
          wroteToCloud = true;
        } catch (err) {
          console.warn('[addPostsBatch Firestore fallback]', err);
          created.length = 0;
          setFirestoreError(
            err instanceof Error ? err.message : 'Firestore write blocked — saved locally.'
          );
        }
      }

      if (!wroteToCloud) {
        for (let i = 0; i < inputs.length; i++) {
          created.push({
            ...inputs[i],
            id: `post-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 5)}`,
            createdAt: nowIso,
            updatedAt: nowIso,
          });
        }
        setPosts((prev) => {
          const next = [...created, ...prev];
          persistLocalPosts(next);
          return next;
        });
      }

      if (logEntry) {
        const newLog: AiLogEntry = {
          ...logEntry,
          id: `ailog-${Date.now()}`,
          createdPostIds: created.map((c) => c.id),
        };
        setAiLogs((prev) => {
          const next = [newLog, ...prev].slice(0, 30);
          persistLocalAiLogs(next);
          return next;
        });
      }

      markSaved();
      addToast({
        title: `Saved ${created.length} ${created.length === 1 ? 'post' : 'posts'}`,
        description: wroteToCloud
          ? 'Synced instantaneously to Firebase Cloud Firestore.'
          : 'Saved locally (ready to sync to Firebase).',
        variant: 'success',
      });
      return created;
    },
    [
      guardWrite,
      markSaving,
      markSaved,
      addToast,
      persistLocalPosts,
      persistLocalAiLogs,
      useFirestoreWrites,
    ]
  );

  const logFullRound = useCallback(
    async ({
      round,
      vehicle,
      routeOrLocation,
      caption,
      postUrl,
      fbGroupCount = 5,
    }: FullRoundPayload): Promise<SocialPost[]> => {
      const vehicleObj = FLEET_VEHICLES.find((v) => v.name === vehicle);
      const finalCaption =
        caption?.trim() ||
        vehicleObj?.sampleCaption ||
        `${vehicle} transfer update for ${routeOrLocation} — Citywide Travels 24/7.`;
      const finalHashtags =
        vehicleObj?.sampleHashtags ||
        '#CitywideTravels #ManchesterAirport #CWTravels93 #UKTransfers';

      const activeGroups = fbGroups.filter((g) => g.isActive);
      const groupsToUse = activeGroups.slice(0, Math.max(1, Math.min(fbGroupCount, 6)));

      const batchInputs: SocialPostInput[] = [
        {
          date: selectedDate,
          round,
          platform: 'X',
          vehicle,
          routeOrLocation,
          caption: finalCaption,
          hashtags: finalHashtags,
          postUrl: postUrl?.trim() || 'https://x.com/CWTravels93',
          status: 'Posted',
        },
        {
          date: selectedDate,
          round,
          platform: 'TikTok',
          vehicle,
          routeOrLocation,
          caption: finalCaption,
          hashtags: finalHashtags,
          postUrl: postUrl?.trim() || 'https://www.tiktok.com/@citywidetravels',
          status: 'Posted',
        },
        {
          date: selectedDate,
          round,
          platform: 'Meta',
          vehicle,
          routeOrLocation,
          caption: finalCaption,
          hashtags: finalHashtags,
          postUrl: postUrl?.trim() || 'https://facebook.com/citywidetravels',
          status: 'Posted',
        },
        ...groupsToUse.map((g) => ({
          date: selectedDate,
          round,
          platform: 'Facebook Group' as const,
          groupName: g.name,
          vehicle,
          routeOrLocation,
          caption: finalCaption,
          hashtags: finalHashtags,
          postUrl: g.url || postUrl?.trim() || '',
          status: 'Posted' as const,
        })),
      ];

      return addPostsBatch(batchInputs);
    },
    [fbGroups, selectedDate, addPostsBatch]
  );

  const updatePost = useCallback(
    async (id: string, updates: Partial<SocialPostInput>, silentToast = false) => {
      if (!guardWrite()) return;
      markSaving();
      const nowIso = new Date().toISOString();

      try {
        if (useFirestoreWrites && db) {
          await updateDoc(doc(db, FIREBASE_COLLECTIONS.POSTS, id), {
            ...updates,
            updatedAt: serverTimestamp(),
          });
          markSaved();
          if (!silentToast) {
            addToast({
              title: 'Changes auto-saved',
              description: updates.status
                ? `Status updated to ${updates.status}`
                : 'Post updated.',
              variant: 'success',
            });
          }
          return;
        }
      } catch (err) {
        console.warn('[updatePost Firestore fallback]', err);
      }

      setPosts((prev) => {
        const next = prev.map((p) =>
          p.id === id ? { ...p, ...updates, updatedAt: nowIso } : p
        );
        persistLocalPosts(next);
        return next;
      });
      markSaved();
      if (!silentToast) {
        addToast({
          title: 'Changes saved',
          description: updates.status ? `Status updated to ${updates.status}` : 'Post updated.',
          variant: 'success',
        });
      }
    },
    [guardWrite, markSaving, markSaved, addToast, persistLocalPosts, useFirestoreWrites]
  );

  const deletePost = useCallback(
    async (id: string) => {
      if (!guardWrite()) return;
      markSaving();

      try {
        if (useFirestoreWrites && db) {
          await deleteDoc(doc(db, FIREBASE_COLLECTIONS.POSTS, id));
          markSaved();
          addToast({ title: 'Post deleted', variant: 'info' });
          return;
        }
      } catch (err) {
        console.warn('[deletePost Firestore fallback]', err);
      }

      setPosts((prev) => {
        const next = prev.filter((p) => p.id !== id);
        persistLocalPosts(next);
        return next;
      });
      markSaved();
      addToast({ title: 'Post deleted', variant: 'info' });
    },
    [guardWrite, markSaving, markSaved, addToast, persistLocalPosts, useFirestoreWrites]
  );

  const addFbGroup = useCallback(
    async (group: Omit<FbGroup, 'id'>) => {
      if (!guardWrite()) return;
      markSaving();
      try {
        if (useFirestoreWrites && db) {
          await addDoc(collection(db, FIREBASE_COLLECTIONS.FB_GROUPS), group);
          markSaved();
          addToast({ title: 'Facebook Group added', description: group.name, variant: 'success' });
          return;
        }
      } catch (err) {
        console.warn('[addFbGroup fallback]', err);
      }
      const newGroup: FbGroup = { ...group, id: `grp-${Date.now()}` };
      setFbGroups((prev) => {
        const next = [newGroup, ...prev];
        persistLocalGroups(next);
        return next;
      });
      markSaved();
      addToast({ title: 'Facebook Group added', description: group.name, variant: 'success' });
    },
    [guardWrite, markSaving, markSaved, addToast, persistLocalGroups, useFirestoreWrites]
  );

  const updateFbGroup = useCallback(
    async (id: string, updates: Partial<FbGroup>) => {
      if (!guardWrite()) return;
      markSaving();
      try {
        if (useFirestoreWrites && db) {
          await updateDoc(doc(db, FIREBASE_COLLECTIONS.FB_GROUPS, id), updates);
          markSaved();
          addToast({ title: 'FB Group updated', variant: 'success' });
          return;
        }
      } catch (err) {
        console.warn('[updateFbGroup fallback]', err);
      }
      setFbGroups((prev) => {
        const next = prev.map((g) => (g.id === id ? { ...g, ...updates } : g));
        persistLocalGroups(next);
        return next;
      });
      markSaved();
      addToast({ title: 'FB Group updated', variant: 'success' });
    },
    [guardWrite, markSaving, markSaved, addToast, persistLocalGroups, useFirestoreWrites]
  );

  const deleteFbGroup = useCallback(
    async (id: string) => {
      if (!guardWrite()) return;
      markSaving();
      try {
        if (useFirestoreWrites && db) {
          await deleteDoc(doc(db, FIREBASE_COLLECTIONS.FB_GROUPS, id));
          markSaved();
          addToast({ title: 'Facebook Group removed', variant: 'info' });
          return;
        }
      } catch (err) {
        console.warn('[deleteFbGroup fallback]', err);
      }
      setFbGroups((prev) => {
        const next = prev.filter((g) => g.id !== id);
        persistLocalGroups(next);
        return next;
      });
      markSaved();
      addToast({ title: 'Facebook Group removed', variant: 'info' });
    },
    [guardWrite, markSaving, markSaved, addToast, persistLocalGroups, useFirestoreWrites]
  );

  const resetDemoData = useCallback(() => {
    const freshPosts = createInitialPosts();
    setPosts(freshPosts);
    setFbGroups(INITIAL_FB_GROUPS);
    setAiLogs([]);
    persistLocalPosts(freshPosts);
    persistLocalGroups(INITIAL_FB_GROUPS);
    persistLocalAiLogs([]);
    addToast({
      title: 'Dashboard Data Restored',
      description: 'Loaded 2026-12-31 Rounds 1 & 2 (8/16 slots) and full preserved history.',
      variant: 'success',
    });
  }, [addToast, persistLocalPosts, persistLocalGroups, persistLocalAiLogs]);

  const seedFirestoreDemoData = useCallback(async () => {
    if (!guardWrite()) return;
    if (!isFirebaseConfigured || !db) {
      resetDemoData();
      return;
    }
    markSaving();
    try {
      const batch = writeBatch(db);
      const samplePosts = createInitialPosts();
      for (const p of samplePosts) {
        const ref = doc(collection(db, FIREBASE_COLLECTIONS.POSTS));
        batch.set(ref, {
          date: p.date,
          round: p.round ?? 1,
          platform: p.platform,
          groupName: p.groupName || '',
          vehicle: p.vehicle,
          routeOrLocation: p.routeOrLocation,
          caption: p.caption,
          hashtags: p.hashtags,
          postUrl: p.postUrl,
          imageUrl: p.imageUrl || '',
          status: p.status,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const g of INITIAL_FB_GROUPS) {
        const ref = doc(collection(db, FIREBASE_COLLECTIONS.FB_GROUPS));
        batch.set(ref, {
          name: g.name,
          url: g.url,
          region: g.region,
          membersLabel: g.membersLabel,
          isActive: g.isActive,
          priority: g.priority,
          notes: g.notes || '',
        });
      }
      await batch.commit();
      setFirestoreError(null);
      markSaved();
      addToast({
        title: 'Firestore Synced Successfully',
        description: `Uploaded ${samplePosts.length} posts & ${INITIAL_FB_GROUPS.length} FB groups to ${firebaseProjectId}.`,
        variant: 'success',
      });
    } catch (err) {
      console.error('[seedFirestoreDemoData error]', err);
      const msg = err instanceof Error ? err.message : 'Failed to write to Firestore.';
      setFirestoreError(msg);
      setSyncState('error');
      addToast({
        title: 'Firestore Write Blocked',
        description: 'Open Firebase Console → Firestore → Rules and enable read/write.',
        variant: 'error',
      });
    }
  }, [guardWrite, resetDemoData, markSaving, markSaved, addToast]);

  const openCreateDrawer = useCallback(
    (prefill?: Partial<SocialPostInput>) => {
      if (!guardWrite()) return;
      setDrawerState({
        isOpen: true,
        mode: 'create',
        editingPost: null,
        prefill,
      });
    },
    [guardWrite]
  );

  const openEditDrawer = useCallback((post: SocialPost) => {
    setDrawerState({
      isOpen: true,
      mode: 'edit',
      editingPost: post,
      prefill: undefined,
    });
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const signInFirebase = useCallback(
    async (email: string, password: string) => {
      if (!auth) {
        addToast({
          title: 'Firebase Auth not configured',
          variant: 'warning',
        });
        return;
      }
      await signInWithEmailAndPassword(auth, email, password);
      addToast({ title: 'Signed in to Firebase', description: email, variant: 'success' });
    },
    [addToast]
  );

  const signOutFirebase = useCallback(async () => {
    if (!auth) return;
    await signOut(auth);
    addToast({ title: 'Signed out', variant: 'info' });
  }, [addToast]);

  const value = useMemo<DashboardContextValue>(
    () => ({
      posts,
      fbGroups,
      aiLogs,
      isLoading,
      firebaseConnected: isFirebaseConfigured && Boolean(db),
      firebaseProjectId,
      firestoreError,
      syncState,
      lastSavedAt,
      firebaseUser,
      signInFirebase,
      signOutFirebase,
      seedFirestoreDemoData,
      userRole,
      isReadOnly,
      setUserRole,
      theme,
      toggleTheme,
      setTheme,
      todayDate,
      timeUntilMidnight,
      selectedDate,
      setSelectedDate,
      globalSearch,
      setGlobalSearch,
      drawerState,
      openCreateDrawer,
      openEditDrawer,
      closeDrawer,
      addPost,
      addPostsBatch,
      logFullRound,
      updatePost,
      deletePost,
      addFbGroup,
      updateFbGroup,
      deleteFbGroup,
      resetDemoData,
      toasts,
      addToast,
      dismissToast,
    }),
    [
      posts,
      fbGroups,
      aiLogs,
      isLoading,
      firestoreError,
      syncState,
      lastSavedAt,
      firebaseUser,
      signInFirebase,
      signOutFirebase,
      seedFirestoreDemoData,
      userRole,
      isReadOnly,
      setUserRole,
      theme,
      toggleTheme,
      setTheme,
      todayDate,
      timeUntilMidnight,
      selectedDate,
      globalSearch,
      drawerState,
      openCreateDrawer,
      openEditDrawer,
      closeDrawer,
      addPost,
      addPostsBatch,
      logFullRound,
      updatePost,
      deletePost,
      addFbGroup,
      updateFbGroup,
      deleteFbGroup,
      resetDemoData,
      toasts,
      addToast,
      dismissToast,
    ]
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return ctx;
}
