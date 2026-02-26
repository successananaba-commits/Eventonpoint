import mongoose from 'mongoose';
import { Payment } from '../../shared/types';

interface IPayment extends Omit<Payment, 'id'> {
  _id: string;
}

const paymentSchema = new mongoose.Schema<IPayment>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    eventId: {
      type: String,
      required: true,
    },
    bookingId: String,
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'NGN',
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
      default: 'pending',
    },
    provider: {
      type: String,
      enum: ['paystack', 'flutterwave', 'opay', 'moniepoint', 'bank_transfer'],
      required: true,
    },
    transactionRef: {
      type: String,
      unique: true,
      sparse: true,
    },
    paymentMethod: String,
    paymentType: {
      type: String,
      enum: ['full', 'milestone', 'escrow'],
      default: 'full',
    },
    description: String,
    metadata: mongoose.Schema.Types.Mixed,
  },
  {
    timestamps: true,
  }
);

export const PaymentModel = mongoose.model<IPayment>('Payment', paymentSchema);
