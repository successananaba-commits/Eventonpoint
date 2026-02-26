'use client';

import React, { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';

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
  status: string;
  createdAt: string;
}

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);
  const { authState } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    fetchReports();
    fetchLoyaltyPoints();
  }, [authState.isAuthenticated]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const response = await api.get('/reports');
      setReports(response.data.data);
    } catch (error) {
      console.error('Failed to fetch reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLoyaltyPoints = async () => {
    try {
      const response = await api.get('/reports/loyalty/points');
      setLoyaltyPoints(response.data.data);
    } catch (error) {
      console.error('Failed to fetch loyalty points:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Event Reports</h1>

      {/* Loyalty Points Card */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow p-8 mb-8">
        <p className="text-lg opacity-90 mb-2">Your Loyalty Points</p>
        <p className="text-4xl font-bold">{loyaltyPoints} points</p>
        <p className="text-sm mt-2 opacity-75">Earn points with every event completion</p>
      </div>

      {/* Reports List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading reports...</p>
        </div>
      ) : reports.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-600">No reports yet. Complete an event to generate a report.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
            <div
              key={report._id}
              onClick={() => router.push(`/reports/${report.eventId}`)}
              className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1">{report.eventTitle}</h3>
                  <p className="text-sm text-gray-600">
                    {new Date(report.eventDate).toLocaleDateString()} • {report.eventType}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    report.status === 'submitted'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {report.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Guests</p>
                  <p className="font-semibold">{report.guestCount}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Budget Planned</p>
                  <p className="font-semibold">₦{report.budgetSummary.planned.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Actual Spent</p>
                  <p className="font-semibold text-green-600">
                    ₦{report.budgetSummary.actual.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Budget Usage</p>
                  <p className="font-semibold">
                    {report.budgetSummary.percentageUsed.toFixed(1)}%
                  </p>
                </div>
              </div>

              {/* Budget Variance */}
              <div className="mb-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      report.budgetSummary.variance > 0 ? 'bg-green-500' : 'bg-red-500'
                    }`}
                    style={{
                      width: `${Math.min(
                        report.budgetSummary.percentageUsed,
                        100
                      )}%`,
                    }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  Variance:{' '}
                  <span
                    className={
                      report.budgetSummary.variance > 0
                        ? 'text-green-600 font-semibold'
                        : 'text-red-600 font-semibold'
                    }
                  >
                    ₦{report.budgetSummary.variance.toLocaleString()}
                  </span>
                </p>
              </div>

              <button className="text-blue-600 hover:text-blue-700 font-medium">
                View Full Report →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
