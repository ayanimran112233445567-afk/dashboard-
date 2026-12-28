'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  Copy,
  Database,
  Download,
  FileJson,
  Lock,
  LogIn,
  LogOut,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import { exportPostsToCsv } from '@/lib/export-utils';
import { UserRole } from '@/types/dashboard';

const ENV_TEMPLATE = `NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id`;

export function SettingsPanel() {
  const {
    posts,
    fbGroups,
    firebaseConnected,
    firebaseProjectId,
    firestoreError,
    firebaseUser,
    signInFirebase,
    signOutFirebase,
    seedFirestoreDemoData,
    userRole,
    setUserRole,
    theme,
    setTheme,
    lastSavedAt,
    resetDemoData,
    addToast,
  } = useDashboard();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const handleExportCsv = () => {
    exportPostsToCsv(
      posts,
      `citywide-travels-full-export-${new Date().toISOString().slice(0, 10)}.csv`
    );
    addToast({
      title: 'Excel-Compatible CSV Downloaded',
      description: `Exported all ${posts.length} posts with UTF-8 BOM formatting.`,
      variant: 'success',
    });
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      company: 'Citywide Travels',
      posts,
      fbGroups,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `citywide-travels-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addToast({
      title: 'JSON Backup Exported',
      description: `${posts.length} posts and ${fbGroups.length} FB groups archived.`,
      variant: 'success',
    });
  };

  const handleCopyEnv = async () => {
    try {
      await navigator.clipboard.writeText(ENV_TEMPLATE);
      addToast({
        title: '.env.local template copied',
        description: 'Paste into .env.local and restart Next.js to activate live Cloud Firestore.',
        variant: 'info',
      });
    } catch {
      // ignore
    }
  };

  const handleFirebaseLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      await signInFirebase(email, password);
      setEmail('');
      setPassword('');
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Sign-in failed. Verify your Firebase Auth user.'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="inline-flex items-center rounded-md bg-slate-200/80 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-700">
          System Settings
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
          Firebase Cloud Sync, Roles &amp; Data Exports
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Monitor Cloud Firestore connectivity, switch operator access roles, and export CSV/Excel reports.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Firebase Status & Auth */}
        <div className="lg:col-span-7 space-y-6">
          {/* Firebase Connection Card */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    firebaseConnected
                      ? 'bg-[#10B981]/12 text-[#10B981]'
                      : 'bg-[#F59E0B]/15 text-[#F59E0B]'
                  }`}
                >
                  <Database className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">
                    Firebase Cloud Firestore Status
                  </h2>
                  <p className="text-xs text-slate-500">
                    Real-time <code className="rounded bg-slate-100 px-1 py-0.5 text-[11px]">onSnapshot</code> sync &amp; debounced auto-save
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                  firebaseConnected
                    ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#047857]'
                    : 'border-[#F59E0B]/40 bg-[#F59E0B]/12 text-[#B45309]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    firebaseConnected ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                  }`}
                />
                {firebaseConnected ? 'Connected (Live Cloud)' : 'Local Demo Fallback'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs">
              <div>
                <div className="text-slate-400 font-medium">Firebase Project ID</div>
                <div className="mt-0.5 font-bold text-[#0F172A]">
                  {firebaseProjectId || 'Not configured'}
                </div>
              </div>
              <div>
                <div className="text-slate-400 font-medium">Collections</div>
                <div className="mt-0.5 font-bold text-[#0F172A]">posts, fb_groups</div>
              </div>
              <div>
                <div className="text-slate-400 font-medium">Last Synced</div>
                <div className="mt-0.5 font-bold text-[#047857] inline-flex items-center gap-1">
                  <Cloud className="h-3.5 w-3.5 text-[#10B981]" /> {lastSavedAt}
                </div>
              </div>
            </div>

            {firestoreError && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs text-red-800 space-y-1">
                <div className="font-bold">Firestore Permission / Connection Notice</div>
                <p>{firestoreError}</p>
                <p className="text-[11px] text-red-700">
                  Ensure Cloud Firestore is created in Firebase Console ({firebaseProjectId}) and Security Rules allow read/write access for your operators.
                </p>
              </div>
            )}

            {!firebaseConnected && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0F172A]">
                    Connect Live Firebase (.env.local)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEnv}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy Template
                  </button>
                </div>
                <pre className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-[11px] font-mono text-slate-700 overflow-x-auto">
                  {ENV_TEMPLATE}
                </pre>
                <p className="text-[11px] text-slate-500">
                  Without environment variables, all posts and FB groups automatically persist in browser storage so the dashboard works out-of-the-box.
                </p>
              </div>
            )}
          </div>

          {/* Firebase Auth Card */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  Firebase Authentication
                </h2>
                <p className="text-xs text-slate-500">
                  Authenticate operators with Firebase Email/Password when cloud project is connected.
                </p>
              </div>
              {firebaseUser && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/12 px-2.5 py-1 text-xs font-bold text-[#047857]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Signed In
                </span>
              )}
            </div>

            {firebaseUser ? (
              <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
                <div className="text-xs">
                  <div className="font-bold text-[#0F172A]">{firebaseUser.email}</div>
                  <div className="text-slate-500">UID: {firebaseUser.uid}</div>
                </div>
                <button
                  type="button"
                  onClick={signOutFirebase}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </button>
              </div>
            ) : (
              <form onSubmit={handleFirebaseLogin} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ops@citywidetravels.co.uk"
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={authLoading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-50 cursor-pointer"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  {authLoading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            )}
            {authError && <p className="text-xs font-medium text-red-600">{authError}</p>}
          </div>
        </div>

        {/* Right Column: Appearance, User Role Switcher & Exports */}
        <div className="lg:col-span-5 space-y-6">
          {/* Appearance (Light / Dark Mode) */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xs space-y-3.5">
            <div>
              <h2 className="text-base font-bold text-[#0F172A]">Appearance Theme</h2>
              <p className="text-xs text-slate-500">
                Switch between clean corporate Light Mode and Dark Mode anytime.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold cursor-pointer transition-all ${
                  theme === 'light'
                    ? 'border-[#1D4ED8] bg-[#1D4ED8]/8 text-[#1D4ED8] ring-1 ring-[#1D4ED8]/20'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-600'
                }`}
              >
                <Sun className="h-4 w-4 text-amber-500" />
                Light Mode
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold cursor-pointer transition-all ${
                  theme === 'dark'
                    ? 'border-[#1D4ED8] bg-[#1D4ED8]/15 text-[#1D4ED8] ring-1 ring-[#1D4ED8]/25'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-600'
                }`}
              >
                <Moon className="h-4 w-4 text-indigo-400" />
                Dark Mode
              </button>
            </div>
          </div>

          {/* User Role Settings */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xs space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#0F172A]">User Role &amp; Permissions</h2>
              <p className="text-xs text-slate-500">
                Toggle between full Admin write access and Read-Only Viewer mode for executive review.
              </p>
            </div>

            <div className="space-y-2.5">
              {(
                [
                  {
                    role: 'Admin' as UserRole,
                    title: 'Admin (Full Operations Access)',
                    desc: 'Create, edit, auto-save, toggle status, manage FB groups & run AI Quick-Log.',
                    icon: <ShieldCheck className="h-5 w-5 text-[#10B981]" />,
                  },
                  {
                    role: 'Read-Only Viewer' as UserRole,
                    title: 'Read-Only Viewer (Executive / Audit)',
                    desc: 'View dashboards, copy Boss Reports, and export CSV without modifying records.',
                    icon: <Lock className="h-5 w-5 text-[#F59E0B]" />,
                  },
                ] as const
              ).map((item) => {
                const selected = userRole === item.role;
                return (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => setUserRole(item.role)}
                    className={`w-full flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/5 ring-1 ring-[#1D4ED8]/20'
                        : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">{item.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0F172A]">{item.title}</span>
                        {selected && (
                          <span className="rounded-full bg-[#1D4ED8] px-2 py-0.5 text-[10px] font-bold text-white">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500 leading-snug">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Export to CSV / Excel & Demo Data Controls */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xs space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#0F172A]">
                Data Export &amp; Maintenance
              </h2>
              <p className="text-xs text-slate-500">
                Download operational logs for Microsoft Excel, Google Sheets, or executive archiving.
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleExportCsv}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#10B981] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#059669] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Export All Posts to CSV / Excel ({posts.length} rows)
              </button>

              <button
                type="button"
                onClick={handleExportJson}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
              >
                <FileJson className="h-4 w-4 text-[#1D4ED8]" />
                Download Full JSON Backup
              </button>

              {firebaseConnected ? (
                <button
                  type="button"
                  onClick={() => void seedFirestoreDemoData()}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#1D4ED8]/30 bg-[#1D4ED8]/5 px-4 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#1D4ED8]/10 cursor-pointer"
                >
                  <Database className="h-3.5 w-3.5" />
                  Seed Starter Citywide Travels Data to Firestore
                </button>
              ) : (
                <button
                  type="button"
                  onClick={resetDemoData}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restore Default Citywide Travels Demo Data
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
