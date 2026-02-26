import mongoose from 'mongoose';
import { Vendor } from '../../shared/types';

interface IVendor extends Omit<Vendor, 'id'> {
  _id: string;
}

const vendorSchema = new mongoose.Schema<IVendor>(
  {
    name: {
      type: String,
      required: true,
      index: true,
    },
    email: String,
    phone: String,
    category: {
      type: String,
      enum: ['MC', 'Hall', 'Catering', 'Décor', 'Security', 'Photography', 'Music', 'Transportation'],
      required: true,
    },
    tier: {
      type: [String],
      enum: ['Bronze', 'Silver', 'Gold'],
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviews: {
      type: Number,
      default: 0,
    },
    availability: {
      type: [Date],
      default: [],
    },
    priceRange: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
    },
    description: String,
    portfolio: [String],
    culturalPreferences: [String],
    verified: {
      type: Boolean,
      default: false,
    },
    responseTime: Number, // in hours
    completionRate: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const VendorModel = mongoose.model<IVendor>('Vendor', vendorSchema);
