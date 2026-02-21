'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';

type Role = 'neophyte' | 'catalyst' | 'symbiote' | 'apex' | 'nexus';

export function useAuthGuard(requiredRole?: Role) {
  const router = useRouter();
  const { user, role, loading } = useAuthStore();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace('/login');
      return;
    }

    if (requiredRole && role !== requiredRole) {
      // For a robust system, you might redirect to an "access denied" page.
      // For now, we redirect to their correct dashboard.
      if (role) {
        router.replace(`/${role}`);
      } else {
        router.replace('/'); // Fallback
      }
    }
  }, [user, role, loading, requiredRole, router]);

  // Return loading state so the component can show a spinner
  return { loading: loading || (requiredRole && role !== requiredRole) };
}
