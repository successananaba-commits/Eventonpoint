import mongoose from 'mongoose';
import { User, UserRole, TierLevel } from '../../shared/types';

interface IUser extends Omit<User, 'id'> {
  _id: string;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      sparse: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
    role: {
      type: String,
      enum: ['DIY', 'Planner', 'Corporate'],
      required: true,
    },
    tier: {
      type: String,
      enum: ['Bronze', 'Silver', 'Gold'],
      default: 'Bronze',
    },
    profileComplete: {
      type: Boolean,
      default: false,
    },
    profileImage: String,
    bio: String,
  },
  {
    timestamps: true,
  }
);

export const UserModel = mongoose.model<IUser>('User', userSchema);
