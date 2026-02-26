import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { UserModel } from '../models/User';
import { ApiError, successResponse } from '../utils/response';
import { User } from '../../shared/types';

export const getProfile = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;

    const user = await UserModel.findById(userId);
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    const userResponse = user.toObject();
    delete (userResponse as any).password;

    res.json(
      successResponse(userResponse, 'Profile retrieved successfully')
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
        message: 'Error retrieving profile',
      });
    }
  }
};

export const updateProfile = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { firstName, lastName, phone, bio, profileImage } = req.body;

    const user = await UserModel.findByIdAndUpdate(
      userId,
      {
        ...(firstName && { firstName }),
        ...(lastName && { lastName }),
        ...(phone && { phone }),
        ...(bio && { bio }),
        ...(profileImage && { profileImage }),
      },
      { new: true }
    );

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    const userResponse = user.toObject();
    delete (userResponse as any).password;

    res.json(
      successResponse(userResponse, 'Profile updated successfully')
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
        message: 'Error updating profile',
      });
    }
  }
};

export const updateRole = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { role } = req.body;

    if (!['DIY', 'Planner', 'Corporate'].includes(role)) {
      throw new ApiError(400, 'Invalid role');
    }

    const user = await UserModel.findByIdAndUpdate(
      userId,
      { role },
      { new: true }
    );

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    const userResponse = user.toObject();
    delete (userResponse as any).password;

    res.json(
      successResponse(userResponse, 'Role updated successfully')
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
        message: 'Error updating role',
      });
    }
  }
};

export const updateTier = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const { tier } = req.body;

    if (!['Bronze', 'Silver', 'Gold'].includes(tier)) {
      throw new ApiError(400, 'Invalid tier');
    }

    const user = await UserModel.findByIdAndUpdate(
      userId,
      { tier },
      { new: true }
    );

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    const userResponse = user.toObject();
    delete (userResponse as any).password;

    res.json(
      successResponse(userResponse, 'Tier updated successfully')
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
        message: 'Error updating tier',
      });
    }
  }
};
