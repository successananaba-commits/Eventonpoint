import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { UserModel } from '../models/User';
import { hashPassword, verifyPassword } from '../utils/password';
import { generateToken, generateRefreshToken } from '../utils/jwt';
import { ApiError, successResponse } from '../utils/response';
import { User } from '../../shared/types';

export const signup = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { email, firstName, lastName, password, role, tier } = req.body;

    // Check if user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      throw new ApiError(400, 'User already exists with this email');
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = new UserModel({
      email,
      firstName,
      lastName,
      password: hashedPassword,
      role: role || 'DIY',
      tier: tier || 'Bronze',
      profileComplete: false,
    });

    await user.save();

    // Remove password from response
    const userResponse = user.toObject();
    delete (userResponse as any).password;

    const token = generateToken(userResponse as Omit<User, 'password'>);
    const refreshToken = generateRefreshToken(userResponse as Omit<User, 'password'>);

    res.status(201).json(
      successResponse(
        {
          user: userResponse,
          token,
          refreshToken,
        },
        'User created successfully'
      )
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
        message: 'Error creating user',
      });
    }
  }
};

export const login = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await UserModel.findOne({ email });
    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    // Verify password
    const isPasswordCorrect = await verifyPassword(password, user.password);
    if (!isPasswordCorrect) {
      throw new ApiError(401, 'Invalid email or password');
    }

    // Remove password from response
    const userResponse = user.toObject();
    delete (userResponse as any).password;

    const token = generateToken(userResponse as Omit<User, 'password'>);
    const refreshToken = generateRefreshToken(userResponse as Omit<User, 'password'>);

    res.json(
      successResponse(
        {
          user: userResponse,
          token,
          refreshToken,
        },
        'Login successful'
      )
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
        message: 'Error logging in',
      });
    }
  }
};

export const logout = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    res.json(
      successResponse(null, 'Logged out successfully')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error logging out',
    });
  }
};
