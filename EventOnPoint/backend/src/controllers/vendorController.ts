import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { VendorModel } from '../models/Vendor';
import { ApiError, successResponse } from '../utils/response';

export const createVendor = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      name,
      email,
      phone,
      category,
      tier,
      priceRange,
      description,
      portfolio,
      culturalPreferences,
    } = req.body;

    const vendor = new VendorModel({
      name,
      email,
      phone,
      category,
      tier,
      priceRange,
      description,
      portfolio,
      culturalPreferences,
      verified: false,
    });

    await vendor.save();

    res.status(201).json(
      successResponse(vendor.toObject(), 'Vendor created successfully')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating vendor',
    });
  }
};

export const getVendors = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { category, tier, verified = true, skip = 0, limit = 20, search } = req.query;

    const query: any = {};

    if (category) query.category = category;
    if (tier) query.tier = tier;
    if (verified !== 'false') query.verified = true;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const vendors = await VendorModel.find(query)
      .skip(Number(skip))
      .limit(Number(limit))
      .sort({ rating: -1, createdAt: -1 });

    const total = await VendorModel.countDocuments(query);

    res.json(
      successResponse(
        {
          vendors: vendors.map(v => v.toObject()),
          total,
          page: Math.ceil(Number(skip) / Number(limit)) + 1,
          pageSize: Number(limit),
        },
        'Vendors retrieved successfully'
      )
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving vendors',
    });
  }
};

export const getVendor = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const vendor = await VendorModel.findById(id);
    if (!vendor) {
      throw new ApiError(404, 'Vendor not found');
    }

    res.json(
      successResponse(vendor.toObject(), 'Vendor retrieved successfully')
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
        message: 'Error retrieving vendor',
      });
    }
  }
};

export const updateVendor = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const vendor = await VendorModel.findByIdAndUpdate(id, updateData, { new: true });

    if (!vendor) {
      throw new ApiError(404, 'Vendor not found');
    }

    res.json(
      successResponse(vendor.toObject(), 'Vendor updated successfully')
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
        message: 'Error updating vendor',
      });
    }
  }
};

export const deleteVendor = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const vendor = await VendorModel.findByIdAndDelete(id);

    if (!vendor) {
      throw new ApiError(404, 'Vendor not found');
    }

    res.json(
      successResponse(null, 'Vendor deleted successfully')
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
        message: 'Error deleting vendor',
      });
    }
  }
};

export const searchVendors = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { category, priceMin, priceMax, rating, tier } = req.query;

    const query: any = { verified: true };

    if (category) query.category = category;
    if (tier) query.tier = tier;
    if (rating) query.rating = { $gte: Number(rating) };

    if (priceMin || priceMax) {
      query['priceRange.min'] = { $lte: Number(priceMax) || 999999999 };
      query['priceRange.max'] = { $gte: Number(priceMin) || 0 };
    }

    const vendors = await VendorModel.find(query)
      .sort({ rating: -1 })
      .limit(50);

    res.json(
      successResponse(vendors.map(v => v.toObject()), 'Search completed successfully')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching vendors',
    });
  }
};
