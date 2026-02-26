import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { BookingModel } from '../models/Booking';
import { ApiError, successResponse } from '../utils/response';

export const createBooking = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { eventId, vendorId, bookedDate, cost, notes } = req.body;

    const booking = new BookingModel({
      eventId,
      vendorId,
      userId,
      bookedDate,
      cost,
      notes,
      status: 'pending',
    });

    await booking.save();

    res.status(201).json(
      successResponse(booking.toObject(), 'Booking created successfully')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating booking',
    });
  }
};

export const getBookings = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { eventId, status, skip = 0, limit = 10 } = req.query;

    const query: any = { userId };
    if (eventId) query.eventId = eventId;
    if (status) query.status = status;

    const bookings = await BookingModel.find(query)
      .skip(Number(skip))
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await BookingModel.countDocuments(query);

    res.json(
      successResponse(
        {
          bookings: bookings.map(b => b.toObject()),
          total,
          page: Math.ceil(Number(skip) / Number(limit)) + 1,
        },
        'Bookings retrieved successfully'
      )
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving bookings',
    });
  }
};

export const getBooking = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const booking = await BookingModel.findById(id);

    if (!booking) {
      throw new ApiError(404, 'Booking not found');
    }

    if (booking.userId !== userId) {
      throw new ApiError(403, 'Not authorized to view this booking');
    }

    res.json(
      successResponse(booking.toObject(), 'Booking retrieved successfully')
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
        message: 'Error retrieving booking',
      });
    }
  }
};

export const updateBookingStatus = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.userId;

    const booking = await BookingModel.findById(id);

    if (!booking) {
      throw new ApiError(404, 'Booking not found');
    }

    if (booking.userId !== userId) {
      throw new ApiError(403, 'Not authorized to update this booking');
    }

    booking.status = status;
    await booking.save();

    res.json(
      successResponse(booking.toObject(), 'Booking status updated successfully')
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
        message: 'Error updating booking',
      });
    }
  }
};

export const rateBooking = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { score, review } = req.body;
    const userId = req.userId;

    const booking = await BookingModel.findById(id);

    if (!booking) {
      throw new ApiError(404, 'Booking not found');
    }

    if (booking.userId !== userId) {
      throw new ApiError(403, 'Not authorized to rate this booking');
    }

    booking.rating = {
      score,
      review,
      timestamp: new Date(),
    };

    await booking.save();

    res.json(
      successResponse(booking.toObject(), 'Booking rated successfully')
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
        message: 'Error rating booking',
      });
    }
  }
};
