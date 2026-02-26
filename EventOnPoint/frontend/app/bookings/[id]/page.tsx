'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';

interface Booking {
  _id: string;
  eventId: string;
  vendorId: { _id: string; name: string };
  userId: string;
  status: string;
  bookedDate: string;
  cost: number;
  notes: string;
  paymentStatus: string;
  milestones: Array<{
    percentage: number;
    amount: number;
    status: string;
    dueDate: string;
  }>;
  rating?: { score: number; review: string };
}

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { authState } = useAuth();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [showRatingForm, setShowRatingForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    fetchBooking();
  }, [authState.isAuthenticated]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/bookings/${params.id}`);
      setBooking(response.data.data);
    } catch (error) {
      console.error('Failed to fetch booking:', error);
      router.push('/bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleRateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setUpdating(true);
      await api.post(`/bookings/${params.id}/rate`, {
        score: rating,
        review,
      });
      alert('Thank you for your rating!');
      setShowRatingForm(false);
      fetchBooking();
    } catch (error) {
      console.error('Failed to submit rating:', error);
      alert('Failed to submit rating');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading booking...</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-gray-600">Booking not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => router.back()}
        className="text-blue-600 hover:text-blue-700 mb-6"
      >
        ← Back to Bookings
      </button>

      {/* Header */}
      <div className="bg-white rounded-lg shadow p-8 mb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{booking.vendorId.name}</h1>
            <p className="text-gray-600">Booking #{booking._id}</p>
          </div>
          <div className="text-right">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-blue-100 text-blue-800">
              {booking.status}
            </span>
          </div>
        </div>

        {/* Booking Details */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          <div>
            <p className="text-sm text-gray-600 mb-1">Booked Date</p>
            <p className="text-lg font-semibold">
              {new Date(booking.bookedDate).toLocaleDateString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Cost</p>
            <p className="text-lg font-semibold">₦{booking.cost.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Payment Status</p>
            <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              {booking.paymentStatus}
            </span>
          </div>
        </div>

        {booking.notes && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">Notes</p>
            <p className="text-gray-700 bg-gray-50 p-4 rounded">{booking.notes}</p>
          </div>
        )}
      </div>

      {/* Milestones */}
      {booking.milestones && booking.milestones.length > 0 && (
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Payment Milestones</h2>
          <div className="space-y-4">
            {booking.milestones.map((milestone, index) => (
              <div key={index} className="border-l-4 border-blue-600 pl-4 py-2">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">Milestone {index + 1}</p>
                    <p className="text-sm text-gray-600">{milestone.percentage}% of total</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      milestone.status === 'paid'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {milestone.status}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Amount: ₦{milestone.amount.toLocaleString()}</span>
                  <span>Due: {new Date(milestone.dueDate).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Vendor Information */}
      <div className="bg-white rounded-lg shadow p-8 mb-8">
        <h2 className="text-2xl font-bold mb-4">Vendor Information</h2>
        <p className="text-gray-700">
          Contact {booking.vendorId.name} to discuss any details or custom arrangements.
        </p>
      </div>

      {/* Rating Section */}
      {booking.status === 'completed' && !booking.rating && (
        <div className="bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Rate This Vendor</h2>
          <p className="text-gray-600 mb-6">
            Share your experience with {booking.vendorId.name} to help other customers.
          </p>
          {!showRatingForm ? (
            <button
              onClick={() => setShowRatingForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Write a Review
            </button>
          ) : (
            <form onSubmit={handleRateBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`text-3xl transition ${
                        star <= rating ? 'text-yellow-500' : 'text-gray-300'
                      }`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-2">{rating} out of 5</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                <textarea
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Share your experience..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={updating}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {updating ? 'Submitting...' : 'Submit Rating'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowRatingForm(false)}
                  className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {booking.rating && (
        <div className="bg-green-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Your Rating</h2>
          <div className="flex gap-2 mb-3">
            {[...Array(booking.rating.score)].map((_, i) => (
              <span key={i} className="text-2xl text-yellow-500">
                ⭐
              </span>
            ))}
          </div>
          <p className="text-gray-700">{booking.rating.review}</p>
        </div>
      )}
    </div>
  );
}
