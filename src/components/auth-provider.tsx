'use client';

import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuthStore } from '@/stores/auth-store';
import { useRouter } from 'next/navigation';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setRole, setLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        try {
          const idTokenResult = await user.getIdTokenResult();
          // Roles: neophyte, catalyst, symbiote, apex, nexus
          const userRole = (idTokenResult.claims.role as string) || 'neophyte';
          setRole(userRole);
        } catch (error) {
          console.error('Error getting user role:', error);
          setRole('neophyte'); // Default role on error
        }
      } else {
        setRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setRole, setLoading, router]);

  return <>{children}</>;
}
