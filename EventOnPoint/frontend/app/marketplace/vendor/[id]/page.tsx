'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';

interface Vendor {
  _id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  tier: string[];
  rating: number;
  reviews: Array<{ rating: number; comment: string }>;
  description: string;
  portfolio: string[];
  priceRange: { min: number; max: number };
  responseTime: number;
  completionRate: number;
}

export default function VendorDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { authState } = useAuth();
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    fetchVendor();
    fetchEvents();
  }, [authState.isAuthenticated]);

  const fetchVendor = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/vendors/${params.id}`);
      setVendor(response.data.data);
    } catch (error) {
      console.error('Failed to fetch vendor:', error);
      router.push('/marketplace');
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await api.get('/events');
      setEvents(response.data.data);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    }
  };

  const handleBooking = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      await api.post('/bookings', {
        eventId: formData.get('eventId'),
        vendorId: params.id,
        bookedDate: formData.get('bookedDate'),
        cost: formData.get('cost'),
        notes: formData.get('notes'),
      });
      
      alert('Booking request sent!');
      setShowBookingForm(false);
      router.push('/bookings');
    } catch (error) {
      console.error('Failed to create booking:', error);
      alert('Failed to create booking');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading vendor details...</p>
      </div>
    );
  }

  if (!vendor) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-gray-600">Vendor not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => router.back()}
        className="text-blue-600 hover:text-blue-700 mb-6"
      >
        ← Back to Marketplace
      </button>

      {/* Vendor Header */}
      <div className="bg-white rounded-lg shadow p-8 mb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{vendor.name}</h1>
            <p className="text-gray-600 mb-4">{vendor.category}</p>
            <div className="flex gap-4 text-sm">
              <span>Email: {vendor.email}</span>
              <span>Phone: {vendor.phone}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-yellow-500 mb-2">
              {'⭐'.repeat(Math.round(vendor.rating))}
            </div>
            <p className="text-gray-600 mb-2">Rating: {vendor.rating.toFixed(1)}</p>
            <p className="text-gray-600">Completion: {vendor.completionRate}%</p>
          </div>
        </div>

        {/* Availability and Response */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded">
            <p className="text-sm text-gray-600">Response Time</p>
            <p className="text-lg font-semibold">{vendor.responseTime} hours</p>
          </div>
          <div className="bg-green-50 p-4 rounded">
            <p className="text-sm text-gray-600">Price Range</p>
            <p className="text-lg font-semibold">
              ₦{vendor.priceRange.min.toLocaleString()} - ₦{vendor.priceRange.max.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Tiers */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Available Tiers</h3>
          <div className="flex gap-2 flex-wrap">
            {vendor.tier.map((t) => (
              <span key={t} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">About</h3>
          <p className="text-gray-700">{vendor.description}</p>
        </div>

        {/* Action Button */}
        <button
          onClick={() => setShowBookingForm(!showBookingForm)}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          {showBookingForm ? 'Cancel' : 'Request Booking'}
        </button>
      </div>

      {/* Booking Form */}
      {showBookingForm && (
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Request Booking</h2>
          <form onSubmit={handleBooking} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Event</label>
              <select
                name="eventId"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose an event...</option>
                {events.map((event) => (
                  <option key={event._id} value={event._id}>
                    {event.title} ({new Date(event.date).toLocaleDateString()})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Booking Date</label>
              <input
                type="datetime-local"
                name="bookedDate"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Cost</label>
              <input
                type="number"
                name="cost"
                step="0.01"
                min="0"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                name="notes"
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Send Booking Request
            </button>
          </form>
        </div>
      )}

      {/* Reviews Section */}
      {vendor.reviews && vendor.reviews.length > 0 && (
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          <div className="space-y-4">
            {vendor.reviews.map((review, index) => (
              <div key={index} className="border-b pb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-yellow-500">{'⭐'.repeat(review.rating)}</span>
                  <span className="text-sm text-gray-500">Rating: {review.rating}/5</span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
