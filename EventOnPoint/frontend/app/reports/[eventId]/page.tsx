'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';

interface Report {
  _id: string;
  eventId: string;
  eventTitle: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  budgetSummary: {
    planned: number;
    actual: number;
    variance: number;
    percentageUsed: number;
  };
  vendorPerformance: Array<{
    vendorName: string;
    category: string;
    cost: number;
    rating: number;
    review: string;
  }>;
  timeline: {
    plannedDate: string;
    actualDate: string;
    daysBefore: number;
  };
  feedback?: {
    overallRating: number;
    recommendation: string;
    suggestions: string;
  };
  loyaltyPoints: number;
  status: string;
}

export default function ReportDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { authState } = useAuth();
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [recommendation, setRecommendation] = useState('');
  const [suggestions, setSuggestions] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    fetchReport();
  }, [authState.isAuthenticated]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/reports/events/${params.eventId}`);
      setReport(response.data.data);
    } catch (error) {
      console.error('Failed to fetch report:', error);
      router.push('/reports');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await api.post(`/reports/${params.eventId}/feedback`, {
        overallRating: rating,
        recommendation,
        suggestions,
      });
      alert('Thank you for your feedback!');
      setShowFeedbackForm(false);
      fetchReport();
    } catch (error) {
      console.error('Failed to submit feedback:', error);
      alert('Failed to submit feedback');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading report...</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-gray-600">Report not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => router.back()}
        className="text-blue-600 hover:text-blue-700 mb-6"
      >
        ← Back to Reports
      </button>

      {/* Header */}
      <div className="bg-white rounded-lg shadow p-8 mb-8">
        <h1 className="text-3xl font-bold mb-2">{report.eventTitle}</h1>
        <div className="flex gap-4 mb-6">
          <span className="text-gray-600">{report.eventType}</span>
          <span className="text-gray-600">
            {new Date(report.eventDate).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
          <span className="text-gray-600">{report.guestCount} Guests</span>
        </div>

        {/* Budget Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-2">Planned Budget</p>
            <p className="text-2xl font-bold">₦{report.budgetSummary.planned.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Actual Spent</p>
            <p className="text-2xl font-bold text-green-600">
              ₦{report.budgetSummary.actual.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Variance</p>
            <p
              className={`text-2xl font-bold ${
                report.budgetSummary.variance > 0 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              ₦{report.budgetSummary.variance.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Budget Usage</p>
            <p className="text-2xl font-bold">{report.budgetSummary.percentageUsed.toFixed(1)}%</p>
          </div>
        </div>
      </div>

      {/* Vendor Performance */}
      <div className="bg-white rounded-lg shadow p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">Vendor Performance</h2>
        {report.vendorPerformance.length === 0 ? (
          <p className="text-gray-600">No vendor data available</p>
        ) : (
          <div className="space-y-4">
            {report.vendorPerformance.map((vendor, index) => (
              <div key={index} className="border-l-4 border-blue-600 pl-4 py-2">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">{vendor.vendorName}</p>
                    <p className="text-sm text-gray-600">{vendor.category}</p>
                  </div>
                  <span className="text-yellow-500">{'⭐'.repeat(Math.round(vendor.rating))}</span>
                </div>
                <p className="text-sm">Cost: ₦{vendor.cost.toLocaleString()}</p>
                {vendor.review && <p className="text-sm text-gray-700 mt-1">"{vendor.review}"</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-lg shadow p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">Event Timeline</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Planned Date</p>
            <p className="font-semibold">
              {new Date(report.timeline.plannedDate).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Actual Date</p>
            <p className="font-semibold">
              {new Date(report.timeline.actualDate).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Loyalty Points */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow p-8 mb-8">
        <p className="text-lg opacity-90">Loyalty Points Earned</p>
        <p className="text-4xl font-bold mt-2">{report.loyaltyPoints}</p>
      </div>

      {/* Feedback Section */}
      {!report.feedback || report.status !== 'submitted' ? (
        <div className="bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Share Your Feedback</h2>
          <p className="text-gray-600 mb-6">
            Help us improve by sharing your experience with this event.
          </p>
          {!showFeedbackForm ? (
            <button
              onClick={() => setShowFeedbackForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Write Feedback
            </button>
          ) : (
            <form onSubmit={handleSubmitFeedback} className="space-y-4">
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
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Would you recommend this event service?
                </label>
                <select
                  value={recommendation}
                  onChange={(e) => setRecommendation(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select...</option>
                  <option value="highly_recommend">Highly Recommend</option>
                  <option value="recommend">Recommend</option>
                  <option value="neutral">Neutral</option>
                  <option value="would_not_recommend">Would Not Recommend</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Suggestions for improvement
                </label>
                <textarea
                  value={suggestions}
                  onChange={(e) => setSuggestions(e.target.value)}
                  placeholder="What could we do better?"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit Feedback'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowFeedbackForm(false)}
                  className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      ) : (
        <div className="bg-green-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Your Feedback</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Rating</p>
              <span className="text-2xl">{'⭐'.repeat(report.feedback.overallRating)}</span>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Recommendation</p>
              <p className="capitalize">{report.feedback.recommendation.replace(/_/g, ' ')}</p>
            </div>
            {report.feedback.suggestions && (
              <div>
                <p className="text-sm text-gray-600 mb-1">Suggestions</p>
                <p>{report.feedback.suggestions}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
