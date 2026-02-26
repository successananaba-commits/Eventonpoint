'use client';

import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
    }
  }, [user, router]);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">EventOnPoint</h1>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome, {user?.firstName}!
          </h2>
          <p className="text-gray-600">
            Role: {user?.role} | Tier: {user?.tier}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full bg-primary text-white py-2 rounded hover:bg-primary/90">
                Create New Event
              </button>
              <button className="w-full bg-secondary text-white py-2 rounded hover:bg-secondary/90">
                View Events
              </button>
              <button className="w-full bg-gray-500 text-white py-2 rounded hover:bg-gray-600">
                Browse Vendors
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Your Profile</h3>
            <div className="space-y-2 text-gray-700">
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Name:</strong> {user?.firstName} {user?.lastName}</p>
              <p><strong>Account Type:</strong> {user?.role}</p>
              <p><strong>Current Tier:</strong> {user?.tier}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
