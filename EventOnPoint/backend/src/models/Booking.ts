import mongoose from 'mongoose';
import { Booking } from '../../shared/types';

interface IBooking extends Omit<Booking, 'id'> {
  _id: string;
}

const bookingSchema = new mongoose.Schema<IBooking>(
  {
    eventId: {
      type: String,
      required: true,
      index: true,
    },
    vendorId: {
      type: String,
      required: true,
      index: true,
    },
    userId: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'rejected', 'completed', 'cancelled'],
      default: 'pending',
    },
    bookedDate: {
      type: Date,
      required: true,
    },
    cost: {
      type: Number,
      required: true,
    },
    notes: String,
    paymentStatus: {
      type: String,
      enum: ['pending', 'partial', 'completed'],
      default: 'pending',
    },
    milestones: [
      {
        description: String,
        percentage: Number,
        amount: Number,
        status: String,
        dueDate: Date,
      },
    ],
    rating: {
      score: Number,
      review: String,
      timestamp: Date,
    },
  },
  {
    timestamps: true,
  }
);

export const BookingModel = mongoose.model<IBooking>('Booking', bookingSchema);
