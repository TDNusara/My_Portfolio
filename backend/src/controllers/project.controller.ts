import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { ApiResponse } from '../utils/apiResponse';

const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const getProjects = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, featured, status, search } = req.query;

    const whereClause: any = {};

    if (category && typeof category === 'string' && category.toLowerCase() !== 'all') {
      whereClause.category = {
        equals: category,
        mode: 'insensitive',
      };
    }

    if (featured !== undefined) {
      whereClause.isFeatured = featured === 'true';
    }

    if (status && typeof status === 'string') {
      whereClause.status = status;
    }

    if (search && typeof search === 'string') {
      whereClause.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { shortDesc: { contains: search, mode: 'insensitive' } },
        { fullDesc: { contains: search, mode: 'insensitive' } },
        {
          technologies: {
            some: {
              name: { contains: search, mode: 'insensitive' },
            },
          },
        },
      ];
    }

    const projects = await prisma.project.findMany({
      where: whereClause,
      include: {
        technologies: true,
        features: true,
      },
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
    });

    ApiResponse.success(res, projects, 'Projects fetched successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const getProjectByIdOrSlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { idOrSlug } = req.params;

    const project = await prisma.project.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
      include: {
        technologies: true,
        features: true,
      },
    });

    if (!project) {
      ApiResponse.notFound(res, 'Project not found');
      return;
    }

    ApiResponse.success(res, project, 'Project details retrieved');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const createProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      title,
      slug,
      shortDesc,
      fullDesc,
      category,
      projectRole,
      imageUrl,
      githubUrl,
      liveDemoUrl,
      startDate,
      endDate,
      isFeatured,
      status,
      displayOrder,
      technologies = [],
      features = [],
    } = req.body;

    let projectSlug = slug || slugify(title);

    // Ensure unique slug
    let counter = 1;
    let existingSlug = await prisma.project.findUnique({ where: { slug: projectSlug } });
    while (existingSlug) {
      projectSlug = `${slugify(title)}-${counter}`;
      existingSlug = await prisma.project.findUnique({ where: { slug: projectSlug } });
      counter++;
    }

    const project = await prisma.project.create({
      data: {
        title,
        slug: projectSlug,
        shortDesc,
        fullDesc,
        category,
        projectRole: projectRole || 'Full-Stack Developer',
        imageUrl: imageUrl || null,
        githubUrl: githubUrl || null,
        liveDemoUrl: liveDemoUrl || null,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
        isFeatured: Boolean(isFeatured),
        status: status || 'Completed',
        displayOrder: displayOrder !== undefined ? Number(displayOrder) : 0,
        technologies: {
          create: (technologies as string[]).map((tech) => ({ name: tech.trim() })),
        },
        features: {
          create: (features as any[]).map((feat) => ({
            title: feat.title,
            description: feat.description || null,
          })),
        },
      },
      include: {
        technologies: true,
        features: true,
      },
    });

    ApiResponse.created(res, project, 'Project created successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const updateProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      title,
      slug,
      shortDesc,
      fullDesc,
      category,
      projectRole,
      imageUrl,
      githubUrl,
      liveDemoUrl,
      startDate,
      endDate,
      isFeatured,
      status,
      displayOrder,
      technologies,
      features,
    } = req.body;

    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Project not found');
      return;
    }

    // Update base project details
    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (slug !== undefined) updateData.slug = slug;
    if (shortDesc !== undefined) updateData.shortDesc = shortDesc;
    if (fullDesc !== undefined) updateData.fullDesc = fullDesc;
    if (category !== undefined) updateData.category = category;
    if (projectRole !== undefined) updateData.projectRole = projectRole;
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl || null;
    if (githubUrl !== undefined) updateData.githubUrl = githubUrl || null;
    if (liveDemoUrl !== undefined) updateData.liveDemoUrl = liveDemoUrl || null;
    if (startDate !== undefined) updateData.startDate = startDate ? new Date(startDate) : null;
    if (endDate !== undefined) updateData.endDate = endDate ? new Date(endDate) : null;
    if (isFeatured !== undefined) updateData.isFeatured = Boolean(isFeatured);
    if (status !== undefined) updateData.status = status;
    if (displayOrder !== undefined) updateData.displayOrder = Number(displayOrder);

    // If technologies array is passed, replace them
    if (technologies && Array.isArray(technologies)) {
      await prisma.projectTechnology.deleteMany({ where: { projectId: id } });
      updateData.technologies = {
        create: technologies.map((tech: string) => ({ name: tech.trim() })),
      };
    }

    // If features array is passed, replace them
    if (features && Array.isArray(features)) {
      await prisma.projectFeature.deleteMany({ where: { projectId: id } });
      updateData.features = {
        create: features.map((feat: any) => ({
          title: feat.title,
          description: feat.description || null,
        })),
      };
    }

    const updated = await prisma.project.update({
      where: { id },
      data: updateData,
      include: {
        technologies: true,
        features: true,
      },
    });

    ApiResponse.success(res, updated, 'Project updated successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const deleteProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Project not found');
      return;
    }

    await prisma.project.delete({ where: { id } });
    ApiResponse.success(res, null, 'Project deleted successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
