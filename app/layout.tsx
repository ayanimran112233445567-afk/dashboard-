import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { DashboardProvider } from '@/context/DashboardContext';
import { AppShell } from '@/components/layout/AppShell';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Citywide Travels | Social Media Operations & Posting Dashboard',
  description:
    'Corporate social media operations, daily posting hub, AI quick-log auto-save, fleet content tracker, and executive reporting for Citywide Travels (Manchester Airport & UK Transfers).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} light`}>
      <body className="font-sans bg-[#F4F6F9] text-[#0F172A] antialiased selection:bg-[#1D4ED8]/15 selection:text-[#0F172A]">
        <DashboardProvider>
          <AppShell>{children}</AppShell>
        </DashboardProvider>
      </body>
    </html>
  );
}
