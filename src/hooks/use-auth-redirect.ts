'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';

export function useAuthRedirect() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, role, loading } = useAuthStore();

  useEffect(() => {
    if (loading) return;

    if (user && role) {
      if (pathname === '/login' || pathname === '/') {
         router.replace(`/${role}`);
      }
    } else if (!user && pathname !== '/login') {
      router.replace('/login');
    }
  }, [user, role, loading, router, pathname]);
}
