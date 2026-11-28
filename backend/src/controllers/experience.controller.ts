import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { ApiResponse } from '../utils/apiResponse';

export const getExperiences = async (req: Request, res: Response): Promise<void> => {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: [{ isCurrent: 'desc' }, { displayOrder: 'asc' }, { startDate: 'desc' }],
    });
    ApiResponse.success(res, experiences, 'Experiences retrieved successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const createExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      organization,
      position,
      location,
      employmentType,
      description,
      responsibilities,
      logoUrl,
      startDate,
      endDate,
      isCurrent,
      displayOrder,
    } = req.body;

    const experience = await prisma.experience.create({
      data: {
        organization,
        position,
        location: location || null,
        employmentType: employmentType || 'Full-time',
        description,
        responsibilities: responsibilities || null,
        logoUrl: logoUrl || null,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        isCurrent: Boolean(isCurrent),
        displayOrder: displayOrder !== undefined ? Number(displayOrder) : 0,
      },
    });

    ApiResponse.created(res, experience, 'Experience added successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const updateExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.experience.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Experience record not found');
      return;
    }

    const data: any = { ...req.body };
    if (data.startDate) data.startDate = new Date(data.startDate);
    if (data.endDate !== undefined) data.endDate = data.endDate ? new Date(data.endDate) : null;
    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.experience.update({
      where: { id },
      data,
    });

    ApiResponse.success(res, updated, 'Experience updated successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const deleteExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.experience.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Experience record not found');
      return;
    }

    await prisma.experience.delete({ where: { id } });
    ApiResponse.success(res, null, 'Experience deleted successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
