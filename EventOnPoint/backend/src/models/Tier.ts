import mongoose from 'mongoose';
import { Tier, TierLevel } from '../../shared/types';

interface ITier extends Omit<Tier, 'id'> {
  _id: string;
}

const tierSchema = new mongoose.Schema<ITier>(
  {
    name: {
      type: String,
      enum: ['Bronze', 'Silver', 'Gold'],
      required: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    },
    maxGuests: {
      type: Number,
      required: true,
    },
    maxBudget: {
      type: Number,
      required: true,
    },
    vendorLimit: {
      type: Number,
      required: true,
    },
    features: [String],
    pricing: Number,
  },
  {
    timestamps: true,
  }
);

export const TierModel = mongoose.model<ITier>('Tier', tierSchema);
