import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { ApiResponse } from '../utils/apiResponse';

export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const [
      totalProjects,
      featuredProjects,
      totalSkills,
      totalExperiences,
      totalEducations,
      totalCertifications,
      totalAchievements,
      totalMessages,
      unreadMessages,
      recentMessages,
      recentProjects,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { isFeatured: true } }),
      prisma.skill.count(),
      prisma.experience.count(),
      prisma.education.count(),
      prisma.certification.count(),
      prisma.achievement.count(),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { isRead: false } }),
      prisma.contactMessage.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.project.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          technologies: true,
        },
      }),
    ]);

    ApiResponse.success(
      res,
      {
        counts: {
          projects: totalProjects,
          featuredProjects,
          skills: totalSkills,
          experiences: totalExperiences,
          educations: totalEducations,
          certifications: totalCertifications,
          achievements: totalAchievements,
          totalMessages,
          unreadMessages,
        },
        recentMessages,
        recentProjects,
      },
      'Dashboard stats retrieved'
    );
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
