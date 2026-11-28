import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { ApiResponse } from '../utils/apiResponse';

export const getEducations = async (req: Request, res: Response): Promise<void> => {
  try {
    const educations = await prisma.education.findMany({
      orderBy: [{ displayOrder: 'asc' }, { startDate: 'desc' }],
    });
    ApiResponse.success(res, educations, 'Education records retrieved successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const createEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      institution,
      degree,
      fieldOfStudy,
      grade,
      startDate,
      endDate,
      expectedGraduation,
      description,
      location,
      displayOrder,
    } = req.body;

    const education = await prisma.education.create({
      data: {
        institution,
        degree,
        fieldOfStudy,
        grade: grade || null,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        expectedGraduation: expectedGraduation || null,
        description: description || null,
        location: location || null,
        displayOrder: displayOrder !== undefined ? Number(displayOrder) : 0,
      },
    });

    ApiResponse.created(res, education, 'Education record created successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const updateEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.education.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Education record not found');
      return;
    }

    const data: any = { ...req.body };
    if (data.startDate) data.startDate = new Date(data.startDate);
    if (data.endDate !== undefined) data.endDate = data.endDate ? new Date(data.endDate) : null;
    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.education.update({
      where: { id },
      data,
    });

    ApiResponse.success(res, updated, 'Education record updated successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const deleteEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.education.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Education record not found');
      return;
    }

    await prisma.education.delete({ where: { id } });
    ApiResponse.success(res, null, 'Education record deleted successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
