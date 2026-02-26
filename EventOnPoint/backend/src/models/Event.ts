import mongoose from 'mongoose';
import { Event, EventType } from '../../shared/types';

interface IEvent extends Omit<Event, 'id'> {
  _id: string;
}

const eventSchema = new mongoose.Schema<IEvent>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
    },
    eventType: {
      type: String,
      enum: ['Wedding', 'Corporate', 'Birthday', 'Graduation', 'Concert', 'Conference', 'Other'],
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    guestCount: {
      type: Number,
      required: true,
      min: 1,
    },
    budget: {
      type: Number,
      required: true,
      min: 0,
    },
    description: String,
    status: {
      type: String,
      enum: ['draft', 'planning', 'confirmed', 'completed', 'cancelled'],
      default: 'draft',
    },
  },
  {
    timestamps: true,
  }
);

export const EventModel = mongoose.model<IEvent>('Event', eventSchema);
