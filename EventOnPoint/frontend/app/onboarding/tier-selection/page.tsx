'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api';
import { TIER_INFO } from '@/../../shared/constants';

export default function TierSelection() {
  const router = useRouter();
  const [selectedTier, setSelectedTier] = useState<'Bronze' | 'Silver' | 'Gold'>('Bronze');
  const [loading, setLoading] = useState(false);

  const handleTierSelect = async (tier: 'Bronze' | 'Silver' | 'Gold') => {
    setSelectedTier(tier);
    setLoading(true);

    try {
      await apiClient.patch('/users/tier', { tier });
      router.push('/onboarding/event-details');
    } catch (error) {
      console.error('Error updating tier:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Tier</h1>
          <p className="text-lg text-gray-600">Select the tier that best fits your event needs</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(TIER_INFO).map(([tier, info]) => (
            <div
              key={tier}
              className={`bg-white rounded-lg shadow-lg p-6 cursor-pointer transition-transform hover:scale-105 ${
                selectedTier === tier ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => handleTierSelect(tier as 'Bronze' | 'Silver' | 'Gold')}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{tier}</h2>
              <p className="text-gray-600 mb-4">{info.description}</p>

              <div className="space-y-2 mb-6">
                <p className="text-sm">👥 Up to {info.maxGuests} guests</p>
                <p className="text-sm">💰 Budget: ₦{info.maxBudget.toLocaleString()}</p>
                <p className="text-sm">🤝 {info.vendorLimit} vendor access</p>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-2 text-gray-900">Features:</h3>
                <ul className="text-sm space-y-1 text-gray-700">
                  {info.features.slice(0, 3).map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))}
                </ul>
              </div>

              <button
                className={`w-full mt-6 py-2 rounded font-semibold transition-colors ${
                  selectedTier === tier
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
                disabled={loading}
              >
                {selectedTier === tier ? (loading ? 'Selecting...' : 'Selected') : 'Select'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
