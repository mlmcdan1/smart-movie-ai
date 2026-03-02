'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { AuthProvider, useAuth } from '@/context/AuthContext';

function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isWelcomePage = pathname === '/welcome';
  const router = useRouter();
  const { user, loading } = useAuth();
  const publicRoutes = ['/welcome', '/login', '/signup', '/verify'];
  const isPublicRoute = publicRoutes.some((route) => pathname === route);

  useEffect(() => {
    if (!loading && !user && !isPublicRoute) {
      router.replace('/welcome');
    }
  }, [loading, user, isPublicRoute, router]);

  const shouldShowNavbar = !isWelcomePage && user;
  const shouldBlockContent = !isPublicRoute && !user;

  return (
    <div className={`relative min-h-screen ${isWelcomePage ? 'bg-transparent' : 'bg-black'} text-white`}>
      {!isWelcomePage && (
        <>
          <div className="pointer-events-none fixed inset-0 -z-20 bg-gradient-to-b from-[#03040a] via-[#05060f] to-[#080611]" />
          <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_55%)]" />
        </>
      )}
      <div className="relative z-10 flex min-h-screen flex-col">
        {shouldShowNavbar && <Navbar />}
        <main className="flex-1 overflow-x-hidden">
          {shouldBlockContent ? (
            <div className="flex min-h-[60vh] items-center justify-center">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-white/70">
                Loading session
              </div>
            </div>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <Shell>{children}</Shell>
    </AuthProvider>
  );
}
