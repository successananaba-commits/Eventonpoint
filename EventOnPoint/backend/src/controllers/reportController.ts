import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { ReportModel } from '../models/Report';
import { EventModel } from '../models/Event';
import { BookingModel } from '../models/Booking';
import { successResponse, ApiError } from '../utils/response';

export const generateReport = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { eventId } = req.body;

    const event = await EventModel.findById(eventId);
    if (!event || event.userId !== userId) {
      throw new ApiError(403, 'Not authorized to generate report for this event');
    }

    const bookings = await BookingModel.find({ eventId, userId });

    let totalActual = 0;
    let totalPlanned = event.budget;
    const vendorPerformances = bookings.map(booking => {
      totalActual += booking.cost;
      return {
        vendorId: booking.vendorId,
        rating: booking.rating?.score || 0,
        review: booking.rating?.review,
        cost: booking.cost,
        completed: booking.status === 'completed',
      };
    });

    const report = new ReportModel({
      eventId,
      userId,
      eventTitle: event.title,
      eventType: event.eventType,
      eventDate: event.date,
      guestCount: event.guestCount,
      budgetSummary: {
        planned: totalPlanned,
        actual: totalActual,
        variance: totalPlanned - totalActual,
        percentageUsed: (totalActual / totalPlanned) * 100,
      },
      vendorPerformance: vendorPerformances,
      timeline: {
        plannedStart: event.date,
        actualStart: event.date,
      },
      status: 'draft',
    });

    await report.save();

    res.status(201).json(
      successResponse(report.toObject(), 'Report generated successfully')
    );
  } catch (error) {
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Error generating report',
      });
    }
  }
};

export const getReport = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { eventId } = req.params;
    const userId = req.userId;

    const report = await ReportModel.findOne({ eventId, userId });

    if (!report) {
      throw new ApiError(404, 'Report not found');
    }

    res.json(
      successResponse(report.toObject(), 'Report retrieved successfully')
    );
  } catch (error) {
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Error retrieving report',
      });
    }
  }
};

export const submitFeedback = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { eventId } = req.params;
    const { overallRating, wouldRecommend, suggestions, highlights } = req.body;
    const userId = req.userId;

    const report = await ReportModel.findOneAndUpdate(
      { eventId, userId },
      {
        feedback: {
          overallRating,
          wouldRecommend,
          suggestions,
          highlights,
        },
        status: 'submitted',
      },
      { new: true }
    );

    if (!report) {
      throw new ApiError(404, 'Report not found');
    }

    res.json(
      successResponse(report.toObject(), 'Feedback submitted successfully')
    );
  } catch (error) {
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Error submitting feedback',
      });
    }
  }
};

export const getReports = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { skip = 0, limit = 10 } = req.query;

    const reports = await ReportModel.find({ userId })
      .skip(Number(skip))
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await ReportModel.countDocuments({ userId });

    res.json(
      successResponse(
        {
          reports: reports.map(r => r.toObject()),
          total,
          page: Math.ceil(Number(skip) / Number(limit)) + 1,
        },
        'Reports retrieved successfully'
      )
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving reports',
    });
  }
};

export const getLoyaltyPoints = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;

    const reports = await ReportModel.find({ userId });

    const totalPoints = reports.reduce((sum, report) => {
      return sum + (report.loyaltyPoints?.earned || 0);
    }, 0);

    const pointsByCategory: Record<string, number> = {};
    reports.forEach(report => {
      const category = report.loyaltyPoints?.category || 'general';
      pointsByCategory[category] = (pointsByCategory[category] || 0) + report.loyaltyPoints?.earned || 0;
    });

    res.json(
      successResponse(
        {
          totalPoints,
          pointsByCategory,
          reportsCount: reports.length,
        },
        'Loyalty points retrieved successfully'
      )
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving loyalty points',
    });
  }
};
