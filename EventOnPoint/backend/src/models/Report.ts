import mongoose from 'mongoose';
import { Report } from '../../shared/types';

interface IReport extends Omit<Report, 'id'> {
  _id: string;
}

const reportSchema = new mongoose.Schema<IReport>(
  {
    eventId: {
      type: String,
      required: true,
      unique: true,
    },
    userId: {
      type: String,
      required: true,
    },
    eventTitle: String,
    eventType: String,
    eventDate: Date,
    guestCount: Number,
    budgetSummary: {
      planned: Number,
      actual: Number,
      variance: Number,
      percentageUsed: Number,
    },
    vendorPerformance: [
      {
        vendorId: String,
        vendorName: String,
        category: String,
        rating: Number,
        review: String,
        cost: Number,
        completed: Boolean,
      },
    ],
    timeline: {
      plannedStart: Date,
      plannedEnd: Date,
      actualStart: Date,
      actualEnd: Date,
      onTimePercentage: Number,
    },
    feedback: {
      overallRating: Number,
      wouldRecommend: Boolean,
      suggestions: String,
      highlights: String,
    },
    loyaltyPoints: {
      earned: Number,
      category: String,
    },
    attendanceStats: {
      expectedGuests: Number,
      actualGuests: Number,
      attendanceRate: Number,
    },
    status: {
      type: String,
      enum: ['draft', 'submitted', 'completed'],
      default: 'draft',
    },
  },
  {
    timestamps: true,
  }
);

export const ReportModel = mongoose.model<IReport>('Report', reportSchema);
