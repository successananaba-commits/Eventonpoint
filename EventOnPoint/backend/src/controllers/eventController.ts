import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { EventModel } from '../models/Event';
import { ApiError, successResponse } from '../utils/response';
import { Event } from '../../shared/types';

export const createEvent = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { title, eventType, date, location, guestCount, budget, description } = req.body;

    const event = new EventModel({
      userId,
      title,
      eventType,
      date,
      location,
      guestCount,
      budget,
      description,
      status: 'draft',
    });

    await event.save();

    res.status(201).json(
      successResponse(event.toObject(), 'Event created successfully')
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
        message: 'Error creating event',
      });
    }
  }
};

export const getEvents = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { status, skip = 0, limit = 10 } = req.query;

    const query: any = { userId };
    if (status) {
      query.status = status;
    }

    const events = await EventModel.find(query)
      .skip(Number(skip))
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await EventModel.countDocuments(query);

    res.json(
      successResponse(
        {
          events: events.map(e => e.toObject()),
          total,
          page: Math.ceil(Number(skip) / Number(limit)) + 1,
          pageSize: Number(limit),
        },
        'Events retrieved successfully'
      )
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving events',
    });
  }
};

export const getEvent = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const event = await EventModel.findById(id);
    if (!event) {
      throw new ApiError(404, 'Event not found');
    }

    if (event.userId !== userId) {
      throw new ApiError(403, 'Not authorized to view this event');
    }

    res.json(
      successResponse(event.toObject(), 'Event retrieved successfully')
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
        message: 'Error retrieving event',
      });
    }
  }
};

export const updateEvent = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const { title, eventType, date, location, guestCount, budget, description, status } = req.body;

    const event = await EventModel.findById(id);
    if (!event) {
      throw new ApiError(404, 'Event not found');
    }

    if (event.userId !== userId) {
      throw new ApiError(403, 'Not authorized to update this event');
    }

    const updatedEvent = await EventModel.findByIdAndUpdate(
      id,
      {
        ...(title && { title }),
        ...(eventType && { eventType }),
        ...(date && { date }),
        ...(location && { location }),
        ...(guestCount && { guestCount }),
        ...(budget && { budget }),
        ...(description && { description }),
        ...(status && { status }),
      },
      { new: true }
    );

    res.json(
      successResponse(updatedEvent?.toObject(), 'Event updated successfully')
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
        message: 'Error updating event',
      });
    }
  }
};

export const deleteEvent = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const event = await EventModel.findById(id);
    if (!event) {
      throw new ApiError(404, 'Event not found');
    }

    if (event.userId !== userId) {
      throw new ApiError(403, 'Not authorized to delete this event');
    }

    await EventModel.findByIdAndDelete(id);

    res.json(
      successResponse(null, 'Event deleted successfully')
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
        message: 'Error deleting event',
      });
    }
  }
};
