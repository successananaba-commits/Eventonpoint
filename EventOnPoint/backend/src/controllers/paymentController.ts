import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { PaymentModel } from '../models/Payment';
import { successResponse, ApiError } from '../utils/response';

export const initiatePayment = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const {
      eventId,
      bookingId,
      amount,
      provider,
      paymentType,
      description,
      paymentMethod,
    } = req.body;

    const payment = new PaymentModel({
      userId,
      eventId,
      bookingId,
      amount,
      provider,
      paymentType: paymentType || 'full',
      description,
      paymentMethod,
      status: 'pending',
      currency: 'NGN',
    });

    await payment.save();

    // In production, call the actual payment provider API
    // For now, return payment details for frontend to handle

    res.status(201).json(
      successResponse(
        {
          payment: payment.toObject(),
          paymentUrl: `https://payment.eventonpoint.com/${payment._id}`,
        },
        'Payment initiated successfully'
      )
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error initiating payment',
    });
  }
};

export const verifyPayment = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { transactionRef, provider } = req.body;

    // Verify with payment provider
    // This is where you'd call Paystack, Flutterwave, etc.

    const payment = await PaymentModel.findOneAndUpdate(
      { transactionRef },
      { status: 'completed' },
      { new: true }
    );

    if (!payment) {
      throw new ApiError(404, 'Payment not found');
    }

    res.json(
      successResponse(payment.toObject(), 'Payment verified successfully')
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
        message: 'Error verifying payment',
      });
    }
  }
};

export const getPayments = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { eventId, status, skip = 0, limit = 10 } = req.query;

    const query: any = { userId };
    if (eventId) query.eventId = eventId;
    if (status) query.status = status;

    const payments = await PaymentModel.find(query)
      .skip(Number(skip))
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await PaymentModel.countDocuments(query);

    res.json(
      successResponse(
        {
          payments: payments.map(p => p.toObject()),
          total,
          page: Math.ceil(Number(skip) / Number(limit)) + 1,
        },
        'Payments retrieved successfully'
      )
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving payments',
    });
  }
};

export const createMilestonePayment = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { eventId, bookingId, milestones } = req.body;

    const payments = await Promise.all(
      milestones.map((milestone: any) =>
        PaymentModel.create({
          userId,
          eventId,
          bookingId,
          amount: milestone.amount,
          provider: req.body.provider,
          paymentType: 'milestone',
          description: milestone.description,
          status: 'pending',
          currency: 'NGN',
          metadata: { milestoneId: milestone.id },
        })
      )
    );

    res.status(201).json(
      successResponse(payments.map(p => p.toObject()), 'Milestone payments created successfully')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating milestone payments',
    });
  }
};

export const refundPayment = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { paymentId } = req.params;
    const { reason } = req.body;

    const payment = await PaymentModel.findByIdAndUpdate(
      paymentId,
      { status: 'refunded', metadata: { refundReason: reason } },
      { new: true }
    );

    if (!payment) {
      throw new ApiError(404, 'Payment not found');
    }

    // Call payment provider refund API
    // This is where you'd integrate with Paystack, Flutterwave, etc.

    res.json(
      successResponse(payment.toObject(), 'Payment refunded successfully')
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
        message: 'Error refunding payment',
      });
    }
  }
};
