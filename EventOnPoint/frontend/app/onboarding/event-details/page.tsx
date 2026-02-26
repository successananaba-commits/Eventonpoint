'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api';
import { EVENT_TYPES } from '@/../../shared/constants';

export default function EventDetails() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    eventType: 'Wedding',
    date: '',
    location: '',
    guestCount: '',
    budget: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const eventData = {
        ...formData,
        guestCount: parseInt(formData.guestCount),
        budget: parseFloat(formData.budget),
      };

      await apiClient.post('/events', eventData);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error creating event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Event Details</h1>

          {error && (
            <div className="bg-red-50 text-red-700 p-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Event Title</label>
              <input
                type="text"
                name="title"
                placeholder="e.g., John & Sarah's Wedding"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Event Type</label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full"
                >
                  {EVENT_TYPES.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Event Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Location</label>
              <input
                type="text"
                name="location"
                placeholder="Event location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Guest Count</label>
                <input
                  type="number"
                  name="guestCount"
                  placeholder="Number of guests"
                  value={formData.guestCount}
                  onChange={handleChange}
                  min="1"
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Budget (₦)</label>
                <input
                  type="number"
                  name="budget"
                  placeholder="Budget in Naira"
                  value={formData.budget}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Description</label>
              <textarea
                name="description"
                placeholder="Tell us more about your event"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-3 rounded font-semibold hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? 'Creating event...' : 'Create Event'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
