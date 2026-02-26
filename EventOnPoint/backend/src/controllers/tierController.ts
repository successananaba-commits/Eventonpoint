import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { TierModel } from '../models/Tier';
import { ApiError, successResponse } from '../utils/response';

export const getTiers = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const tiers = await TierModel.find();

    res.json(
      successResponse(tiers.map(t => t.toObject()), 'Tiers retrieved successfully')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving tiers',
    });
  }
};

export const getTier = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const tier = await TierModel.findById(id);
    if (!tier) {
      throw new ApiError(404, 'Tier not found');
    }

    res.json(
      successResponse(tier.toObject(), 'Tier retrieved successfully')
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
        message: 'Error retrieving tier',
      });
    }
  }
};
