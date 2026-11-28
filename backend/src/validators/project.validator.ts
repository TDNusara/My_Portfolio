import { z } from 'zod';

export const projectTechnologySchema = z.object({
  name: z.string().min(1, 'Technology name is required'),
});

export const projectFeatureSchema = z.object({
  title: z.string().min(1, 'Feature title is required'),
  description: z.string().optional().nullable(),
});

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(2, 'Title must be at least 2 characters'),
    slug: z.string().optional(),
    shortDesc: z.string().min(5, 'Short description is required'),
    fullDesc: z.string().min(10, 'Full description is required'),
    category: z.string().min(1, 'Category is required'),
    projectRole: z.string().default('Full-Stack Developer'),
    imageUrl: z.string().url().optional().nullable().or(z.literal('')),
    githubUrl: z.string().url().optional().nullable().or(z.literal('')),
    liveDemoUrl: z.string().url().optional().nullable().or(z.literal('')),
    startDate: z.string().optional().nullable(),
    endDate: z.string().optional().nullable(),
    isFeatured: z.boolean().default(false),
    status: z.enum(['Completed', 'In Progress', 'Planned']).default('Completed'),
    displayOrder: z.number().int().default(0),
    technologies: z.array(z.string()).default([]),
    features: z
      .array(
        z.object({
          title: z.string(),
          description: z.string().optional().nullable(),
        })
      )
      .default([]),
  }),
});

export const updateProjectSchema = z.object({
  body: createProjectSchema.shape.body.partial(),
});
