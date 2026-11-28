import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { ApiResponse } from '../utils/apiResponse';

export const getSkills = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, featured, grouped } = req.query;

    const whereClause: any = {};
    if (category && typeof category === 'string') {
      whereClause.category = category;
    }
    if (featured !== undefined) {
      whereClause.isFeatured = featured === 'true';
    }

    const skills = await prisma.skill.findMany({
      where: whereClause,
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'asc' }],
    });

    if (grouped === 'true') {
      const groupedSkills = skills.reduce((acc: any, skill) => {
        if (!acc[skill.category]) {
          acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
      }, {});
      ApiResponse.success(res, groupedSkills, 'Skills retrieved successfully');
      return;
    }

    ApiResponse.success(res, skills, 'Skills retrieved successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const createSkill = async (req: Request, res: Response): Promise<void> => {
  try {
    const skill = await prisma.skill.create({
      data: {
        name: req.body.name,
        category: req.body.category,
        proficiency: req.body.proficiency || 80,
        icon: req.body.icon || null,
        isFeatured: Boolean(req.body.isFeatured),
        displayOrder: req.body.displayOrder ? Number(req.body.displayOrder) : 0,
      },
    });
    ApiResponse.created(res, skill, 'Skill added successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const updateSkill = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.skill.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Skill not found');
      return;
    }

    const updated = await prisma.skill.update({
      where: { id },
      data: req.body,
    });
    ApiResponse.success(res, updated, 'Skill updated successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const deleteSkill = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.skill.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Skill not found');
      return;
    }

    await prisma.skill.delete({ where: { id } });
    ApiResponse.success(res, null, 'Skill deleted successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
