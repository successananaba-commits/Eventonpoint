'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { useEffect } from 'react';

export default function Home() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // Check onboarding completion
        if (!user.profileComplete) {
          router.push('/onboarding');
        } else {
          router.push('/dashboard');
        }
      } else {
        router.push('/auth/login');
      }
    }
  }, [user, loading, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary to-secondary">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">EventOnPoint</h1>
        <p className="text-white/80 text-lg">Loading...</p>
      </div>
    </div>
  );
}
