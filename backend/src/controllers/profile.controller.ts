import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { ApiResponse } from '../utils/apiResponse';

export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const profile = await prisma.profile.findFirst();
    if (!profile) {
      ApiResponse.notFound(res, 'Developer profile not yet configured');
      return;
    }
    ApiResponse.success(res, profile, 'Profile fetched successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const existing = await prisma.profile.findFirst();

    if (existing) {
      const updated = await prisma.profile.update({
        where: { id: existing.id },
        data: req.body,
      });
      ApiResponse.success(res, updated, 'Profile updated successfully');
      return;
    }

    const created = await prisma.profile.create({
      data: req.body,
    });
    ApiResponse.created(res, created, 'Profile created successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
