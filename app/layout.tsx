import type { ReactNode } from 'react';
import './globals.css';
import AppShell from '@/components/AppShell';

export const metadata = {
  title: 'SmartFlix',
  description: 'AI-powered movie discovery',
  icons: {
    icon: '/icons/smartai_icon.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen" suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
