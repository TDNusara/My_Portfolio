import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { ApiResponse } from '../utils/apiResponse';

export const getAchievements = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category } = req.query;
    const whereClause: any = {};
    if (category && typeof category === 'string' && category.toLowerCase() !== 'all') {
      whereClause.category = category;
    }

    const achievements = await prisma.achievement.findMany({
      where: whereClause,
      orderBy: [{ displayOrder: 'asc' }, { dateAchieved: 'desc' }],
    });

    ApiResponse.success(res, achievements, 'Achievements retrieved successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const createAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, category, dateAchieved, description, evidenceUrl, displayOrder } = req.body;

    const achievement = await prisma.achievement.create({
      data: {
        title,
        category,
        dateAchieved: new Date(dateAchieved),
        description,
        evidenceUrl: evidenceUrl || null,
        displayOrder: displayOrder !== undefined ? Number(displayOrder) : 0,
      },
    });

    ApiResponse.created(res, achievement, 'Achievement recorded successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const updateAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.achievement.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Achievement not found');
      return;
    }

    const data: any = { ...req.body };
    if (data.dateAchieved) data.dateAchieved = new Date(data.dateAchieved);
    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.achievement.update({
      where: { id },
      data,
    });

    ApiResponse.success(res, updated, 'Achievement updated successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const deleteAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.achievement.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Achievement not found');
      return;
    }

    await prisma.achievement.delete({ where: { id } });
    ApiResponse.success(res, null, 'Achievement deleted successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
