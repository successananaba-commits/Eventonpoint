import mongoose from 'mongoose';
import { Planner } from '../../shared/types';

interface IPlanner extends Omit<Planner, 'id'> {
  _id: string;
}

const plannerSchema = new mongoose.Schema<IPlanner>(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
    },
    experienceYears: {
      type: Number,
      required: true,
      min: 0,
    },
    specialties: [String],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalEvents: {
      type: Number,
      default: 0,
    },
    availableTiers: {
      type: [String],
      enum: ['Bronze', 'Silver', 'Gold'],
    },
    verified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const PlannerModel = mongoose.model<IPlanner>('Planner', plannerSchema);
